// Mock React Native components and modules
jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');
  return {
    ...RN,
    // Add any specific component mocks here
    Platform: {
      ...RN.Platform,
      OS: 'ios',
      select: jest.fn(x => x.ios),
    },
    NativeModules: {
      ...RN.NativeModules,
      QuickCrypto: {},
    },
  };
});

import '@testing-library/jest-native/extend-expect';
