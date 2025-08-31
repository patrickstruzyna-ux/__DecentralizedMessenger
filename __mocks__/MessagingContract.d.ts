export class MessagingContract {
  constructor();
  updateProfile(profileData: string): Promise<void>;
  getUserProfile(address: string): Promise<string>;
  sendMessage(recipient: string, content: string): Promise<{ wait: () => Promise<void> }>;
  getMessages(): Promise<any[]>;
  getMessagesBetween(otherAddress: string): Promise<any[]>;
}

export default MessagingContract;