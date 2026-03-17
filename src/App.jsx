import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import ProductVanguard from './components/ProductVanguard';
import ProductNOCX from './components/ProductNOCX';
import Technology from './components/Technology';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Blog from './components/Blog';
import Jobs from './components/Jobs';
import Team from './components/Team';
import VanguardPage from './pages/VanguardPage';
import NOCXPage from './pages/NOCXPage';

function HomePage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Technology />
        <Stats />
        <ProductVanguard />
        <ProductNOCX />
        <Team />
        <Jobs />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<><ScrollToTop /><HomePage /></>} />
      <Route path="/vanguard" element={<><ScrollToTop /><VanguardPage /></>} />
      <Route path="/nocx" element={<><ScrollToTop /><NOCXPage /></>} />
    </Routes>
  );
}
