import React from 'react';
import {useSelector} from "react-redux";
import '../css/home.css';

const Home = () => {
  document.title = 'Home page';
  const language = useSelector((state) => state.language.language);
  const theme = useSelector((state) => state.theme.theme);

  return (
    <div className={`home content ${theme}`}>
      <h1>Carp PRO</h1>
      <div>
        <p className={language === 'EN' ? 'hidden' : ''}>
          Риболовля - це один з найпопулярніших видів хобі. Для одних - це хороший відпочинок, для інших - заробіток,
          для третіх - спорт. Досвідчений рибалка знає, що це справа серйозна, тому підходить до питання вибору
          спорядження дуже серйозно.
        </p>
        <p className={language === 'EN' ? '' : 'hidden'}>
          Fishing is one of the most popular hobbies. For some, it is a good rest, for others - earnings, for others
          - sport. An experienced fisherman knows that this is a serious matter, so he approaches the issue of choosing
          equipment very seriously.
        </p>
        <img className={'home_img'} src='../../public/images/fishing-3302535_1280.jpg' alt = 'fishing' />

        <p className={language === 'EN' ? 'hidden' : ''}>
          Наш інтернет-магазин створений саме для тих рибалок, які не просто люблять свою справу, а відносяться
          до неї з усією душею. Ми самі є такими, тому добре знаємо, як зробити похід на риболовлю ідеальним.

           В інтернет-магазині Carp PRO можна знайти все для зимової риболовлі, для літньої риболовлі, для риболовлі
          з ночівлею, для туризму і активного відпочинку на природі. Тут представлені тільки найкращі товари від
          перевірених виробників. Ми користуємося ними самі, тому все, що ви знайдете в цьому магазині - перевірено
          на власному досвіді.
        </p>

        <p className={language === 'EN' ? '' : 'hidden'}>
          Our online store is created specifically for those fishermen who not only love their job, but also treat it
          with all their heart. We are such ourselves, so we know very well how to make a fishing trip perfect.

          In the Carp PRO online store you can find everything for winter fishing, summer fishing, overnight fishing,
          tourism and outdoor activities. Here you will find only the best products from proven manufacturers. We
          use them ourselves, so everything you will find in this store is tested on our own experience.
        </p>
        <img className={'home_img'} src='../../public/images/fishing-4933219_1280.jpg' alt = 'fishing' />
        <div className={language === 'EN' ? 'hidden' : ''}>
          <p>
            Варто відзначити, що наш магазин користується великою популярністю серед багатьох рибалок. Чому? Читайте далі!
          </p>
          <p>
            По-перше, ми пропонуємо тільки перевірені товари. Перед тим, як розмістити щось в нашому магазині, ми
            повинні переконатися, що цей товар точно буде корисним. Багато з асортименту нашого магазину ми беремо
            з собою на риболовлю і на рибальські змагання. Тому ви можете бути впевнені на 100%, що тут ви купите
            тільки те, що дійсно буде вам корисним!
          </p>
          <p>
            По-друге, в нашому магазині завжди відмінні ціни! Ми працюємо безпосередньо з постачальниками, тому можемо
            собі дозволити запропонувати вам доступну ціну. До речі, багато товарів мають кращу ціну на ринку. Зайдіть
            в каталог і переконайтеся в цьому самі.
          </p>
          <p>
            По-третє, у нас ви можете замовити товари для риболовлі онлайн. Вам навіть не потрібно виходити з дому
            і шукати магазин. Все, що вам потрібно вже є у вашому телефоні. Просто відкриваєте сайт, заходите в каталог,
            вибираєте те, що вам потрібно - і все, через кілька днів товар буде у вас!
          </p>
          <p>
            Зверніть увагу! Ви завжди можете отримати якісну консультацію у наших менеджерів. Всі ми дуже добре знаємо
            свої товари і розбираємося в риболовній темі, тому легко допоможемо вибрати те, що підійде саме вам.
          </p>
        </div>

        <div className={language === 'EN' ? '' : 'hidden'}>
          <p>
            It is worth noting that our store is very popular among many fishermen. Why? Read on!
          </p>
          <p>
            Firstly, we offer only proven products. Before we place something in our store, we
            have to make sure that this product will definitely be useful. We take a lot of the assortment of our store
            with us on fishing trips and fishing competitions. Therefore, you can be 100% sure that here you will buy
            only what will really be useful to you!
          </p>
          <p>
            Secondly, our store always has great prices! We work directly with suppliers, so we can
            afford to offer you an affordable price. By the way, many products have the best price on the market. Go
            to the catalog and see for yourself.
          </p>
          <p>
            Thirdly, you can order fishing supplies online from us. You don't even need to leave your home
            and look for a store. Everything you need is already on your phone. Just open the website, go to the catalog,
            choose what you need - and that's it, in a few days the goods will be with you!
          </p>
          <p>
            Please note! You can always get quality advice from our managers. We all know our products very well and
            are knowledgeable about fishing, so we can easily help you choose what is right for you.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Home;