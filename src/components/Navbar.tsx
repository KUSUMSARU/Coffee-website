import React, { useState, useEffect } from 'react';
import { Coffee, ShoppingBag, Menu as MenuIcon, X, PhoneCall, ChevronRight, Sparkles } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOrderNow: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onOrderNow }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Track active section based on scroll position
      const sections = ['home', 'menu', 'about', 'specialty', 'process', 'reviews', 'gallery', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Menu', href: '#menu', id: 'menu' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Specialty Coffee', href: '#specialty', id: 'specialty' },
    { name: 'Process', href: '#process', id: 'process' },
    { name: 'Reviews', href: '#reviews', id: 'reviews' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3 shadow-md border-b border-black/5'
          : 'bg-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-3 group"
            id="nav-logo-link"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
                isScrolled ? 'bg-[#4E342E] text-white' : 'bg-[#D4A373] text-[#2E2E2E]'
              }`}
            >
              <Coffee className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-serif text-2xl font-bold tracking-tight ${
                  isScrolled ? 'text-[#2E2E2E]' : 'text-white'
                }`}
              >
                Brew Haven
              </span>
              <span
                className={`text-[10px] tracking-widest uppercase font-medium ${
                  isScrolled ? 'text-[#6D4C41]' : 'text-[#D4A373]'
                }`}
              >
                Specialty Coffee & Roastery
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  id={`nav-link-${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`px-3 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                    isScrolled
                      ? isActive
                        ? 'bg-[#4E342E] text-white font-semibold'
                        : 'text-[#2E2E2E] hover:text-[#4E342E] hover:bg-black/5'
                      : isActive
                      ? 'bg-white/20 text-white font-semibold backdrop-blur-sm'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Actions: Cart & Order Now */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              id="navbar-cart-btn"
              onClick={onOpenCart}
              className={`relative p-2.5 rounded-full transition-all duration-200 ${
                isScrolled
                  ? 'bg-black/5 text-[#2E2E2E] hover:bg-black/10'
                  : 'bg-white/15 text-white hover:bg-white/25 backdrop-blur-md'
              }`}
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4A373] text-[#2E2E2E] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              id="navbar-order-now-btn"
              onClick={onOrderNow}
              className="bg-[#D4A373] hover:bg-[#c39262] text-[#2E2E2E] font-semibold px-5 py-2.5 rounded-full text-sm shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.02] flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#4E342E]" />
              Order Now
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              id="mobile-cart-btn"
              onClick={onOpenCart}
              className={`relative p-2 rounded-full ${
                isScrolled ? 'text-[#2E2E2E] bg-black/5' : 'text-white bg-white/20 backdrop-blur-md'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4A373] text-[#2E2E2E] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-xl transition-colors ${
                isScrolled ? 'text-[#2E2E2E] bg-black/5' : 'text-white bg-white/20 backdrop-blur-md'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden fixed inset-x-0 top-[65px] bg-[#F8F5F2] border-b border-black/10 shadow-2xl p-6 transition-all duration-300 animate-in slide-in-from-top text-[#2E2E2E] max-h-[calc(100vh-70px)] overflow-y-auto"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                id={`mobile-nav-link-${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#4E342E] text-white'
                    : 'text-[#2E2E2E] hover:bg-black/5'
                }`}
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 opacity-50" />
              </a>
            ))}

            <div className="pt-4 border-t border-black/10 mt-2 flex flex-col gap-3">
              <button
                id="mobile-drawer-order-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOrderNow();
                }}
                className="w-full bg-[#4E342E] text-white py-3 rounded-xl font-semibold shadow-md flex items-center justify-center gap-2"
              >
                <Coffee className="w-5 h-5 text-[#D4A373]" />
                Order Online Now
              </button>

              <a
                href="tel:+97771550123"
                className="w-full bg-[#EBE5DF] text-[#4E342E] py-3 rounded-xl font-medium flex items-center justify-center gap-2 text-sm"
              >
                <PhoneCall className="w-4 h-4" />
                Call Butwal Cafe: +977 71-550123
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
