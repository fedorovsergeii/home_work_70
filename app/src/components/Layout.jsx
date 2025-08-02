import React, {useEffect, useState} from 'react';
import {NavLink, Outlet} from "react-router-dom";
import {useSelector} from "react-redux";
import LanguageToggle from "./LanguageToggle.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import LoginAuth from "./Login.jsx";
import Modal from "../pages/Modal.jsx";
import RegisterForm from "./Register.jsx";
import { useDispatch } from 'react-redux';
import {clearUser, setUser} from '../redux/userSlice.js';

const Layout = () => {

  const language = useSelector((state) => state.language.language);
  const theme = useSelector((state) => state.theme.theme);
  const user = useSelector((state) => state.user);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState(null);

  const openModal = (type) => {
    setModalContent(type);
    setIsModalOpen(true);
  };

  const dispatch = useDispatch();
  const renderModalContent = () => {
    switch (modalContent) {
      case 'login':
        return <LoginAuth onLoginSuccess={() => setIsModalOpen(false)}/>;
      case 'register':
        return <RegisterForm onLoginSuccess={() => setIsModalOpen(false)}/>;
      default:
        return null;
    }
  };


  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      dispatch(setUser(JSON.parse(storedUser)));
    }
  }, [ user.username]);

 const handleLogout = () => {
   dispatch(clearUser());
   localStorage.removeItem('user');
 }

  return (
    <>
    <div className={`header_menu ${theme}`}>
      <ul className={`menu_list ${theme}`}>
        <li>
          <NavLink to="/">{language === 'EN' ? 'Home' : 'Головна'}</NavLink>
        </li>
        <li>
          <NavLink to="/products" >{language === 'EN' ? 'Products' : 'Товари'}</NavLink>
        </li>
        <li>
          <NavLink to="/contact" end>{language === 'EN' ? 'Contact' : 'Контакти'}</NavLink>
        </li>
        <li>
          <div className={'header_basket'}>
            <NavLink to="/basket">
              {language === 'EN' ? 'Basket' : 'Кошик'}
            </NavLink>
          </div>
        </li>
      </ul>

      <div className="config_bar">
        <div className='user'>{user.username || (language === 'EN' ? 'Quest' : 'Гість')}</div>
        <button className={`btn_login ${user?.username == null ? '' : 'hidden'}`} onClick={() => openModal('register')}>
          {language === 'EN' ? 'Register' : 'Реєстрація'}
        </button>
        <button className={`btn_login ${user?.username == null ? '' : 'hidden'}`} onClick={() => openModal('login')}>
          {language === 'EN' ? 'Login' : 'Увійти'}
        </button>
        <button className={`btn_login ${user?.username == null ? 'hidden' : ''}`} onClick={handleLogout}>
          {language === 'EN' ? 'Logout' : 'Вийти'}
        </button>
        <ThemeToggle/>
        <LanguageToggle/>
      </div>

    </div>
      <Modal show={isModalOpen} onClose={() => setIsModalOpen(false)}>
        {renderModalContent()}
      </Modal>
        <Outlet/>
    </>
  );
};

export default Layout;