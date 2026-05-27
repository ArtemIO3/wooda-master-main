import React, { useState } from "react";
import "../ProductPage/ProductPage.css";
import { Header, HeaderUnder } from "../Header/Header";
import { useNavigate } from "react-router-dom";
import { Footer } from "../Footer/Footer";

export function LampSell() {
  const [count, setCount] = useState(1);
  const [mainImage, setMainImage] = useState("/lamp.png");

  const navigate = useNavigate();

  const images = [
    "/lamp.png",
    "/lamp2.avif",
    "/lamp.png",
    "/lamp2.avif"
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
            <img src={mainImage} alt="lamp" />
            <img src="/lamp2.avif" alt="lamp2" />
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

          <h2>JULIUS</h2>

          <p>
            Лампа настільна JULIUS д.19см в.39см натуральний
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
            Настільна лампа JULIUS — стильне та практичне рішення для сучасного інтер’єру. Модель виконана у мінімалістичному скандинавському стилі, завдяки чому чудово доповнює спальню, вітальню, кабінет або робочий простір.
          </p>

          <p>
            Натуральний колір та поєднання металу, дерева і текстилю надають лампі елегантного та затишного вигляду.
          </p>

          <p>
            Лампа має компактні розміри — діаметр 19 см та висоту 39 см, тому не займає багато місця на столі чи приліжковій тумбі
          </p>

          <p><strong>Артикул: 9708045</strong></p>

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
          <img src="/lamp.png" alt="chair" />
        </div>

      </div>




      
<div className="char-section" id="characteristic">
  <h2>Характеристики</h2>

  <div className="char-table">

   <div className="row">
  <div>Матеріал</div>
  <div>Метал, дерево, текстиль</div>
</div>

<div className="row">
  <div>Колір</div>
  <div>Натуральний</div>
</div>

<div className="row">
  <div>Розмір</div>
  <div>діаметр: 19 см, висота: 39 см</div>
</div>

<div className="row">
  <div>Тип лампи</div>
  <div>Настільна лампа</div>
</div>

<div className="row">
  <div>Тип цоколя</div>
  <div>E27</div>
</div>

<div className="row">
  <div>Живлення</div>
  <div>220–240V</div>
</div>

<div className="row">
  <div>Стиль</div>
  <div>Скандинавський, сучасний, мінімалістичний</div>
</div>

<div className="row">
  <div>Призначення</div>
  <div>Для спальні, вітальні, кабінету, робочого столу</div>
</div>

<div className="row">
  <div>Особливості</div>
  <div>Компактний розмір, м’яке освітлення, сучасний дизайн</div>
</div>

<div className="row">
  <div>Інструкція по збірці</div>
  <div>Самостійне збирання</div>
</div>

<div className="row">
  <div>Догляд</div>
  <div>Протирати сухою або злегка вологою тканиною</div>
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
        <h4>Александра</h4>
        <div className="stars">★★★★★ <span>5/5</span></div>
      </div>

      <div className="review-text">
        Дуже задоволені покупкою настільної лампи JULIUS. Лампа виглядає стильно, сучасно та водночас дуже затишно. Натуральний колір чудово поєднується зі світлими меблями та дерев’яними елементами інтер’єру. Використовуємо її у спальні на приліжковій тумбі — ввечері створює приємне м’яке освітлення, яке не подразнює очі. Якість матеріалів хороша, конструкція стійка та надійна. Окремо сподобалося, що лампа компактна та не займає багато місця.
      </div>
    </div>

    
    <div className="review-item">
      <div className="review-left">
        <h4>Олексій</h4>
        <div className="stars">★★★★★ <span>5/5</span></div>
      </div>

      <div className="review-text">
        Купували лампу JULIUS для робочого столу в домашньому кабінеті. Виглядає дуже акуратно та дорого, хоча ціна цілком доступна. Освітлення комфортне для роботи за ноутбуком та читання. Дизайн мінімалістичний, без зайвих деталей, тому лампа гармонійно вписалася в сучасний інтер’єр. Збирання просте та швидке, всі деталі якісні. Після кількох тижнів використання залишилися лише позитивні враження.
      </div>
    </div>

  </div>
</div>


<Footer/>

    </div>
  );
}