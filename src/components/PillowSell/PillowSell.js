import React, { useState } from "react";
import "../ProductPage/ProductPage.css";
import { Header, HeaderUnder } from "../Header/Header";
import { useNavigate } from "react-router-dom";
import { Footer } from "../Footer/Footer";

export function PillowSell() {

  const [count, setCount] = useState(1);
  const [mainImage, setMainImage] = useState("/pillow.png");

  const navigate = useNavigate();

  const images = [
    "/pillow.png",
    "/pillow2.jpg",
    "/pillow.png",
    "/pillow2.jpg"
  ];

  return (
    <div className="product-page" id="product-page">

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
            <img src={mainImage} alt="pillow" />
            <img src="/pillow2.jpg" alt="pillow" />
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

          <h2>FLADSTJERNE</h2>

          <p>
            Подушка FLADSTJERNE 30x30см в асортименті
          </p>

          <div className="rating">
            ★★★★★ (8)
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
            <span>В наявності в 56 магазинах</span>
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
            Подушка FLADSTJERNE — це комфортний і стильний аксесуар для дому, який додає затишку будь-якому інтер’єру. Вона створена для щоденного використання: підходить як для відпочинку на дивані, так і для підтримки спини під час сидіння.
          </p>

          <p>
            Наповнювач забезпечує м’якість і пружність, завдяки чому подушка добре тримає форму та залишається зручною навіть після тривалого використання. Чохол приємний на дотик, легко поєднується з різними стилями інтер’єру — від мінімалізму до більш класичних рішень.
          </p>

          <p>
            FLADSTJERNE чудово підходить для створення домашнього затишку, додаючи кімнаті тепла та завершеного вигляду. Це простий, але функціональний елемент декору, який поєднує комфорт і практичність.
          </p>

          <p><strong>Артикул: 520808</strong></p>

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
          <img src="/pillow.png" alt="chair" />
        </div>

      </div>




      
<div className="char-section" id="characteristic">
  <h2>Характеристики</h2>

  <div className="char-table">

    <div className="row">
  <div>Матеріал</div>
  <div>Поліестер, ППУ (поліуретан)</div>
</div>

<div className="row">
  <div>Наповнювач</div>
  <div>Піноматеріал: ПУ (поліуретан)</div>
</div>

<div className="row">
  <div>Щільність наповнювача</div>
  <div>24 кг/м³</div>
</div>

<div className="row">
  <div>Колір</div>
  <div>Оливковий</div>
</div>

<div className="row">
  <div>Розмір</div>
  <div>ширина: 44 см, довжина: 44 см</div>
</div>

<div className="row">
  <div>Форма</div>
  <div>Квадратна</div>
</div>

<div className="row">
  <div>Чохол</div>
  <div>Знімний, поліестер</div>
</div>

<div className="row">
  <div>Догляд</div>
  <div>Ручне чищення / делікатне прання</div>
</div>

<div className="row">
  <div>Використання</div>
  <div>Для дивану, крісла, спальні</div>
</div>

<div className="row">
  <div>Вага</div>
  <div>420г</div>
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
        <h4>Анастасія </h4>
        <div className="stars">★★★★★ <span>5/5</span></div>
      </div>

      <div className="review-text">
        Подушка FLADSTJERNE дуже сподобалась за якістю та комфортом. Використовую її щодня на дивані під час перегляду фільмів або читання, і вона дійсно робить відпочинок набагато зручнішим. Наповнювач досить пружний, завдяки чому подушка не просідає і добре тримає форму навіть після тривалого використання. Приємно, що вона не стає «плоскою» через кілька днів, як це буває з дешевшими аналогами. Чохол м’який на дотик, не викликає подразнення і добре виглядає в інтер’єрі. Колір універсальний, тому легко поєднується з іншими речами в кімнаті. Загалом це простий, але дуже практичний аксесуар, який додає затишку та комфорту в повсякденному житті.
      </div>
    </div>

    
    <div className="review-item">
      <div className="review-left">
        <h4>Володимир</h4>
        <div className="stars">★★★★★ <span>5/5</span></div>
      </div>

      <div className="review-text">
        Купив подушку FLADSTJERNE для дивану, і вона виявилась набагато кращою, ніж очікував. В першу чергу сподобалась її щільність — вона м’яка, але при цьому добре підтримує спину, що особливо важливо під час тривалого сидіння. Також помітно, що матеріали якісні: нічого не скрипить, не збивається і не втрачає форму. Подушка зручна як для використання під спину, так і як декоративний елемент. Вона додає кімнаті більш затишного вигляду і робить диван візуально більш «живим». Після кількох тижнів використання жодних недоліків не виявив — це дійсно вдале поєднання практичності та комфорту.
      </div>
    </div>

  </div>
</div>
<Footer/>
    </div>
  );
}