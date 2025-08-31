export const StyleSheet = {
  create: (styles) => styles,
};

export const View = 'View';
export const Text = 'Text';
export const TextInput = 'TextInput';
export const TouchableOpacity = 'TouchableOpacity';
export const Image = 'Image';

export const Platform = {
  OS: 'ios',
  select: (obj) => obj.ios,
};

export const Dimensions = {
  get: jest.fn().mockReturnValue({ width: 375, height: 812 }),
};

export const useColorScheme = jest.fn().mockReturnValue('light');

export const Alert = {
  alert: jest.fn(),
};

export const Animated = {
  Value: jest.fn(),
  timing: jest.fn(),
};
