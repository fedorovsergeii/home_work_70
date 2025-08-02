import '../css/productCard.css'
import { useSelector} from "react-redux";
import {addToBasket} from "../services/basketService.js";
import {ToastContainer, toast, Bounce} from 'react-toastify';
import {useNavigate} from "react-router";

const ProductCard = ({ product }) => {
  const language = useSelector((state) => state.language.language);
  const theme = useSelector((state) => state.theme.theme);
  const user = useSelector((state) => state.user);
  const notify = (text) => toast(text);
  const navigate = useNavigate();


  const handleAddToBasket = () => {
     const productToAdd = {
       ...product,
       userId: user.userId,
     };
     addToBasket(productToAdd);

    if(language==='EN') {
      notify('Added to cart: \n' + product.name_en);
    } else {notify('Додано в кошик: ' +'\n' + product.name);}
  }

  const handleGoToProduct = (product) => {
    navigate(`${product._id}`, {state:{product}});
  }

  return (
   <>
     <div className={`card ${theme}` } >
       <div onClick={() =>handleGoToProduct(product)}  className={'card-header'}>
         <img className={'img-logo'} src={`http://localhost:3007/images/${product.image[0]}.jpg`} alt={product.name}/>
         <p>{language==='EN'? product.name_en : product.name}</p>
       </div>
       <div className={"card_footer"}>
         <p  className={"price"}>{product.price} {language==='EN'? 'uah' : 'грн'}</p>
         <button className={`btnOK ${theme}`} onClick={handleAddToBasket}>
           {language==='EN'? 'Buy now' : 'Купити'}
         </button>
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
         theme="light"
         transition={Bounce}
       />
     </div>

   </>
  );
};

export default ProductCard;