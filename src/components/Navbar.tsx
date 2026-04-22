import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'About', path: '/home#about' },
    { name: 'Services', path: '/home#services' },
    { name: 'Projects', path: '/home#projects' },
    { name: 'Contact', path: '/home#contact' },
  ];

  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.pageYOffset - offset,
        behavior: 'smooth',
      });
    }
  };

  const handleNavClick = async (path: string) => {
    setIsOpen(false);

    if (path === '/home' && location.pathname === '/home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (path.includes('#')) {
      const id = path.split('#')[1];
      if (location.pathname === '/home') {
        scrollToId(id);
      } else {
        await navigate('/home');
        setTimeout(() => scrollToId(id), 100);
      }
    } else {
      navigate(path);
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500
          bg-leuart-black/95 backdrop-blur-md
          ${scrolled ? 'py-6' : 'py-6'}
        `}
      >
        <div className="container mx-auto px-6 md:px-12 h-16 flex justify-between items-center">
          <button
            onClick={() => handleNavClick('/home')}
            className="hover:opacity-80 transition-opacity"
          >
            <Logo className="h-7 md:h-8 lg:h-9" />
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-12">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.path)}
                className="text-white/60 hover:text-leuart-brand font-sans text-[10px] tracking-[0.5em] uppercase transition-all duration-300 font-bold"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white/80 p-2"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-leuart-black flex flex-col items-center justify-center space-y-8 md:hidden">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.path)}
              className="text-white text-3xl font-serif italic"
            >
              {link.name}
            </button>
          ))}
        </div>
      )}
    </>
  );
};
