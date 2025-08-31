export const EncryptionService = jest.fn().mockImplementation(() => ({
  encrypt: jest.fn(message => `encrypted-${message}`),
  decrypt: jest.fn(message => message.replace('encrypted-', '')),
  setKey: jest.fn(),
}));

export default EncryptionService;