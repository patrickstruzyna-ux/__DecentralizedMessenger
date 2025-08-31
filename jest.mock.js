const mockRN = {
  Platform: {
    OS: 'ios',
    select: jest.fn(x => x.ios),
  },
  NativeModules: {
    QuickCrypto: {},
  },
  Libraries: {
    NewAppScreen: {
      Colors: {
        lighter: '#fff',
        darker: '#000',
      }
    }
  }
};

jest.mock('react-native', () => mockRN);

jest.mock('react-native-get-random-values', () => ({
  getRandomValues: (arr) => {
    for (let i = 0; i < arr.length; i++) {
      arr[i] = Math.floor(Math.random() * 256);
    }
    return arr;
  }
}));
