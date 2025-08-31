import { combineReducers } from '@reduxjs/toolkit';
import profileReducer from './slices/profileSlice';

const rootReducer = combineReducers({
  profile: profileReducer,
  // Add other reducers here as needed
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;