const mockAddress = "0x1234567890123456789012345678901234567890";

const ethers = {
  getAddress: (address) => address,
  utils: {
    getAddress: (address) => address,
    formatEther: (value) => value.toString(),
    parseEther: (value) => value,
    keccak256: (value) => value,
    defaultAbiCoder: {
      encode: jest.fn(),
      decode: jest.fn(),
    },
  },
  providers: {
    JsonRpcProvider: jest.fn().mockImplementation(() => ({
      getSigner: () => ({
        getAddress: () => Promise.resolve(mockAddress),
        signMessage: () => Promise.resolve("0xmocked_signature"),
      }),
    })),
    Web3Provider: jest.fn().mockImplementation(() => ({
      getSigner: () => ({
        getAddress: () => Promise.resolve(mockAddress),
        signMessage: () => Promise.resolve("0xmocked_signature"),
      }),
    })),
  },
  Contract: jest.fn().mockImplementation(() => ({
    connect: () => ({
      sendMessage: jest.fn().mockResolvedValue({
        wait: jest.fn().mockResolvedValue(true),
      }),
      getMessages: jest.fn().mockResolvedValue([]),
    }),
  })),
  Wallet: jest.fn().mockImplementation(() => ({
    address: mockAddress,
    privateKey: "0xmocked_private_key",
    signMessage: jest.fn().mockResolvedValue("0xmocked_signature"),
  })),
};

module.exports = {
  ethers,
  getAddress: ethers.utils.getAddress,
};
