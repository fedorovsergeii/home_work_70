import "../css/userAuth.css"
import React, {useState} from 'react';
import {useSelector} from "react-redux";
import {useDispatch} from "react-redux";
import {setUser} from "../redux/userSlice.js";
import {loginUser} from "../services/userService.js";

export default function LoginAuth({onLoginSuccess}) {

  const dispatch = useDispatch();
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  })
  const [error, setError] = useState("");
  const language = useSelector((state) => state.language.language);

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
    setError("");
  };

  const validate = () => {
    const {email, password} = loginData;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      if (language==='EN') {
        return "Invalid email address.";
      } else  {return "Недійсна адреса електронної пошти.";}
    }

    const passwordRegex = /^(?=.*\d).{6,}$/;
    if (!passwordRegex.test(password)) {
      if(language==='EN') {
        return "Password must be at least 6 characters and contain at least one digit.";
      } else {return 'Пароль повинен складатися щонайменше з 6 символів і містити щонайменше одну цифру.'}
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validateError = validate();
    if (validateError) {
      setError(validateError);
      return;
    }

    try {
      const data = await loginUser(loginData);

      if (!data) {
        throw new Error(data.message || (language==='EN' ? "User not found" : "Користувача не знайдено"));
      }
      dispatch(setUser(data));
      localStorage.setItem('user', JSON.stringify(data));

      setError("");
      onLoginSuccess();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1 className="header-text">{language==='EN' ? 'Login:' : 'Авторизація:'}</h1>
      <form className="login-form" onSubmit={handleSubmit}>
        <label>{language==='EN' ? 'Email:' : 'Електрона пошта:'}</label>
        <input name="email" type="email"  value={loginData.email} onChange={handleChange} />

        <label>{language==='EN' ? 'Password:' : 'Пароль:'}</label>
        <input name="password" type="password" value={loginData.password} onChange={handleChange} />

        <div className="form-footer_error">
          {error && <div className="error-message">{error}</div>}
        </div>
        <button className="login-btn" type="submit">{language==='EN' ? 'Login' : 'Авторизуватися'}</button>
      </form>

    </div>
  );
}