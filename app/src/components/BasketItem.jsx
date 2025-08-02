import '../css/basketItem.css'
import React from 'react';
import myImage  from '../../public/images/delete-button.png'
import { useSelector, useDispatch} from "react-redux";
import {decreaseQuantity, increaseQuantity, removeFromBasket} from "../services/basketService.js";
import {useNavigate} from "react-router";

const BasketItem = ({ product, fetchBasket }) => {

  const language = useSelector((state) => state.language.language);
  const theme = useSelector((state) => state.theme.theme);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleClearItemBasket = async (id) => {
   await removeFromBasket(id);
   fetchBasket();
  }

  const handleAddQtyBasket = async (id) => {
    await increaseQuantity(id);
    fetchBasket();
  }

  const handleMinusQtyBasket = async (id) => {
   await decreaseQuantity(id);
    fetchBasket();
  }

  const handleGoToProduct = (product) => {
    navigate(`/products/${product.itemId}`);
  }


  return (

      <div className={`basket_item ${theme} `}>
        <img onClick={() =>handleGoToProduct(product)}
             className={'img_basket'} src={`http://localhost:3007/images/${product.image[0]}.jpg`} alt={product.name}/>
        <div onClick={() =>handleGoToProduct(product)}  className={'item_name'}>
          {language==='EN' ? product.name_en : product.name}
        </div>
        <div className={'item_qty'}>
          <button onClick={() =>handleMinusQtyBasket(product._id)}>-</button>
          <div className={'qty'}>{product.quantity}</div>
          <button onClick={() =>handleAddQtyBasket(product._id)}>+</button>
        </div>
        <div>{product.price * product.quantity}</div>
        <div className={'btn_del'} onClick={() =>handleClearItemBasket(product._id)}>
          <img src={myImage} alt={'delete'}/>
        </div>
      </div>

  );
};

export default BasketItem;

