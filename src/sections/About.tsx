import { useEffect, useRef } from 'react';
import { Route, Users2 } from 'lucide-react';

const About = () => {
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

  return (
    <section 
      id="about"
      ref={sectionRef}
      className="relative py-20 md:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <div>
            <div className="reveal opacity-0 inline-flex items-center gap-2 px-4 py-2 mb-6 bg-purple-100 border border-purple-200 rounded-full">
              <Users2 className="w-4 h-4 text-purple-600" />
              <span className="text-sm text-purple-700">О компании</span>
            </div>

            <h2 className="reveal opacity-0 stagger-1 text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-slate-900">Кто наши</span>
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                партнеры
              </span>
            </h2>

            <div className="reveal opacity-0 stagger-2 space-y-6">
              <p className="text-lg text-slate-600 leading-relaxed">
                Мы не рассказываем Вам о том, как корабли бороздят просторы вселенной 
                и не заваливаем Вас талмудами красивой теории.
              </p>
              
              <p className="text-lg text-slate-600 leading-relaxed">
                Мы находим <span className="text-purple-600 font-semibold">простые решения</span>, 
                внедрение которых помогают нашим Партнерам повысить эффективность своего бизнеса 
                <span className="text-cyan-600 font-semibold"> в кратчайшие сроки</span> и 
                <span className="text-cyan-600 font-semibold"> с минимальными затратами</span>.
              </p>
            </div>

            {/* Partner Card */}
            <div className="reveal opacity-0 stagger-3 mt-8 p-6 bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-purple-100">
                  <Route className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">Транспортные компании</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Компании, выполняющие перевозки грузов сторонних грузовладельцев 
                    своими или привлеченными транспортными средствами
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Stats */}
          <div className="reveal opacity-0 stagger-2 grid grid-cols-2 gap-4">
            <div className="p-6 bg-white border border-slate-200 rounded-3xl text-center hover:border-purple-300 hover:shadow-lg hover:shadow-purple-500/10 transition-all">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
                20+
              </div>
              <div className="text-sm text-slate-600">лет опыта в продажах</div>
            </div>
            
            <div className="p-6 bg-white border border-slate-200 rounded-3xl text-center hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/10 transition-all">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                12+
              </div>
              <div className="text-sm text-slate-600">лет в грузоперевозках</div>
            </div>
            
            <div className="p-6 bg-white border border-slate-200 rounded-3xl text-center hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-500/10 transition-all">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent mb-2">
                5
              </div>
              <div className="text-sm text-slate-600">лет управления компанией</div>
            </div>
            
            <div className="p-6 bg-white border border-slate-200 rounded-3xl text-center hover:border-teal-300 hover:shadow-lg hover:shadow-teal-500/10 transition-all">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text text-transparent mb-2">
                50+
              </div>
              <div className="text-sm text-slate-600">проведенных тренингов</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
