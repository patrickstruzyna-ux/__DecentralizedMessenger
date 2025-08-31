import { web3Provider } from './Web3Provider';

export interface Message {
  sender: string;
  recipient: string;
  content: string;
  timestamp: number;
  isRead: boolean;
}

class MessengerService {
  async sendMessage(recipientAddress: string, content: string) {
    try {
      const contract = await web3Provider.getContract();
      const tx = await contract!.sendMessage(recipientAddress, content);
      await tx.wait();
      return true;
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  }

  async getReceivedMessages(): Promise<Message[]> {
    try {
      const contract = await web3Provider.getContract();
      const messages = await contract!.getReceivedMessages();
      return this.formatMessages(messages);
    } catch (error) {
      console.error('Error getting received messages:', error);
      throw error;
    }
  }

  async getSentMessages(): Promise<Message[]> {
    try {
      const contract = await web3Provider.getContract();
      const messages = await contract!.getSentMessages();
      return this.formatMessages(messages);
    } catch (error) {
      console.error('Error getting sent messages:', error);
      throw error;
    }
  }

  private formatMessages(messages: any[]): Message[] {
    return messages.map(msg => ({
      sender: msg.sender,
      recipient: msg.recipient,
      content: msg.encryptedContent,
      timestamp: Number(msg.timestamp),
      isRead: msg.isRead
    }));
  }
}

export const messengerService = new MessengerService();