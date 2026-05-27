import React, { useState } from "react";
import "../ProductPage/ProductPage.css";
import { Header, HeaderUnder } from "../Header/Header";
import { useNavigate } from "react-router-dom";
import { Footer } from "../Footer/Footer";

export function CarpetSell() {
  const [count, setCount] = useState(1);
  const [mainImage, setMainImage] = useState("/carpet.jpg");

  const navigate = useNavigate();

  const images = [
    "/carpet.jpg",
    "/carpet2.jpg",
    "/carpet.jpg",
    "/carpet2.jpg"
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
            <img src="/carpet2.jpg" alt="carpet2" />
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

          <h2>RYPESTARR</h2>

          <p>
            Килим RYPESTARR 160х230см чорний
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
            <span>В наявності в 96 магазинах</span>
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
            Килим RYPESTARR — це стильний елемент інтер’єру, який додає простору затишку, тепла та завершеного вигляду. Його лаконічний дизайн легко вписується як у сучасні, так і в класичні інтер’єри, підкреслюючи атмосферу комфорту в кімнаті.
          </p>

          <p>
            Завдяки якісним матеріалам килим приємний на дотик, зносостійкий і підходить для щоденного використання. Він добре тримає форму, не втрачає насиченість кольору з часом і легко поєднується з різними меблями та декоративними елементами.
          </p>

          <p>
            RYPESTARR ідеально підходить для вітальні, спальні або робочого простору, створюючи м’яку та затишну атмосферу в будь-якому приміщенні.
          </p>

          <p><strong>Артикул: 6324090</strong></p>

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
          <img src="/carpet.png" alt="chair" />
        </div>

      </div>




      
<div className="char-section" id="characteristic">
  <h2>Характеристики</h2>

  <div className="char-table">

    <div className="row">
  <div>Матеріал</div>
  <div>Поліестер, джут, синтетичне волокно</div>
</div>

<div className="row">
  <div>Тип виробу</div>
  <div>Килим для підлоги</div>
</div>

<div className="row">
  <div>Ворс</div>
  <div>Середньої довжини, м’який</div>
</div>

<div className="row">
  <div>Колір</div>
  <div>Чорний, графітовий</div>
</div>

<div className="row">
  <div>Розмір</div>
  <div>ширина: 160 см, довжина: 230 см</div>
</div>

<div className="row">
  <div>Форма</div>
  <div>Прямокутна</div>
</div>

<div className="row">
  <div>Призначення</div>
  <div>Вітальня, спальня, офіс</div>
</div>

<div className="row">
  <div>Антиковзка основа</div>
  <div>Так</div>
</div>

<div className="row">
  <div>Догляд</div>
  <div>Легке очищення пилососом</div>
</div>

<div className="row">
  <div>Вага</div>
  <div>5.5 кг</div>
</div>

<div className="row">
  <div>Стійкість до зносу</div>
  <div>Висока</div>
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
        <h4>Злата</h4>
        <div className="stars">★★★★★ <span>5/5</span></div>
      </div>

      <div className="review-text">
        Килим RYPESTARR дуже сподобався після покупки — він повністю змінив атмосферу в кімнаті. Спочатку переживав, що темний колір може виглядати занадто похмуро, але насправді він додає інтер’єру глибини та виглядає дуже стильно. Матеріал приємний на дотик, не жорсткий, і по ньому комфортно ходити навіть босоніж. Килим добре тримається на підлозі, не ковзає і не збирається хвилями. За кілька тижнів використання не помітив деформацій чи втрати кольору. Також він досить легко чиститься — пилосос справляється без проблем. Загалом це вдалий вибір для вітальні або спальні, якщо хочеться додати затишку та сучасного вигляду.
      </div>
    </div>

    
    <div className="review-item">
      <div className="review-left">
        <h4>Данило</h4>
        <div className="stars">★★★★★ <span>5/5</span></div>
      </div>

      <div className="review-text">
        Придбав килим RYPESTARR для спальні, і він виявився навіть кращим, ніж очікував. Дуже сподобалась якість — матеріал щільний, але м’який, не “дешевий” на вигляд. Після розкладання швидко вирівнявся і ліг рівно, без загнутих країв. В кімнаті одразу стало тепліше та затишніше, особливо вранці, коли приємно ставати босими ногами на м’яку поверхню. Колір універсальний, тому легко поєднується з різними меблями. Також важливо, що він не притягує надто багато пилу і не потребує складного догляду. В цілому це практичний і красивий елемент інтер’єру, який точно вартий своїх грошей.
      </div>
    </div>

  </div>
</div>

<Footer/>

    </div>
  );
}