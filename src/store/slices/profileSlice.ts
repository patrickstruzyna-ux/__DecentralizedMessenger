import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { MessagingContract } from '../../services/MessagingContract';

export const updateProfile = createAsyncThunk(
  'profile/update',
  async (profileData: { username: string; bio: string; avatar: string }) => {
    const contract = new MessagingContract();
    await contract.updateProfile(JSON.stringify(profileData));
    return profileData;
  }
);

const profileSlice = createSlice({
  name: 'profile',
  initialState: {
    username: '',
    bio: '',
    avatar: '',
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.username = action.payload.username;
        state.bio = action.payload.bio;
        state.avatar = action.payload.avatar;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export default profileSlice.reducer;