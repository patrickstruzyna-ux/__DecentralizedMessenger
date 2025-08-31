import AsyncStorage from '@react-native-async-storage/async-storage';

interface QueuedMessage {
  id: string;
  recipient: string;
  content: string;
  timestamp: number;
  retryCount: number;
}

export class MessageQueue {
  private static readonly QUEUE_KEY = 'message_queue';
  private static readonly MAX_RETRIES = 3;

  public static async addToQueue(message: QueuedMessage): Promise<void> {
    const queue = await this.getQueue();
    queue.push({ ...message, retryCount: 0 });
    await AsyncStorage.setItem(this.QUEUE_KEY, JSON.stringify(queue));
  }

  public static async processQueue(sendFunction: (msg: QueuedMessage) => Promise<boolean>): Promise<void> {
    const queue = await this.getQueue();
    const newQueue = [];

    for (const message of queue) {
      try {
        const success = await sendFunction(message);
        if (!success && message.retryCount < this.MAX_RETRIES) {
          newQueue.push({ ...message, retryCount: message.retryCount + 1 });
        }
      } catch (error) {
        if (message.retryCount < this.MAX_RETRIES) {
          newQueue.push({ ...message, retryCount: message.retryCount + 1 });
        }
      }
    }

    await AsyncStorage.setItem(this.QUEUE_KEY, JSON.stringify(newQueue));
  }

  private static async getQueue(): Promise<QueuedMessage[]> {
    const queue = await AsyncStorage.getItem(this.QUEUE_KEY);
    return queue ? JSON.parse(queue) : [];
  }
}