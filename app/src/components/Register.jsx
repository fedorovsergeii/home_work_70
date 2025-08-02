import "../css/userAuth.css";
import React, { useState } from "react";
import {useSelector} from "react-redux";
import {createUser} from "../services/userService.js";

const RegisterForm = ({ onLoginSuccess }) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });
  const language = useSelector((state) => state.language.language);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const clearFields = () => {
    setFormData({
      username: "",
      email: "",
      password: ""
    });
    document.getElementsByName('confirm')[0].value = "";
    setError("");
    setSuccessMessage("");
  };

  const validateForm = () => {
    const { username, email, password} = formData;

    if (username.trim().length < 3) {
      if(language==='EN'){
        return "Username must be at least 3 characters long.";
      } else {return 'Ім\'я користувача має містити щонайменше 3 символи'}
    }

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

    if (password !== document.getElementsByName('confirm')[0].value ) {
      if(language==='EN') {
        return "Passwords do not match.";
      } else  {return "Паролі не збігаються.";}
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
        const data = await createUser(formData);
        if (!data) {
          throw new Error(data.message || "Registration failed");
        }

      setSuccessMessage(language ==='EN' ? 'Registration successful!' : 'Реєстрація успішна!');
      setError("");
      setTimeout(() => {
        onLoginSuccess();
      }, 1000);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1 className="header-text">{language==='EN' ? 'Registration' : 'Реєстрація'}</h1>
      <form className="register-form" onSubmit={handleSubmit}>
        <label>{language==='EN' ? 'Username:' : 'Ім\'я користувача:'}</label>
        <input name="username" type="text" value={formData.username} onChange={handleChange}/>

        <label>{language==='EN' ? 'Email:' : 'Електрона пошта:'}</label>
        <input name="email" type="email" value={formData.email} onChange={handleChange}/>

        <label>{language==='EN' ? 'Password:' : 'Пароль:'}</label>
        <input name="password" type="password" value={formData.password} onChange={handleChange}/>

        <label>{language==='EN' ? 'Confirm Password:' : 'Підтвердіть пароль:'}</label>
        <input name="confirm" type="password" />

        <div className="form-footer_error">
          {error && <div className="error-message">{error}</div>}
          {successMessage && (
            <div className="success-message">{successMessage}</div>
          )}
        </div>

        <div className="register-form_footer">
          <button type="button" onClick={clearFields}>
            {language==='EN' ? 'Clear all fields' : 'Очистити всі поля'}
          </button>
          <button type="submit">{language==='EN' ? 'Register' : 'Зареєструватися'}</button>
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;
