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

  const navItems = ['About', 'Technology', 'Products', 'Jobs', 'Team', 'Blogs'];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] h-20 flex items-center transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white border-b-border'
            : 'bg-transparent border-transparent'
        }`}
        id="nav"
      >
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 box-border flex items-center justify-between">

          {/* LOGO */}
          <a href="#" className="flex-shrink-0 flex flex-col leading-none relative">
            <img
              src={DrexonWhite}
              className={`h-14 sm:h-20 transition-opacity duration-300 ${scrolled ? 'opacity-0' : 'opacity-100'}`}
            />
            <img
              src={DrexonBlack}
              className={`h-10 sm:h-15 absolute top-3 sm:top-4 transition-opacity duration-300 ${
                scrolled ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </a>

          {/* NAV LINKS */}
          <div className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`text-[14px] font-medium transition-colors duration-200 ${
                  scrolled
                    ? 'text-text hover:text-gold'
                    : 'text-white hover:text-[#c8a96e]'
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          {/* CONTACT BUTTON */}
          <a
            href="#contact"
            className={`hidden md:inline-flex border rounded-full px-5 py-2 text-[13px] transition-all duration-200 ${
              scrolled
                ? 'border-[#C8A96E] text-text hover:bg-[#C8A96E] hover:text-white'
                : 'border-white text-white hover:border-[#c8a96e] hover:text-[#c8a96e]'
            }`}
          >
            Contact Us
          </a>

          {/* HAMBURGER BUTTON (mobile) */}
          <button
            className="md:hidden flex-shrink-0 flex flex-col justify-center items-center gap-[5px] w-10 h-10 bg-transparent border-none cursor-pointer z-[1100] relative"
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span className={`block w-6 h-[2px] transition-all duration-300 origin-center ${
              menuOpen ? 'bg-black translate-y-[7px] rotate-45' : (scrolled ? 'bg-text' : 'bg-white')
            }`} />
            <span className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen ? 'opacity-0' : (scrolled ? 'bg-text' : 'bg-white')
            }`} />
            <span className={`block w-6 h-[2px] transition-all duration-300 origin-center ${
              menuOpen ? 'bg-black -translate-y-[7px] -rotate-45' : (scrolled ? 'bg-text' : 'bg-white')
            }`} />
          </button>

        </div>
      </nav>

      {/* MOBILE OVERLAY */}
      <div
        className={`fixed inset-0 w-full h-full bg-bg flex flex-col items-center justify-center transition-all duration-300 z-[1050] md:hidden ${
          menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        {/* Close X button */}
        <button
          className="absolute top-6 right-4 w-10 h-10 flex items-center justify-center bg-transparent border-none cursor-pointer"
          onClick={closeMenu}
          aria-label="Close menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="4" x2="20" y2="20" />
            <line x1="20" y1="4" x2="4" y2="20" />
          </svg>
        </button>

        <div className="flex flex-col items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
              className="font-display text-3xl sm:text-4xl text-text transition-colors duration-200 hover:text-gold"
            >
              {item}
            </a>
          ))}
          <a href="#contact" onClick={closeMenu} className="mt-4 border rounded-full border-[#C8A96E] px-3 py-2">
            Contact Us
          </a>
        </div>
      </div>
    </>
  );
}