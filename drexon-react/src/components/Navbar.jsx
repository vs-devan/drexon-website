import { useState, useEffect } from 'react';
import DrexonWhite from '../assets/Drexon.png';
import DrexonBlack from '../assets/Drexon1.svg';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className={`fixed top-0 max-w-[100vw] left-0 right-0 z-[1000] h-20 flex items-center transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-white border-b-border' 
          : 'bg-transparent border-transparent'
      }`} id="nav">
        <div className="w-full max-w-[1200px] mx-auto px-6 flex items-center justify-between">
          <a href="#" className="flex flex-col leading-none relative" aria-label="Drexon Industries home">
            {/* White logo - shows on page load */}
            <img 
              src={DrexonWhite} 
              alt="Drexon Logo" 
              className={`h-20 w-auto transition-opacity duration-300 ${scrolled ? 'opacity-0' : 'opacity-100'}`}
            />
            {/* Black logo - shows on scroll */}
            <img 
              src={DrexonBlack}
              alt="Drexon Logo" 
              className={`h-15 w-auto transition-opacity duration-300 absolute top-3 left-0 ${scrolled ? 'opacity-100' : 'opacity-0'}`}
            />
          </a>
          <div className="hidden md:flex gap-8" id="navLinks">
            <a 
              href="#about" 
              className={`text-[14px] font-medium transition-colors duration-200 ${
                scrolled 
                  ? 'text-text hover:text-gold' 
                  : 'text-white hover:text-[#c8a96e]'
              }`}
            >
              About
            </a>
            <a 
              href="#technology" 
              className={`text-[14px] font-medium transition-colors duration-200 ${
                scrolled 
                  ? 'text-text hover:text-gold' 
                  : 'text-white hover:text-[#c8a96e]'
              }`}
            >
              Technology
            </a>
            <a 
              href="#products" 
              className={`text-[14px] font-medium transition-colors duration-200 ${
                scrolled 
                  ? 'text-text hover:text-gold' 
                  : 'text-white hover:text-[#c8a96e]'
              }`}
            >
              Products
            </a>
            <a 
              href="#jobs" 
              className={`text-[14px] font-medium transition-colors duration-200 ${
                scrolled 
                  ? 'text-text hover:text-gold' 
                  : 'text-white hover:text-[#c8a96e]'
              }`}
            >
              Jobs
            </a>
            <a 
              href="#team" 
              className={`text-[14px] font-medium transition-colors duration-200 ${
                scrolled 
                  ? 'text-text hover:text-gold' 
                  : 'text-white hover:text-[#c8a96e]'
              }`}
            >
              Team
            </a>
            <a 
              href="#blogs" 
              className={`text-[14px] font-medium transition-colors duration-200 ${
                scrolled 
                  ? 'text-text hover:text-gold' 
                  : 'text-white hover:text-[#c8a96e]'
              }`}
            >
              Blogs
            </a>
          </div>
          <a 
            href="#contact" 
            className={`hidden md:inline-flex btn btn--outline text-[13px] border rounded-full px-5 py-2 transition-all duration-200 ${
              scrolled
                ? 'border-[#C8A96E] text-text hover:bg-[#C8A96E] hover:text-white'
                : 'border-white text-white hover:border-[#c8a96e] hover:text-[#c8a96e]'
            }`}
          >
            Contact Us
          </a>

          <button
            className={`md:hidden flex flex-col justify-center items-center gap-[5px] w-10 h-10 bg-transparent border-none cursor-pointer z-[1001] transition-transform`}
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span 
              className={`block w-6 h-[2px] transition-all duration-300 ${
                menuOpen ? 'bg-black' : (scrolled ? 'bg-text' : 'bg-white')
              } ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`}
            ></span>
            <span 
              className={`block w-6 h-[2px] transition-all duration-300 ${
                menuOpen ? 'bg-black' : (scrolled ? 'bg-text' : 'bg-white')
              } ${menuOpen ? 'opacity-0' : ''}`}
            ></span>
            <span 
              className={`block w-6 h-[2px] transition-all duration-300 ${
                menuOpen ? 'bg-black' : (scrolled ? 'bg-text' : 'bg-white')
              } ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`}
            ></span>
          </button>
        </div>

        {/* Mobile overlay */}
        <div className={`fixed inset-0 w-full h-screen bg-bg flex items-center justify-center transition-all duration-300 z-[999] ${menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
          <div className="flex flex-col items-center gap-8">
            <a href="#about" onClick={closeMenu} className="font-display text-4xl text-text transition-colors duration-200 hover:text-gold">About</a>
            <a href="#technology" onClick={closeMenu} className="font-display text-4xl text-text transition-colors duration-200 hover:text-gold">Technology</a>
            <a href="#products" onClick={closeMenu} className="font-display text-4xl text-text transition-colors duration-200 hover:text-gold">Products</a>
            <a href="#jobs" onClick={closeMenu} className="font-display text-4xl text-text transition-colors duration-200 hover:text-gold">Jobs</a>
            <a href="#team" onClick={closeMenu} className="font-display text-4xl text-text transition-colors duration-200 hover:text-gold">Team</a>
            <a href="#blogs" onClick={closeMenu} className="font-display text-4xl text-text transition-colors duration-200 hover:text-gold">Blogs</a>
            <a href="#contact" onClick={closeMenu} className="btn btn--filled mt-4 border rounded-full border-[#C8A96E] px-3 py-2">Contact Us</a>
          </div>
        </div>
      </nav>
    </>
  );
}