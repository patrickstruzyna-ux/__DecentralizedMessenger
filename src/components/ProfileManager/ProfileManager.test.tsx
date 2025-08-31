import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { ProfileManager } from './ProfileManager';
import { createTestStore } from '../../store/testStore';

// Mock image picker
jest.mock('react-native-image-picker', () => ({
  launchImageLibrary: jest.fn().mockResolvedValue({ assets: [{ uri: 'test-uri' }] }),
}));

// Mock the components used in ProfileManager
jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');
  return {
    ...RN,
    View: 'View',
    Text: 'Text',
    Image: 'Image',
    TextInput: 'TextInput',
    TouchableOpacity: 'TouchableOpacity',
    StyleSheet: {
      create: (styles: any) => styles,
    },
  };
});

describe('ProfileManager', () => {
  let store: any;

  beforeEach(() => {
    store = createTestStore({
      profile: {
        username: 'TestUser',
        bio: 'Test Bio',
        avatar: 'test-avatar-url',
        loading: false,
        error: null
      }
    });
    jest.clearAllMocks();
  });

  it('renders profile information correctly', async () => {
    const { getByText } = render(
      <Provider store={store}>
        <ProfileManager />
      </Provider>
    );

    await waitFor(() => {
      expect(getByText('TestUser')).toBeTruthy();
      expect(getByText('Test Bio')).toBeTruthy();
    });
  });

  it('updates profile information', async () => {
    const { getByText, getByPlaceholderText } = render(
      <Provider store={store}>
        <ProfileManager />
      </Provider>
    );

    const editButton = getByText('Edit Profile');
    fireEvent.press(editButton);

    const usernameInput = getByPlaceholderText('Username');
    const bioInput = getByPlaceholderText('Bio');
    
    fireEvent.changeText(usernameInput, 'NewTestUser');
    fireEvent.changeText(bioInput, 'New Test Bio');
    
    const saveButton = getByText('Save Profile');
    fireEvent.press(saveButton);

    await waitFor(() => {
      expect(getByText('NewTestUser')).toBeTruthy();
      expect(getByText('New Test Bio')).toBeTruthy();
    });
  });
});

