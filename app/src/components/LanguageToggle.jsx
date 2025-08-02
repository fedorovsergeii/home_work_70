import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {languageChange} from "../redux/languageSlice.js";

export default function LanguageToggle() {
  const language = useSelector((state) => state.language.language);
  const theme = useSelector((state) => state.theme.theme);
  const dispatch = useDispatch();

  return (
    <div
      className={`language-toggle ${language === 'EN' ? 'active' : ''} ${theme}`}
      onClick={() => dispatch(languageChange())}
    >
      <div className="lang-labels">
        <span>UA</span>
        <span>EN</span>
      </div>
      <div className="toggle-thumb"></div>
    </div>
  );
}

