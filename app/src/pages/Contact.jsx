import React from 'react';
import {useSelector} from "react-redux";
import '../css/contact.css'

const Contact = () => {
  document.title = 'Contact';
  const language = useSelector((state) => state.language.language);
  const theme = useSelector((state) => state.theme.theme);

  return (
    <div className={`contact content ${theme}`}>
      <div className={language === 'EN' ? 'hidden' : ''}>
        <h1>Зв'язатися з нами:</h1>
        <p>місто Дніпро</p>
        <p>вул. Янтарна, буд. 39</p>
        <p> +38(066)98-65-365</p>
        <p> Працюємо с Пн-Нд з 7:00 до 20:00</p>
      </div>
      <div className={language === 'EN' ? '' : 'hidden'}>
        <h1>Contact us:</h1>
        <p>city of Dnipro</p>
        <p>Yantarna St., house 39</p>
        <p> +38(066)98-65-365</p>
        <p> We work Mon-Sun from 7:00 to 20:00</p>
      </div>
    </div>
  );
};

export default Contact;