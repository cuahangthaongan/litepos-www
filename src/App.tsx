import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import Gallery from "./pages/Gallery";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b">
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 font-semibold">
          <img src="/favicon.ico" alt="LitePOS" className="h-6 w-6" />
          <span>LitePOS</span>
        </NavLink>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/tinh-nang">Tính năng</NavLink>
          <NavLink to="/gia">Giá</NavLink>
          <NavLink to="/thu-vien">Hình ảnh</NavLink>
          <NavLink to="/faq">FAQ</NavLink>
          <NavLink to="/lien-he">Liên hệ</NavLink>
          <a href="https://litepos.io.vn/" className="px-3 py-1.5 rounded-lg bg-brand text-white">Vào POS</a>
        </nav>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-gray-600 dark:text-gray-300">
        <div className="flex justify-between">
          <p>© {new Date().getFullYear()} LitePOS</p>
          <a href="https://litepos.io.vn/">Vào POS</a>
        </div>
      </div>
    </footer>
  );
}
export default function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/tinh-nang" element={<Features/>} />
          <Route path="/gia" element={<Pricing/>} />
          <Route path="/thu-vien" element={<Gallery/>} />
          <Route path="/faq" element={<FAQ/>} />
          <Route path="/lien-he" element={<Contact/>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
