import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {themeChange} from "../redux/themeSlice.js";

export default function ThemeToggle() {
  const theme = useSelector((state) => state.theme.theme);
  const dispatch = useDispatch();

  return (
    <div

      className={`theme-toggle ${theme}`}
      onClick={() => dispatch(themeChange())}
    >
      <div className={`theme-labels ${theme}`}>
        <span>{theme === 'black' ? 'Black' : 'White'}</span>
      </div>
      <div className="theme__toggle-thumb"></div>
    </div>
  );
}

