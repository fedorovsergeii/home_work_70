import React from 'react';
import {useSelector} from "react-redux";
import {useNavigate, useParams} from "react-router";

const OrderSuccessful = () => {



    document.title = 'Order Successful';
    const language = useSelector((state) => state.language.language);
    const theme = useSelector((state) => state.theme.theme);
    const {orderId} = useParams();
    const navigate = useNavigate();

    const handleGoToProduct = () => {
        navigate(`/`);
    }

    return (
        <>
            <div className={`order-successful content ${theme}`}>
                <div>
                    <h1>{language === 'EN'
                        ? 'Your order has been successfully placed.'
                        : 'Ваше замовлення успішно оформлено.'}
                    </h1>
                    <h2>{language === 'EN'
                        ? 'Thank you for your order! Your order ID is: ' + orderId
                        : 'Дякуємо за ваше замовлення! Ваш ID замовлення: ' + orderId}
                    </h2>
                    <h2>{language === 'EN'
                        ? 'A manager will contact you soon.'
                        : 'Менеджер скоро з вами зв`яжеться.'}
                    </h2>

                    <button
                        onClick={handleGoToProduct}>{language === 'EN' ? 'Go to the homepage' : 'Перейти на головну сторінку'}</button>

                </div>

            </div>
        </>
    );
};

export default OrderSuccessful;