const WalletConnect = jest.fn().mockImplementation(() => ({
  connected: false,
  accounts: [],
  on: jest.fn(),
  createSession: jest.fn(),
  killSession: jest.fn(),
}));

export default WalletConnect;