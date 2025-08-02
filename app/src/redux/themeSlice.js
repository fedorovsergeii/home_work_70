import { createSlice} from '@reduxjs/toolkit';

const themeSlice = createSlice( {
  name: 'theme',
  initialState: {
    language: 'black',
  },
  reducers: {
    themeChange: state => {
      state.theme = state.theme === 'black' ? 'white' : 'black';
      document.body.style.background = state.theme ==='white' ? '#00e6e6' : 'black';
    },

  }
});
export const { themeChange } = themeSlice.actions;
export default  themeSlice.reducer ;