import { useState } from "react";
import "./Blog.css";
import { Header } from "../Header/Header";
import { Footer } from "../Footer/Footer";

const ROOMS = {
  home: [
    { label: "Вітальня", img: "1.1.png" },
    { label: "Кухня",    img: "1.2.png" },
    { label: "Спальня",  img: "1.3.png" },
    { label: "Ванна",    img: "1.4.png" },
    { label: "Кабінет",  img: "1.5.png" },
    { label: "Двір",     img: "1.6.png" },
  ],
  garden: [
    { label: "Тераса",   img: "2.1.png" },
    { label: "Газон",    img: "2.2.png" },
    { label: "Альтанка", img: "2.3.png" },
    { label: "Басейн",   img: "2.4.png" },
 
  ],
  sleep: [
    { label: "Матрац",      img: "3.1.png" },
    { label: "Подушки",     img: "3.2.png" },
    { label: "Ліжко",       img: "3.3.png" },
    { label: "Ковдра",      img: "3.4.png" },
    { label: "Простирадло", img: "3.5.png" },
    { label: "Освітлення",  img: "3.6.png" },
  ],
};

const POSTS = {
  home: [
    { id: 1,  title: "Секрети доні онічності: як доглядати за меблями з натурального дерева", img: "1.png", link: "/pageblog" },
    { id: 2,  title: "Порадник з вибору меблів для телебачення у вашій кімнаті",               img: "2.png", link: "/pageblog" },
    { id: 3,  title: "Настільні рішення для невеликих квартир та просторів",                   img: "3.png", link: "/pageblog" },
    { id: 4,  title: "Як вибрати правильний диван для вашої вітальні",                         img: "4.png", link: "/pageblog" },
    { id: 5,  title: "Мінімалістичний дизайн спальні: тренди 2024 року",                       img: "5.png", link: "/pageblog" },
  ],
  garden: [
    { id: 6,  title: "Як створити стиль місця для саду: натуральні меблі для відпочинку та погоду", img: "6.png", link: "/pageblog" },
    { id: 7,  title: "5 ідей для оформлення саду з плетеними меблями",                             img: "7.png", link: "/pageblog" },
    { id: 8,  title: "Стільці для саду: як обрати правильну модель",                               img: "8.png", link: "/pageblog" },
    { id: 9,  title: "Тераса мрії: ідеї оформлення садового простору",                             img: "9.png", link: "/pageblog" },
    { id: 10, title: "Сонячна тераса: меблі які прослужать довго та не зіпсуються",                img: "10.png", link: "/pageblog" },
  ],
  sleep: [
    { id: 11, title: "Чому важливо звертати увагу на якість матраців: все про комфорт і підтримку", img: "11.png", link: "/pageblog" },
    { id: 12, title: "Як обрати подушку для здорового сну",                                         img: "15.png", link: "/pageblog" },
    { id: 13, title: "Ліжко для дитячої кімнати: безпека і стиль",                                 img: "12.png", link: "/pageblog" },
    { id: 14, title: "Ортопедичний матрац: міф чи реальна необхідність?",                          img: "13.png", link: "/pageblog" },
    { id: 15, title: "Розміри ліжок: яке підійде саме вам",                                        img: "14.png", link: "/pageblog" },
  ],
};

function PostsGrid({ posts }) {
  return (
    <div className="blog-grid">
      <a href={posts[0].link} className="blog-post blog-post-big">
        <img src={posts[0].img} alt={posts[0].title} />
        <div className="blog-overlay"><p>{posts[0].title}</p></div>
      </a>
      <div className="blog-small-grid">
        {posts.slice(1).map((post) => (
          <a key={post.id} href={post.link} className="blog-post">
            <img src={post.img} alt={post.title} />
            <div className="blog-overlay"><p>{post.title}</p></div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Blog() {
  const [active, setActive] = useState("home");

  return (  <div> <Header/>
    <div className="blog">
 
   
      <h1 className="blog-title">Блог</h1>
      <p className="blog-subtitle">Ідеї за кімнатами</p>

      <div className="blog-tabs">
        <button className={`blog-tab ${active === "home"   ? "blog-tab-active" : ""}`} onClick={() => setActive("home")}>Для дому</button>
        <button className={`blog-tab ${active === "garden" ? "blog-tab-active" : ""}`} onClick={() => setActive("garden")}>Для саду</button>
        <button className={`blog-tab ${active === "sleep"  ? "blog-tab-active" : ""}`} onClick={() => setActive("sleep")}>Для сну</button>
      </div>

      <div className="blog-rooms-container">
        <div className="blog-rooms">
          {ROOMS[active].map((r) => (
            <div key={r.label} className="blog-room">
              <div className="blog-room-img-wrap">
                <img src={r.img} alt={r.label} className="blog-room-img" />
              </div>
              <span className="blog-room-label">{r.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="blog-divider" />

      <div className="blog-section">
        <h2 className="blog-section-title">Для дому</h2>
        <PostsGrid posts={POSTS.home} />
      </div>

      <div className="blog-section">
        <h2 className="blog-section-title">Для саду</h2>
        <PostsGrid posts={POSTS.garden} />
      </div>

      <div className="blog-section">
        <h2 className="blog-section-title">Для сну</h2>
        <PostsGrid posts={POSTS.sleep} />
      </div>

    </div>
  
    <Footer/>
    </div>
  );
}