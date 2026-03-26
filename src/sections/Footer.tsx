import { useEffect, useRef } from 'react';
import { 
  MessageCircle, 
  Mail, 
  Phone, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';

const Footer = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { label: 'О нас', href: '#about' },
    { label: 'Экспертность', href: '#expertise' },
    { label: 'Процесс', href: '#process' },
    { label: 'Аудит', href: '#audit' },
    { label: 'Цены', href: '#pricing' },
  ];

  return (
    <footer 
      ref={sectionRef}
      className="relative pt-20 pb-8 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-purple-100/50 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* CTA Section */}
        <div className="reveal opacity-0 text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-slate-900">Начнем</span>
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"> работу?</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            Напишите нам в Telegram. Мы проанализируем ваш запрос и предложим оптимальную стратегию.
          </p>
          <a
            href="https://t.me/Abel121525"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-base font-semibold text-white hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 hover:-translate-y-1"
          >
            <MessageCircle className="w-5 h-5" />
            Обсудить в Telegram
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        {/* Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-t border-slate-200">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="inline-block mb-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                DM Consulting
              </span>
            </a>
            <p className="text-slate-600 mb-6 max-w-md">
              Консалтинг для транспортных компаний. Простые решения для повышения эффективности бизнеса.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://t.me/Abel121525"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 hover:bg-purple-200 hover:text-purple-700 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-slate-900 font-semibold mb-4">Навигация</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-purple-500 group-hover:w-4 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-slate-900 font-semibold mb-4">Контакты</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="https://t.me/Abel121525"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Telegram
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li className="flex items-center gap-2 text-slate-600">
                <Mail className="w-4 h-4" />
                info@dmconsulting.ru
              </li>
              <li className="flex items-center gap-2 text-slate-600">
                <Phone className="w-4 h-4" />
                +7 (XXX) XXX-XX-XX
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate-200 text-center">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} DM Consulting. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
