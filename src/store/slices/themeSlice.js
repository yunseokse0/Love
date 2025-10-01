import { createSlice } from '@reduxjs/toolkit';

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: 'day', // 'day' or 'night'
    colors: {
      primary: '#FF69B4',
      secondary: '#FFB6C1',
      background: '#FFD6E8',
      text: '#333333',
      border: '#FFC0CB',
      cardBackground: '#FFFFFF',
      headerBackground: '#FFB6C1',
      headerText: '#FFFFFF',
    },
  },
  reducers: {
    setThemeMode: (state, action) => {
      state.mode = action.payload;
      if (action.payload === 'night') {
        // Night mode (after 8 PM) - pink + purple tones
        state.colors = {
          primary: '#FF1493',
          secondary: '#DA70D6',
          background: '#4B0082',
          text: '#FFFFFF',
          border: '#9370DB',
          cardBackground: '#663399',
          headerBackground: '#8B008B',
          headerText: '#FFFFFF',
        };
      } else {
        // Day mode - pastel pink
        state.colors = {
          primary: '#FF69B4',
          secondary: '#FFB6C1',
          background: '#FFD6E8',
          text: '#333333',
          border: '#FFC0CB',
          cardBackground: '#FFFFFF',
          headerBackground: '#FFB6C1',
          headerText: '#FFFFFF',
        };
      }
    },
  },
});

export const { setThemeMode } = themeSlice.actions;
export default themeSlice.reducer;

