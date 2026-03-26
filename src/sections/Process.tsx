import { useEffect, useRef } from 'react';
import { 
  Handshake, 
  Search, 
  FileText, 
  Settings, 
  BarChart3, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const Process = () => {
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

  const steps = [
    {
      icon: Handshake,
      number: '01',
      title: 'Согласование взаимодействия',
      description: 'Определяем цели, обсуждаем задачи и формат сотрудничества'
    },
    {
      icon: Search,
      number: '02',
      title: 'Проведение экспресс-аудита',
      description: 'Оцениваем текущее состояние бизнес-процессов компании'
    },
    {
      icon: FileText,
      number: '03',
      title: 'Предоставление плана изменений',
      description: 'Разрабатываем конкретный план действий для улучшения'
    },
    {
      icon: Settings,
      number: '04',
      title: 'Участие в реализации',
      description: 'При согласовании помогаем внедрить изменения'
    },
    {
      icon: BarChart3,
      number: '05',
      title: 'Оценка внедренных изменений',
      description: 'Анализируем результаты и эффективность внедрения'
    },
    {
      icon: CheckCircle2,
      number: '06',
      title: 'Решение о дальнейшем взаимодействии',
      description: 'Определяем следующие шаги сотрудничества'
    }
  ];

  return (
    <section 
      id="process"
      ref={sectionRef}
      className="relative py-20 md:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-blue-200/50 via-transparent to-transparent rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="reveal opacity-0 inline-flex items-center gap-2 px-4 py-2 mb-6 bg-blue-100 border border-blue-200 rounded-full">
            <Settings className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-blue-700">Как мы работаем</span>
          </div>

          <h2 className="reveal opacity-0 stagger-1 text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-slate-900">Схема нашей</span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              работы
            </span>
          </h2>

          <p className="reveal opacity-0 stagger-2 text-lg text-slate-600 max-w-2xl mx-auto">
            Прозрачный и понятный процесс сотрудничества от первой встречи до получения результатов
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`reveal opacity-0 stagger-${(index % 3) + 1} group relative p-6 bg-white border border-slate-200 rounded-2xl hover:bg-white hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1`}
            >
              {/* Step Number */}
              <div className="absolute -top-3 -right-3 w-10 h-10 flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full text-sm font-bold text-white shadow-lg">
                {step.number}
              </div>

              <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 group-hover:from-blue-200 group-hover:to-cyan-200 transition-colors">
                <step.icon className="w-6 h-6 text-blue-600" />
              </div>

              <h3 className="text-lg font-semibold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>

              {/* Connector arrow (hidden on last item and mobile) */}
              {index < steps.length - 1 && index % 3 !== 2 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                  <ArrowRight className="w-6 h-6 text-slate-300" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
