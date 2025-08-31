import { ethers } from 'ethers';
import { MessagingContract } from '../__mocks__/MessagingContract';

describe('Messenger', () => {
  let messenger: MessagingContract;
  let signer: ethers.Wallet;

  beforeEach(() => {
    signer = new ethers.Wallet('0xmocked_private_key');
    messenger = new MessagingContract();
  });

  it('Should emit NewMessage event when sending a message', async () => {
    const result = await messenger.sendMessage('0x123', 'Hello');
    await result.wait();
    // Add your assertions here
  });

  it('Should allow sending messages between different addresses', async () => {
    const result = await messenger.sendMessage('0x456', 'Test message');
    await result.wait();
    // Add your assertions here
  });

  it('Should handle empty messages', async () => {
    const result = await messenger.sendMessage('0x789', '');
    await result.wait();
    // Add your assertions here
  });

  it('Should handle long messages', async () => {
    const longMessage = 'a'.repeat(1000); // 1000 Zeichen langer String
    const result = await messenger.sendMessage('0xabc', longMessage);
    await result.wait();
    // Add your assertions here
  });

  it('Should allow sending multiple messages in sequence', async () => {
    for (let i = 0; i < 3; i++) {
      const message = `Message ${i + 1}`;
      const result = await messenger.sendMessage('0xdef', message);
      await result.wait();
      // Add your assertions here
    }
  });
});

