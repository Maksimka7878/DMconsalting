import { useEffect, useRef } from 'react';
import { 
  Briefcase, 
  Truck, 
  TrendingUp, 
  RefreshCw, 
  MapPin, 
  ClipboardCheck, 
  GraduationCap,
  Award
} from 'lucide-react';

const Expertise = () => {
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

  const expertiseItems = [
    {
      icon: Briefcase,
      years: '20+ лет',
      title: 'Управление продажами',
      description: 'Опыт в компаниях из разных отраслей экономики: FMCG, услуги, франшиза, высокотехнологичное оборудование'
    },
    {
      icon: Truck,
      years: '12+ лет',
      title: 'Рынок грузоперевозок',
      description: 'Глубокое понимание специфики работы на рынке транспортных услуг'
    },
    {
      icon: TrendingUp,
      years: '5 лет',
      title: 'Вывод в лидеры рынка',
      description: 'Опыт управления и вывода в лидеры рынка СФО экспедиторской компании'
    },
    {
      icon: RefreshCw,
      years: '3 года',
      title: 'Трансформация бизнеса',
      description: 'Управление бизнес-процессами при переходе с экспедиции на работу с собственным подвижным составом'
    },
    {
      icon: MapPin,
      years: '2+ года',
      title: 'Управление филиалами',
      description: 'Опыт открытия и управления филиалами и обособленными подразделениями транспортно-экспедиционной компании'
    },
    {
      icon: ClipboardCheck,
      years: '',
      title: 'Стандартизация процессов',
      description: 'Опыт стандартизации и оптимизации бизнес-процессов торговых подразделений'
    },
    {
      icon: GraduationCap,
      years: '50+',
      title: 'Корпоративные тренинги',
      description: 'Оценка персонала, разработка и проведение тренингов для отделов продаж и логистики'
    }
  ];

  return (
    <section 
      id="expertise"
      ref={sectionRef}
      className="relative py-20 md:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-100/50 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="reveal opacity-0 inline-flex items-center gap-2 px-4 py-2 mb-6 bg-purple-100 border border-purple-200 rounded-full">
            <Award className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-purple-700">Наша экспертность</span>
          </div>

          <h2 className="reveal opacity-0 stagger-1 text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-slate-900">Наша экспертность</span>
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              подтверждена опытом
            </span>
          </h2>
        </div>

        {/* Expertise Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {expertiseItems.map((item, index) => (
            <div
              key={item.title}
              className={`reveal opacity-0 stagger-${(index % 3) + 1} group p-6 bg-white border border-slate-200 rounded-3xl hover:bg-white hover:border-purple-300 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-br from-purple-100 to-blue-100 group-hover:from-purple-200 group-hover:to-blue-200 transition-colors">
                  <item.icon className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  {item.years && (
                    <span className="inline-block px-2 py-1 mb-2 text-xs font-medium bg-purple-100 text-purple-700 rounded">
                      {item.years}
                    </span>
                  )}
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
