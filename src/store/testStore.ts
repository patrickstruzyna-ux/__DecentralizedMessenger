import { configureStore } from '@reduxjs/toolkit';
import profileReducer from './slices/profileSlice';

export const createTestStore = (preloadedState = {}) => {
  return configureStore({
    reducer: {
      profile: profileReducer,
    },
    preloadedState,
  });
};
