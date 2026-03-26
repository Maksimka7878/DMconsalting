import { useState, useEffect, useRef } from 'react';
import { Menu, X, MessageCircle, Zap } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };
    if (isMobileMenuOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { label: 'О нас', href: '#about' },
    { label: 'Экспертность', href: '#expertise' },
    { label: 'Процесс', href: '#process' },
    { label: 'Аудит', href: '#audit' },
    { label: 'Цены', href: '#pricing' },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <header ref={menuRef} className="fixed top-0 left-0 right-0 z-50">

      {/* Top bar — before scroll */}
      <div className={`transition-all duration-500 ${isScrolled ? 'opacity-0 -translate-y-2 pointer-events-none absolute inset-x-0 top-0' : 'opacity-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#" className="flex items-center gap-2.5 flex-shrink-0 group">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform">
                <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                DM Consulting
              </span>
            </a>

            <nav className="hidden md:flex items-center bg-white/60 backdrop-blur-md border border-white/80 rounded-full px-2 py-1.5 shadow-sm">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-4 py-1.5 text-sm text-slate-600 hover:text-slate-900 hover:bg-white rounded-full transition-all duration-200 font-medium"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden md:flex">
              <a
                href="https://t.me/Abel121525"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-sm font-semibold text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4" />
                Написать
              </a>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 -mr-1 rounded-2xl hover:bg-white/60 transition-colors"
              aria-label="Меню"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6 text-slate-700" /> : <Menu className="w-6 h-6 text-slate-700" />}
            </button>
          </div>
        </div>
      </div>

      {/* Floating pill — after scroll */}
      <div className={`transition-all duration-500 ${isScrolled ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'} pt-3 px-4`}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between bg-white/92 backdrop-blur-xl border border-slate-200/80 rounded-3xl px-4 py-2.5 shadow-xl shadow-slate-900/8">
            <a href="#" className="flex items-center gap-2 flex-shrink-0 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-md shadow-purple-500/30 group-hover:scale-105 transition-transform">
                <Zap className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-base font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent hidden sm:block">
                DM Consulting
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-0.5">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-3 py-1.5 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-2xl transition-all duration-200 font-medium"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="https://t.me/Abel121525"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl text-sm font-semibold text-white shadow-md shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Telegram
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
              aria-label="Меню"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 text-slate-700" /> : <Menu className="w-5 h-5 text-slate-700" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        } bg-white/97 backdrop-blur-xl border-t border-slate-100 shadow-xl`}
      >
        <nav className="flex flex-col p-4 gap-1">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
              className="px-4 py-3 text-base text-slate-700 hover:text-purple-700 hover:bg-purple-50 rounded-2xl transition-colors font-medium"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://t.me/Abel121525"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 px-4 py-3.5 mt-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl text-base font-semibold text-white shadow-lg shadow-purple-500/25"
          >
            <MessageCircle className="w-5 h-5" />
            Написать в Telegram
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
