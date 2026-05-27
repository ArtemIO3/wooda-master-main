import React, { useState } from "react";
import "../ProductPage/ProductPage.css";
import { Header, HeaderUnder } from "../Header/Header";
import { useNavigate } from "react-router-dom";
import { Footer } from "../Footer/Footer";
export function SofaSell() {
  const [count, setCount] = useState(1);
  const [mainImage, setMainImage] = useState("/sofa.jpg");

  const navigate = useNavigate();

  const images = [
    "/sofa.jpg",
    "/sofa2.jpg",
    "/sofa.jpg",
    "/sofa2.jpg"
  ];

  return (
    <div className="product-page">

      <div className="HeaderContainer">
        <Header />
      </div>

      
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Назад
      </button>

      <div className="product-container">

       
        <div className="product-images">

          <div className="main-images">
            <img src={mainImage} alt="sofa" />
            <img src="/sofa2.jpg" alt="sofa2" />
          </div>

          <div className="small-images">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="small"
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>

        </div>

        
        <div className="product-info">

          <h2>VEJLBY</h2>

          <p>
            Софа-ліжко VEJLBY з шезлонгом св.пісочний
          </p>

          <div className="rating">
            ★★★★★ (5)
          </div>

          <h1 className="price">
            60$ <span>/ шт</span>
          </h1>

          <p className="old-price">
            100$ / шт
          </p>

          <p className="delivery-title">
            Доставка чи самовивіз?
          </p>

          <div className="delivery-box">
            <strong>Доставка</strong>
            <span className="delivery-dot"></span>
            <span>В наявності</span>
          </div>

          <div className="delivery-box">
            <strong>В магазинах</strong>
            <span className="delivery-dot"></span>
            <span>В наявності в 81 магазинах</span>
          </div>

          <div className="buy-block">

            <div className="counter">

              <button
                onClick={() =>
                  setCount(count > 1 ? count - 1 : 1)
                }
              >
                -
              </button>

              <span>{count}</span>

              <button
                onClick={() => setCount(count + 1)}
              >
                +
              </button>

            </div>

            <button className="buy-btn">
              Додати в кошик
            </button>

          </div>

        </div>

      </div>





      <div className="tabs">
        <span><li><a href="#characteristic0">Опис</a></li></span>
        <span><li> <a href="#characteristic">Характеристики</a> </li></span>
        <span><li> <a href="#characteristic1">Відгуки</a> </li></span>
      </div>

      
      <div className="description-section">

        <div className="description-left" id="characteristic0">
          <h2>Опис</h2>

          <p>
            Стілець BISTRUP – це стильне поєднання сучасного дизайну та природних матеріалів,
            яке стане справжньою окрасою вашої кухні чи їдальні.
          </p>

          <p>
            Його елегантний оливковий колір додає свіжості інтер’єру,
            а ніжки з натурального дуба підкреслюють витончений скандинавський стиль.
          </p>

          <p>
            Обідній стілець з м’яким сидінням і спинкою з тканини оливкового кольору.
            Ніжки зі сталі під колір дуба.
          </p>

          <p><strong>Артикул: 3605035</strong></p>

          <h3>Пов’язані статті в блозі</h3>

          <div className="blog-container">
            <div className="blog-item">
              <img src="/5ideas.png" alt="" />
              <p>5 ідей по організації простору</p>
            </div>

            <div className="blog-item">
              <img src="/redchairs.png" alt="" />
              <p>Барвисті обідні стільці для сучасної оселі</p>
            </div>

            <div className="blog-item">
              <img src="/bluechair.png" alt="" />
              <p>Ефектний обідній стілець для їдальні</p>
            </div>
          </div>
        </div>

        <div className="description-right">
          <img src="/sofa.jpg" alt="chair" />
        </div>

      </div>




      
<div className="char-section" id="characteristic">
  <h2>Характеристики</h2>

  <div className="char-table">

    <div className="row">
  <div>Матеріал</div>
  <div>Фанера, деревина, ППУ (поліуретан), поліестер, метал</div>
</div>

<div className="row">
  <div>Оббивка</div>
  <div>Зносостійка тканина, приємна на дотик</div>
</div>

<div className="row">
  <div>Наповнювач</div>
  <div>Пінополіуретан (ПУ), середня щільність для комфортної посадки</div>
</div>

<div className="row">
  <div>Колір</div>
  <div>Сірий / Бежевий / Темно-сірий (залежно від модифікації)</div>
</div>

<div className="row">
  <div>Розмір</div>
  <div>ширина: 200 см, висота: 85 см, глибина: 90 см</div>
</div>

<div className="row">
  <div>Висота сидіння</div>
  <div>45 см</div>
</div>

<div className="row">
  <div>Глибина сидіння</div>
  <div>55 см</div>
</div>

<div className="row">
  <div>Тип конструкції</div>
  <div>Каркас із дерева та металевих елементів</div>
</div>

<div className="row">
  <div>Збірка</div>
  <div>Потрібна часткова самостійна збірка</div>
</div>

<div className="row">
  <div>Максимальне навантаження</div>
  <div>до 250 кг</div>
</div>

<div className="row">
  <div>Вага</div>
  <div>45–55 кг</div>
</div>

    <div className="row">
      <div>Виробник</div>
      <div>WOODA</div>
    </div>

  </div>
</div>






<div className="reviews-section" id="characteristic1">

  <h2>Відгуки</h2>

  <div className="reviews-box">

    
    <div className="reviews-top">
      <div className="reviews-rating">
        <span className="stars">★★★★★</span>
        <span className="score">5/5</span>
        <span className="label">Оцінка користувачів</span>
      </div>

      <button 
  className="review-btn" 
  onClick={() => navigate("/comment")}>
    Залишити відгук
    </button>

    </div>
    <hr />

    
    <div className="review-item">
      <div className="review-left">
        <h4>Віктория</h4>
        <div className="stars">★★★★★ <span>5/5</span></div>
      </div>

      <div className="review-text">
        Диван VEJLBY приємно здивував якістю та комфортом. Після кількох тижнів використання можу сказати, що він дуже зручний для щоденного відпочинку: посадка м’яка, але водночас добре підтримує спину, що важливо при тривалому сидінні. Оббивка виглядає міцною, не збирає надто багато пилу і легко очищується вологою серветкою. Окремо хочу відзначити зовнішній вигляд — диван виглядає сучасно і гармонійно вписався в інтер’єр вітальні. Збірка була не складною, інструкція зрозуміла. Загалом, це вдале поєднання ціни, якості та дизайну, яке точно виправдовує очікування.
      </div>
    </div>

    
    <div className="review-item">
      <div className="review-left">
        <h4>Іван</h4>
        <div className="stars">★★★★★ <span>5/5</span></div>
      </div>

      <div className="review-text">
        Купили VEJLBY для щоденного використання у вітальні, і він повністю виправдав себе. Диван досить просторий, легко розміщує кілька людей, при цьому не займає надто багато місця в кімнаті. Матеріали відчуваються надійними: каркас міцний, нічого не скрипить, тканина приємна на дотик і виглядає зносостійкою. Подушки зберігають форму навіть після тривалого використання, не просідають і не деформуються. Також сподобалося, що диван виглядає мінімалістично і підходить під різні стилі інтер’єру. Це практичний варіант як для сім’ї, так і для гостей.
      </div>
    </div>

  </div>
</div>

<Footer/>


    </div>
  );
}