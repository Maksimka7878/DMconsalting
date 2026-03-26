import { useEffect, useRef } from 'react';
import { 
  ClipboardList, 
  Search, 
  AlertTriangle, 
  SlidersHorizontal, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const Audit = () => {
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

  const auditPoints = [
    {
      icon: Search,
      title: 'Оценка бизнес-процессов',
      description: 'Оценка состояния основных доход-приносящих бизнес-процессов компании'
    },
    {
      icon: AlertTriangle,
      title: 'Выявление проблем',
      description: 'Определение лишних, избыточных, недостаточных, неэффективных действий участников'
    },
    {
      icon: SlidersHorizontal,
      title: 'Оценка управляемости',
      description: 'Планирование → Реализация → Оценка → Изменение → Проверка → Стандартизация → Управление'
    }
  ];

  const results = [
    'Простые действия',
    'Быстрое внедрение',
    'Минимум затрат',
    'Максимальный эффект'
  ];

  return (
    <section 
      id="audit"
      ref={sectionRef}
      className="relative py-20 md:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-cyan-100/50 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <div>
            <div className="reveal opacity-0 inline-flex items-center gap-2 px-4 py-2 mb-6 bg-cyan-100 border border-cyan-200 rounded-full">
              <ClipboardList className="w-4 h-4 text-cyan-600" />
              <span className="text-sm text-cyan-700">Экспресс-аудит</span>
            </div>

            <h2 className="reveal opacity-0 stagger-1 text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-slate-900">Как проходит</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">
                экспресс-аудит
              </span>
            </h2>

            <p className="reveal opacity-0 stagger-2 text-lg text-slate-600 leading-relaxed mb-8">
              В итоге вы получаете набор изменений, реализация которых позволит 
              повысить эффективность функционирования основных бизнес-процессов.
            </p>

            {/* Audit Points */}
            <div className="reveal opacity-0 stagger-3 space-y-4">
              {auditPoints.map((point) => (
                <div 
                  key={point.title}
                  className="flex items-start gap-4 p-4 bg-white border border-slate-200 rounded-2xl hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-500/10 transition-all"
                >
                  <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-br from-cyan-100 to-teal-100">
                    <point.icon className="w-5 h-5 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 mb-1">{point.title}</h3>
                    <p className="text-sm text-slate-600">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Results */}
          <div className="reveal opacity-0 stagger-2">
            <div className="p-8 bg-gradient-to-br from-cyan-50 to-teal-50 border border-cyan-200 rounded-3xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                Характеристики набора изменений
              </h3>

              <div className="space-y-4 mb-8">
                {results.map((result) => (
                  <div 
                    key={result}
                    className="flex items-center gap-3"
                  >
                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-teal-500">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-lg text-slate-700">{result}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="p-6 bg-white border border-slate-200 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-slate-600">Стоимость экспресс-аудита</span>
                  <span className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">
                    10 000 ₽
                  </span>
                </div>
                <a
                  href="#pricing"
                  className="flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-r from-cyan-600 to-teal-600 rounded-xl text-base font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 hover:-translate-y-0.5"
                >
                  Подробнее о ценах
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Audit;
