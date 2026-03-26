import { useEffect, useRef } from 'react';
import { ArrowRight, TrendingUp, Users, Target, Shield } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    );

    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Target,
      title: 'Простые решения',
      description: 'Без сложной теории — только практические инструменты для вашего бизнеса'
    },
    {
      icon: TrendingUp,
      title: 'Быстрый результат',
      description: 'Внедрение изменений в кратчайшие сроки с минимальными затратами'
    },
    {
      icon: Users,
      title: 'Опыт 20+ лет',
      description: 'Управление продажами в разных отраслях экономики'
    },
    {
      icon: Shield,
      title: 'Гарантия качества',
      description: 'Принципы KAIZEN для непрерывного улучшения процессов'
    }
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex items-center pt-20 pb-12 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-64 sm:h-64 bg-purple-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 sm:w-80 sm:h-80 bg-blue-400/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-10 md:mb-16">
          {/* Badge */}
          <div className="reveal opacity-0 inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 mb-5 bg-white/80 border border-purple-200 rounded-full shadow-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse flex-shrink-0" />
            <span className="text-xs sm:text-sm text-slate-600">Бизнес-консалтинг для транспортных компаний</span>
          </div>

          {/* Main Title */}
          <h1 className="reveal opacity-0 stagger-1 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-5 leading-tight">
            <span className="block text-slate-900">Консалтинг</span>
            <span className="block bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Высшего Класса
            </span>
          </h1>

          {/* Subtitle */}
          <p className="reveal opacity-0 stagger-2 text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed px-2">
            Мы не рассказываем о том, как корабли бороздят просторы вселенной.
            Мы находим{' '}
            <span className="text-purple-600 font-semibold">простые решения</span>,
            которые помогают нашим партнерам повысить эффективность бизнеса{' '}
            <span className="text-cyan-600 font-semibold">в кратчайшие сроки</span>.
          </p>

          {/* CTA Buttons */}
          <div className="reveal opacity-0 stagger-3 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10 md:mb-14">
            <a
              href="#process"
              className="group w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 sm:px-8 sm:py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-base font-semibold text-white hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              Узнать больше
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#pricing"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 sm:px-8 sm:py-4 bg-white border border-slate-200 rounded-full text-base font-semibold text-slate-700 hover:bg-slate-50 hover:border-purple-300 transition-all duration-300"
            >
              Стоимость услуг
            </a>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`reveal opacity-0 stagger-${index + 1} group p-5 sm:p-6 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-3xl hover:bg-white hover:border-purple-300 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-2`}
            >
              <div className="w-11 h-11 mb-3 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-blue-100 group-hover:from-purple-200 group-hover:to-blue-200 transition-colors">
                <feature.icon className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-1.5">{feature.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
