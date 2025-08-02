
import { createSlice} from '@reduxjs/toolkit';

const languageSlice = createSlice( {
  name: 'language',
  initialState: {
    language: 'UA',
    },
  reducers: {
    languageChange: state => {
      state.language = state.language === 'EN' ? 'UA' : 'EN';
    },

  }
});
export const { languageChange } = languageSlice.actions;
export default  languageSlice.reducer ;