import { useEffect, useRef } from 'react';
import { Sparkles, Target, Zap, Users, Lightbulb } from 'lucide-react';

const Kaizen = () => {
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

  const principles = [
    {
      icon: Target,
      title: 'Оптимизация',
      description: 'Устранение потерь и повышение качества бизнес-процессов'
    },
    {
      icon: Users,
      title: 'Вовлечение',
      description: 'Каждый сотрудник участвует в процессе изменений'
    },
    {
      icon: Zap,
      title: 'Без капиталовложений',
      description: 'Улучшения без крупных инвестиций'
    },
    {
      icon: Lightbulb,
      title: 'Непрерывность',
      description: 'Постоянное, поэтапное улучшение всех процессов'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 md:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-blue-100/50 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <div>
            <div className="reveal opacity-0 inline-flex items-center gap-2 px-4 py-2 mb-6 bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200 rounded-full">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-sm text-purple-700">Философия работы</span>
            </div>

            <h2 className="reveal opacity-0 stagger-1 text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-slate-900">Принципы</span>
              <br />
              <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
                KAIZEN
              </span>
            </h2>

            <div className="reveal opacity-0 stagger-2 space-y-6">
              <p className="text-lg text-slate-600 leading-relaxed">
                В своей работе мы используем принципы <span className="text-purple-600 font-semibold">KAIZEN</span> — 
                японской философии управления бизнесом, нацеленной на 
                <span className="text-cyan-600 font-semibold"> непрерывное, постепенное улучшение</span> всех бизнес-процессов, 
                от которых зависит текущий и будущий результат деятельности Компании.
              </p>
              
              <p className="text-lg text-slate-600 leading-relaxed">
                Главная цель KAIZEN — это <span className="text-purple-600 font-semibold">оптимизация</span>, 
                <span className="text-purple-600 font-semibold"> устранение потерь</span> и 
                <span className="text-purple-600 font-semibold"> повышение качества</span> итогового продукта 
                деятельности Компании, с вовлечением каждого сотрудника в процесс изменений, 
                <span className="text-cyan-600 font-semibold"> без крупных капиталовложений</span>.
              </p>
            </div>

            {/* Main Goal Card */}
            <div className="reveal opacity-0 stagger-3 mt-8 p-6 bg-gradient-to-br from-purple-100 to-blue-100 border border-purple-200 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-purple-200">
                  <Target className="w-6 h-6 text-purple-700" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">Наша главная цель</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Оказать нашим Партнерам помощь в объективной оценке состояния основных бизнес-процессов, 
                    направленных на получение основного дохода предприятия, показать области изменений 
                    и предложить решения, которые позволят быстро улучшить модель работы.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Principles */}
          <div className="grid sm:grid-cols-2 gap-4">
            {principles.map((principle, index) => (
              <div
                key={principle.title}
                className={`reveal opacity-0 stagger-${index + 1} group p-6 bg-white border border-slate-200 rounded-2xl hover:bg-white hover:border-purple-300 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 group-hover:from-purple-200 group-hover:to-pink-200 transition-colors">
                  <principle.icon className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{principle.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Kaizen;
