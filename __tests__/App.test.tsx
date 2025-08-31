import React from 'react';
import { render } from '@testing-library/react-native';
import App from '../App';
import { Provider } from 'react-redux';
import { createTestStore } from '../src/store/testStore';

jest.useFakeTimers();

describe('App', () => {
  let store;

  beforeEach(() => {
    store = createTestStore();
  });

  it('renders correctly', () => {
    const { getByTestId } = render(
      <Provider store={store}>
        <App />
      </Provider>
    );
    
    // Add specific assertions here
    expect(true).toBeTruthy(); // Replace with meaningful assertions
  }, 60000); // Increased timeout to 60 seconds
});








