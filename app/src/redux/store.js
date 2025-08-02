import { configureStore } from '@reduxjs/toolkit';
import languageReducer from './languageSlice.js';
import themeReducer from './themeSlice.js';
import userReducer from './userSlice.js';

export const store = configureStore({
  reducer: {
    language: languageReducer,
    theme: themeReducer,
    user: userReducer,
  }
});