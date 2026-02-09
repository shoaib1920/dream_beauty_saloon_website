
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle, Phone, MapPin, Instagram, Facebook, TikTok } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Logo = () => (
  <Link to="/" className="flex flex-col items-center group">
    <div className="relative">
      <span className="text-3xl font-cinzel font-bold text-purple-deep leading-none tracking-tight">
        DREAM<span className="text-gold shimmer-gold">BEAUTY</span>
      </span>
      <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full"></div>
    </div>
    <span className="text-[10px] tracking-[0.4em] text-gray-400 uppercase font-bold mt-1">
      SUNNYSIDE • PRETORIA
    </span>
  </Link>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/gallery' },
    { name: 'Journal', path: '/blog' },
    { name: 'Pricing', path: '/prices' },
    { name: 'About', path: '/about' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Elegant Header */}
      <header className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-header py-2 shadow-lg' : 'bg-transparent py-4'}`}>
        <nav className="container mx-auto px-6 flex items-center justify-between">
          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs font-bold uppercase tracking-widest transition-all hover:text-gold relative group ${
                  location.pathname === link.path ? 'text-purple-deep' : 'text-gray-600'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-[2px] bg-gold transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>
            ))}
            <Link
              to="/booking"
              className="bg-purple-deep hover:bg-black text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all transform hover:-translate-y-1 shadow-xl flex items-center gap-2"
            >
              Book Now <MessageCircle size={14} />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className={`lg:hidden p-2 rounded-full transition-colors ${isScrolled ? 'text-charcoal' : 'text-purple-deep'}`} 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </nav>

        {/* Mobile Sidebar Overlay */}
        <div className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-500 lg:hidden ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMenuOpen(false)}></div>
        
        {/* Mobile Sidebar */}
        <div className={`fixed top-0 right-0 h-full w-[80%] max-w-sm bg-white z-50 shadow-2xl transition-transform duration-500 transform lg:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-8 flex flex-col h-full">
            <div className="flex justify-end mb-8">
              <button onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-gold"><X size={32} /></button>
            </div>
            <div className="space-y-6 flex-grow">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block text-2xl font-cinzel font-bold transition-all ${
                    location.pathname === link.path ? 'text-gold pl-4 border-l-4 border-gold' : 'text-gray-800'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/booking"
                onClick={() => setIsMenuOpen(false)}
                className="block text-2xl font-cinzel font-bold text-purple-deep"
              >
                Book Slot
              </Link>
            </div>
            <div className="mt-auto space-y-4">
              <Link to="/booking" onClick={() => setIsMenuOpen(false)} className="flex items-center justify-center gap-2 w-full bg-purple-deep text-white py-4 rounded-2xl font-bold shadow-lg">
                <MessageCircle size={20} /> Reserve Online
              </Link>
              <div className="flex justify-center gap-6 pt-4">
                <Instagram size={24} className="text-gray-400 hover:text-gold cursor-pointer" />
                <Facebook size={24} className="text-gray-400 hover:text-gold cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Content wrapper with spacing for header */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Refined Luxury Footer */}
      <footer className="bg-[#1A1A1A] text-white pt-24 pb-12 border-t border-gold/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="space-y-8">
              <Logo />
              <p className="text-gray-400 text-sm leading-relaxed font-light italic">
                "Where luxury meets precision. We redefine beauty through artistic styling and personalized care, making every visit a transformative experience."
              </p>
              <div className="flex space-x-6">
                <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold hover:text-white transition-all transform hover:-translate-y-1"><Instagram size={18} /></a>
                <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold hover:text-white transition-all transform hover:-translate-y-1"><Facebook size={18} /></a>
                <a href={`https://tiktok.com/${BUSINESS_INFO.tiktok}`} className="p-3 bg-white/5 rounded-full hover:bg-gold hover:text-white transition-all transform hover:-translate-y-1">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/></svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-gold mb-8">Navigation</h4>
              <ul className="space-y-4 text-gray-400 text-sm font-medium">
                {navLinks.map(link => (
                  <li key={link.path}><Link to={link.path} className="hover:text-gold transition-colors">{link.name}</Link></li>
                ))}
                <li><Link to="/booking" className="hover:text-gold transition-colors">Booking</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-gold mb-8">Concierge</h4>
              <ul className="space-y-6 text-gray-400 text-sm">
                <li className="flex items-start space-x-4 group">
                  <MapPin size={20} className="text-gold shrink-0 mt-1" />
                  <span className="group-hover:text-white transition-colors">{BUSINESS_INFO.location}</span>
                </li>
                <li className="flex items-center space-x-4 group">
                  <Phone size={20} className="text-gold shrink-0" />
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="group-hover:text-white transition-colors">{BUSINESS_INFO.phone}</a>
                </li>
                <li className="flex items-center space-x-4 group">
                  <MessageCircle size={20} className="text-gold shrink-0" />
                  <span className="group-hover:text-white transition-colors">Always Open for Booking</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-gold mb-8">Exclusives</h4>
              <p className="text-xs text-gray-400 mb-6 font-light">Join our inner circle for beauty tips and first access to seasonal transformations.</p>
              <form className="relative">
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-gold transition-all"
                />
                <button className="absolute right-2 top-2 bg-gold hover:bg-[#b5942e] text-white p-2 rounded-lg transition-all">
                  <Menu size={20} />
                </button>
              </form>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 text-center flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em]">&copy; {new Date().getFullYear()} DREAM BEAUTY SALOON. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8 text-[10px] uppercase tracking-widest text-gray-500">
              <a href="#" className="hover:text-gold">Privacy Policy</a>
              <a href="#" className="hover:text-gold">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Premium Floating Buttons */}
      <div className="fixed bottom-8 right-8 z-[60] flex flex-col gap-4">
        <a
          href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all animate-bounce-subtle flex items-center justify-center"
          aria-label="Contact on WhatsApp"
        >
          <MessageCircle size={32} />
        </a>
      </div>
    </div>
  );
};

export default Layout;
