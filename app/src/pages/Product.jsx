import  'react-responsive-carousel/lib/styles/carousel.min.css';
import '../css/product.css';
import React, {useEffect, useState} from 'react';
import {useSelector} from "react-redux";
import {useLocation, useNavigate, useParams} from "react-router";
import {Carousel} from "react-responsive-carousel";
import {ToastContainer, toast, Bounce} from 'react-toastify';
import {addToBasket} from "../services/basketService.js";
import { useDispatch } from 'react-redux';
import {getProduct} from "../services/productService.js";


const Product = () => {
  document.title = 'Product';
  const language = useSelector((state) => state.language.language);
  const theme = useSelector((state) => state.theme.theme);
  const location = useLocation();
  const notify = (text) => toast(text);
  const navigate = useNavigate();
  const [product, setProduct] = useState(location.state?.product || null);
  const {productId} = useParams();
  const images = product?.image || [];
  const dispatch = useDispatch();

  const getProductId = async (productId) => {
      const data = await getProduct(productId);
        if (data) {
            setProduct(data);
        } else {
            navigate('*');
        }
  }

  useEffect(() => {
      getProductId(productId);
  }, [productId ]);

  const handleAddToBasket = () => {
    addToBasket(product);
    if(language==='EN') {
      notify('Added to cart: \n' + product.name_en);
    } else {notify('Додано в кошик: ' +'\n' + product.name);}
  }

  const handleGoBack = () => {
    navigate(-1);
  };

  if (!product) {
    return (
      <div className={`product content ${theme}`}>
        <p>{language === 'EN' ? 'Loading product...' : 'Завантаження товару...'}</p>
      </div>
    );
  }

  return (
    <div className={`product content ${theme}`}>
      <div className={`btn_back ${theme}`}>
        <div onClick={handleGoBack}>&#10006;</div>
      </div>
      <div className={'product_header'}>{language=== 'EN' ? product.name_en : product.name}</div>
     <div className={`product_desc ${theme}`}>
       <div className={'demo-carousel'}>
         {images.length > 0 ? (
           <Carousel>
             {images.map((imgSrc, index) => (
               <div key={index}>
                 <img src={`http://localhost:3007/images/${imgSrc}.jpg`} alt={`product image ${index + 1}`} />
               </div>
             ))}
           </Carousel>
         ) : (

           <p>{language=== 'EN' ? 'There is no image for this product.' : 'Немає зображень для цього товару.'}</p>
         )}
       </div>
       <div className={'product_content'}>
         <div className={'product_price'}>{product.price} {language==='EN' ? 'uah' : 'грн'}</div>
         <button className={`product_btn ${theme}`} onClick={handleAddToBasket}>
           {language==='EN'? 'Buy now' : 'Купити'}
         </button>
         <div className={'product_title'}>{language=== 'EN' ? product.title_en : product.title}</div>
       </div>
     </div>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme= 'light'
        transition={Bounce}
      />
    </div>
  );
};

export default Product;