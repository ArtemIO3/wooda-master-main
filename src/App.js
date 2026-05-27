import './App.css';
import { MainPage } from './components/MainPage/MainPage';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProductPage } from './components/ProductPage/ProductPage';
import { CommentPage } from './components/CommentPage/CommentPage';
import  Blog from './components/Blog/Blog';
import PageBlog from './components/PageBlog/PageBlog';
import { LampSell } from "./components/LampSell/LampSell";
import { PillowSell } from "./components/PillowSell/PillowSell";
import { SofaSell } from "./components/SofaSell/SofaSell";
import { CarpetSell } from "./components/CarpetSell/CarpetSell";
import { BrownchairSell } from "./components/BrownchairSell/BrownchairSell";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/comment" element={<CommentPage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/pageblog" element={<PageBlog />} />
        <Route path="/comment" element={<CommentPage />} />
        <Route path="/lamp" element={<LampSell />} />
        <Route path="/pillow" element={<PillowSell />} />
        <Route path="/sofa" element={<SofaSell />} />
        <Route path="/carpet" element={<CarpetSell />} />
        <Route path="/brownchair" element={<BrownchairSell />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
