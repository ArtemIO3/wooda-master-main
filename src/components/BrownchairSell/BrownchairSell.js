import React, { useState } from "react";
import "../ProductPage/ProductPage.css";
import { Header, HeaderUnder } from "../Header/Header";
import { useNavigate } from "react-router-dom";
import { Footer } from "../Footer/Footer";

export function BrownchairSell() {
  const [count, setCount] = useState(1);
  const [mainImage, setMainImage] = useState("/brownchair.jpg");

  const navigate = useNavigate();

  const images = [
    "/brownchair.jpg",
    "/brownchair2.jpg",
    "/brownchair.jpg",
    "/brownchair2.jpg"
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
            <img src={mainImage} alt="brownchair" />
            <img src="/brownchair2.jpg" alt="brownchair2" />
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

          <h2>BISTRUP</h2>

          <p>
            Стілець обідній BISTRUP оливковий/дуб
          </p>

          <div className="rating">
            ★★★★★ (5)
          </div>

          <h1 className="price">
            90$ <span>/ шт</span>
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
            <span>В наявності в 101 магазинах</span>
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
            Стілець BISTRUP у коричневому кольорі — це стильне та практичне рішення для сучасної кухні або їдальні. Його теплий коричневий відтінок додає інтер’єру затишку та природної гармонії, легко поєднується як із класичними, так і з сучасними меблями.
          </p>

          <p>
            Сидіння має зручну ергономічну форму, що забезпечує комфорт навіть під час тривалого сидіння. Спинка добре підтримує спину, зменшуючи навантаження під час щоденного використання. Міцна конструкція гарантує стабільність і довговічність, а якісні матеріали забезпечують стійкість до зношування.
          </p>

          <p>
            BISTRUP — це вдале поєднання простого скандинавського дизайну, зручності та надійності, яке чудово доповнить будь-який інтер’єр.
          </p>

          <p><strong>Артикул: 1278092</strong></p>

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
          <img src="/brownchair.jpg" alt="chair" />
        </div>

      </div>




      
<div className="char-section" id="characteristic">
  <h2>Характеристики</h2>

  <div className="char-table">

  <div className="row">
  <div>Матеріал каркаса</div>
  <div>Масив дерева, сталь</div>
</div>

<div className="row">
  <div>Оббивка</div>
  <div>Зносостійка тканина (поліестер)</div>
</div>

<div className="row">
  <div>Наповнювач</div>
  <div>Пінополіуретан високої щільності</div>
</div>

<div className="row">
  <div>Колір</div>
  <div>Коричневий, натуральний дуб</div>
</div>

<div className="row">
  <div>Розмір</div>
  <div>ширина: 45 см, висота: 88 см, глибина: 52 см</div>
</div>

<div className="row">
  <div>Висота сидіння</div>
  <div>46 см</div>
</div>

<div className="row">
  <div>Глибина сидіння</div>
  <div>43 см</div>
</div>

<div className="row">
  <div>Вага виробу</div>
  <div>4.2 кг</div>
</div>

<div className="row">
  <div>Максимальне навантаження</div>
  <div>до 110 кг</div>
</div>

<div className="row">
  <div>Збірка</div>
  <div>Потрібна самостійна збірка</div>
</div>

<div className="row">
  <div>Стиль</div>
  <div>Скандинавський, мінімалістичний</div>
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
        <h4>Софія</h4>
        <div className="stars">★★★★★ <span>5/5</span></div>
      </div>

      <div className="review-text">
        Купили стілець BISTRUP у коричневому кольорі для кухні, і він повністю виправдав очікування. Перш за все сподобався зовнішній вигляд — теплий відтінок дерева та тканини виглядає дуже природно і затишно, одразу робить інтер’єр більш “домашнім”. Сидіти на ньому комфортно навіть тривалий час: спинка добре підтримує спину, а сидіння не здається занадто жорстким. Також відчувається, що конструкція міцна — нічого не хитається і не скрипить. За кілька тижнів використання стілець виглядає як новий, тканина не затирається і легко чиститься. Загалом дуже вдале поєднання ціни, якості та дизайну.
      </div>
    </div>
    
    <div className="review-item">
      <div className="review-left">
        <h4>Максим</h4>
        <div className="stars">★★★★★ <span>5/5</span></div>
      </div>

      <div className="review-text">
        Стілець BISTRUP у коричневому виконанні став чудовим доповненням нашої їдальні. Він виглядає стильно та мінімалістично, але водночас досить “тепло”, тому легко вписався в інтер’єр з дерев’яним столом. Збірка була простою, всі деталі добре підігнані. Окремо хочу відзначити зручність — навіть після довгих сімейних вечерь спина не втомлюється, що для мене дуже важливо. Стілець досить легкий, тому його легко пересувати, але при цьому він відчувається надійним і стійким. В цілому це практичний і красивий варіант для щоденного використання.
      </div>
    </div>

  </div>
</div>

<Footer/>
    </div>
  );
}