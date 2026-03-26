import { useEffect, useRef } from 'react';
import {
  MessageCircle,
  Mail,
  Phone,
  ArrowRight,
  Zap,
  TrendingUp,
  Users,
  Award,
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
      { threshold: 0.05 }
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

  const stats = [
    { icon: Award, value: '20+', label: 'лет опыта' },
    { icon: TrendingUp, value: '12+', label: 'лет в логистике' },
    { icon: Users, value: '50+', label: 'тренингов' },
  ];

  return (
    <footer ref={sectionRef} className="relative overflow-hidden bg-slate-950">

      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-purple-600/15 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-blue-600/15 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full bg-indigo-600/8 blur-3xl" />
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── CTA Banner ── */}
        <div className="reveal opacity-0 pt-16 pb-12">
          <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-purple-600/90 via-blue-600/90 to-indigo-700/90 p-px">
            <div className="rounded-[calc(2rem-1px)] bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 px-8 py-12 md:py-16 text-center relative overflow-hidden">
              {/* Inner glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.12)_0%,_transparent_60%)]" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-sm text-white/90 font-medium mb-6">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Готовы начать
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
                  Начнём работу?
                </h2>
                <p className="text-white/75 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                  Напишите нам в Telegram — проанализируем ситуацию и предложим оптимальную стратегию.
                </p>
                <a
                  href="https://t.me/Abel121525"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white rounded-2xl text-base font-bold text-purple-700 hover:bg-slate-50 hover:scale-105 transition-all duration-300 shadow-2xl shadow-black/20"
                >
                  <MessageCircle className="w-5 h-5" />
                  Обсудить в Telegram
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div className="reveal opacity-0 grid grid-cols-3 gap-4 mb-12">
          {stats.map((s) => (
            <div key={s.label} className="text-center p-5 rounded-3xl bg-white/5 border border-white/8 hover:bg-white/8 transition-colors">
              <s.icon className="w-5 h-5 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-white">{s.value}</div>
              <div className="text-sm text-slate-400 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* ── Links ── */}
        <div className="reveal opacity-0 grid md:grid-cols-3 gap-8 py-10 border-t border-white/8">

          {/* Brand */}
          <div>
            <a href="#" className="inline-flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform">
                <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                DM Consulting
              </span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Консалтинг для транспортных компаний. Простые решения — измеримый результат.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Навигация</h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-purple-400 group-hover:w-3 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Контакты</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://t.me/Abel121525"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors group"
                >
                  <span className="w-8 h-8 rounded-xl bg-white/8 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  @Abel121525
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@dmconsulting.ru"
                  className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors group"
                >
                  <span className="w-8 h-8 rounded-xl bg-white/8 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <Mail className="w-4 h-4" />
                  </span>
                  info@dmconsulting.ru
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-500">
                <span className="w-8 h-8 rounded-xl bg-white/8 flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </span>
                +7 (XXX) XXX-XX-XX
              </li>
            </ul>
          </div>
        </div>

        {/* ── Copyright ── */}
        <div className="py-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} DM Consulting. Все права защищены.
          </p>
          <p className="text-xs text-slate-600">
            Консалтинг · Аудит · KAIZEN
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
