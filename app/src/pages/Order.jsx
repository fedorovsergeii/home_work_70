import "../css/order.css";
import React, {useEffect, useState} from 'react';
import {useSelector} from "react-redux";
import { getBasket} from "../services/basketService.js";
import {useNavigate} from "react-router";
import {createOrder, getAreas, getCities, getWarehouses} from "../services/orderService.js";

const Order = () => {
  document.title = 'Order';
  const user = useSelector((state) => state.user);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const language = useSelector((state) => state.language.language);
  const [areas, setAreas] = useState([]);
  const [selectedArea, setSelectedArea] = useState('');

  const [orderData, setOrderData] = useState({
    username: user.username || '',
    email: user.email || '',
    amount: '',
    items : [{
      basket_id: '',
      item_id:'',
      item_quantity:'',
      name: '',
      name_en: '',
}],
    city:'',
    branch:'',
    comment: ''
});

  const [cities, setCities] = useState([]);
  const [warehouses, setWarehouses] = useState([]);

  const getItem = async () => {
    const result = await getBasket();
    const totalAmount = result.basket.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const items = result.basket.map(item => ({
      basket_id: item._id,
      item_id: item.itemId,
      item_quantity: item.quantity,
      name: item.name || '',
      name_en: item.name_en || '',
    }));
    setOrderData(prev => ({
      ...prev,
      items: items,
        amount: totalAmount,
    }));
  }
  const getCitiesService =  () => {
    getCities().then(data => {
      setCities(data);
    }).catch(error => {
      console.error("Failed to load areas", error);
    });
  };
    const getAreasService =  () => {
    getAreas().then(data => {
      setAreas(data);
    }).catch(error => {
      console.error("Failed to load areas", error);
    });
  };

    const warehousesService = async (cityRef) => {
      const data = await getWarehouses(cityRef);
      setWarehouses(data);
    }

  useEffect(() => {
    setOrderData((prev) => ({
      ...prev,
      username: user.username || '',
      email: user.email || '',
    }));
  }, [user]);

  useEffect(() => {
    getItem();
    getAreasService();
    getCitiesService();
  }, []);

  useEffect(() => {
    const cityRef = cities.find(c => c.Description === orderData.city)?.Ref;
    if (!cityRef) return;
    warehousesService(cityRef);
  }, [orderData.city]);

  const handleAreaChange = (e) => {
    const area = e.target.value;
    setSelectedArea(area);
    setOrderData(prev => ({ ...prev, city: '', branch: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await createOrder(orderData);
        if (result.success) {
          navigate(`/orderSuccessful/${result.orderId}`);
        } else {
          setError(language === 'EN' ?
              'Failed to place order. Please try again.' :
              'Не вдалося оформити замовлення. Спробуйте ще раз.');
        }

    } catch (error) {
      console.error('Error submitting order:', error);
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOrderData((prev) => ({...prev, [name]: value}));
  };


  return (
    <div className='order'>
      <h1>{language==='EN' ? 'Placing an order' : 'Оформлення замовлення'}</h1>

      <div className='order_content'>
        <div className='order_table'>
          {
            orderData.items.length > 0 ? (
              <ul>
                <li>
                  <div className='table_header'>
                    <div>{language === 'EN' ? 'Product name:' : 'Найменування товару:'}</div>
                    <div>{language === 'EN' ? 'Quantity:' : 'Кількість:'}</div>
                  </div>
                </li>
                {orderData.items.map((item, index) => (
                    <li key={index}>
                      <div className='table_row'>
                        <div>{language === 'EN' ? item.name_en : item.name} </div>
                        <div>{item.item_quantity} {language === 'EN' ? 'pcs.' : 'од.'}</div>
                      </div>
                    </li>
                ))}
              </ul>
            ) : (
                <p>{language === 'EN' ? 'Your basket is empty.' : 'Ваш кошик порожній.'}</p>
            )
          }
        </div>
        <form onSubmit={handleSubmit}>
          <label>{language === 'EN' ? 'Username:' : 'Ім\'я користувача:'}</label>
          <input name='username' type='text' value={orderData.username} onChange={handleChange}/>

          <label>{language === 'EN' ? 'Email:' : 'Електрона пошта:'}</label>
          <input name='email' type='text' value={orderData.email} onChange={handleChange}/>

          <label>{language === 'EN' ? 'Order amount, uah:' : 'Сума замовлення, грн:'}</label>
          <input name='amount' type='text' value={orderData.amount} readOnly/>

          <label>{language === 'EN' ? 'Region:' : 'Область:'}</label>
          <select name="area" value={selectedArea} onChange={handleAreaChange}>
            <option value="">{language === 'EN' ? 'Select a region' : 'Оберіть область'}</option>
            {areas.map(area => (
                <option key={area.Ref} value={area.Description}>
                  {area.Description}
                </option>
            ))}
          </select>

          <label>{language === 'EN' ? 'City:' : 'Місто:'}</label>
          <select name="city" value={orderData.city} onChange={handleChange}>
            <option value="">{language === 'EN' ? 'Select a city' : 'Оберіть місто'}</option>
            {cities
                .filter(city => city.AreaDescription === selectedArea) // фильтрация
                .map(city => (
                    <option key={city.Ref} value={city.Description}>
                      {city.Description}
                    </option>
                ))}
          </select>


          <label>{language === 'EN' ? 'Branch:' : 'Відділення:'}</label>
          <select name="branch" value={orderData.branch} onChange={handleChange}>
            <option value="">{language === 'EN' ? 'Select a branch' : 'Оберіть відділення'}</option>
            {warehouses.map(branch => (
                <option key={branch.Ref} value={branch.Description}>{branch.Description}</option>
            ))}
          </select>

          <label>{language === 'EN' ? 'Comment:' : 'Коментар:'}</label>
          <textarea name='comment' rows='2' value={orderData.comment} onChange={handleChange}/>
          {error && <p className='order_error'>{error}</p>}
          <button className='order_btn'
                  type="submit">{language === 'EN' ? 'Confirm the order' : 'Підтвердити замовлення'}</button>

        </form>
      </div>
    </div>
  );
};

export default Order;