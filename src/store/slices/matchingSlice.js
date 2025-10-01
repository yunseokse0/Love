import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { matchingAPI } from '../../services/api';

export const fetchPotentialMatches = createAsyncThunk(
  'matching/fetchPotentialMatches',
  async (_, { rejectWithValue }) => {
    try {
      const response = await matchingAPI.getPotentialMatches();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const likeUser = createAsyncThunk(
  'matching/likeUser',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await matchingAPI.likeUser(userId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const passUser = createAsyncThunk(
  'matching/passUser',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await matchingAPI.passUser(userId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const matchingSlice = createSlice({
  name: 'matching',
  initialState: {
    potentialMatches: [],
    currentIndex: 0,
    matches: [],
    isLoading: false,
    error: null,
    matchNotification: null,
  },
  reducers: {
    nextCard: (state) => {
      state.currentIndex += 1;
    },
    clearMatchNotification: (state) => {
      state.matchNotification = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch potential matches
      .addCase(fetchPotentialMatches.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchPotentialMatches.fulfilled, (state, action) => {
        state.isLoading = false;
        state.potentialMatches = action.payload;
        state.currentIndex = 0;
      })
      .addCase(fetchPotentialMatches.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Like user
      .addCase(likeUser.fulfilled, (state, action) => {
        if (action.payload.matched) {
          state.matchNotification = action.payload.match;
          state.matches.push(action.payload.match);
        }
      })
      // Pass user
      .addCase(passUser.fulfilled, (state) => {
        // Just move to next
      });
  },
});

export const { nextCard, clearMatchNotification } = matchingSlice.actions;
export default matchingSlice.reducer;

