import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import ProductVanguard from './components/ProductVanguard'
import ProductNOCX from './components/ProductNOCX'
import Technology from './components/Technology'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Blog from './components/Blog'
import Jobs from './components/Jobs'
import Team from './components/Team'

export default function App() {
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
        <Jobs />
        <Team />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
