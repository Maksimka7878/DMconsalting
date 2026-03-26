import { useEffect, useRef } from 'react';
import { 
  CreditCard, 
  CheckCircle2, 
  MessageCircle,
  ArrowRight,
  Star
} from 'lucide-react';

const Pricing = () => {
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

  const pricingItems = [
    {
      icon: Star,
      title: 'Экспресс-аудит',
      price: '10 000',
      unit: '₽',
      description: 'Оценка состояния бизнес-процессов и предоставление плана изменений',
      features: [
        'Оценка доход-приносящих процессов',
        'Выявление неэффективных действий',
        'Оценка управляемости процессов',
        'План изменений'
      ],
      popular: true
    },
    {
      icon: CheckCircle2,
      title: 'Участие в реализации',
      price: 'По согласованию',
      unit: '',
      description: 'Помощь во внедрении изменений и сопровождение процесса',
      features: [
        'Полевое сопровождение',
        'Корректировка плана',
        'Обучение сотрудников',
        'Контроль выполнения'
      ],
      popular: false
    },
    {
      icon: MessageCircle,
      title: 'Дальнейшее взаимодействие',
      price: 'По согласованию',
      unit: '',
      description: 'Долгосрочное сотрудничество и непрерывное улучшение',
      features: [
        'Регулярный аудит',
        'Стратегическое планирование',
        'Развитие команды',
        'Постоянная поддержка'
      ],
      popular: false
    }
  ];

  return (
    <section 
      id="pricing"
      ref={sectionRef}
      className="relative py-20 md:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-100/50 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="reveal opacity-0 inline-flex items-center gap-2 px-4 py-2 mb-6 bg-purple-100 border border-purple-200 rounded-full">
            <CreditCard className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-purple-700">Стоимость услуг</span>
          </div>

          <h2 className="reveal opacity-0 stagger-1 text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-slate-900">Прайс на</span>
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              услуги
            </span>
          </h2>

          <p className="reveal opacity-0 stagger-2 text-lg text-slate-600 max-w-2xl mx-auto">
            Прозрачное ценообразование. Чем больше объем работ, тем выгоднее условия.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pricingItems.map((item, index) => (
            <div
              key={item.title}
              className={`reveal opacity-0 stagger-${index + 1} relative p-6 md:p-8 rounded-[2rem] transition-all duration-300 hover:-translate-y-2 ${
                item.popular 
                  ? 'bg-gradient-to-br from-purple-100 to-blue-100 border-2 border-purple-300 shadow-xl shadow-purple-500/10' 
                  : 'bg-white border border-slate-200 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-500/10'
              }`}
            >
              {/* Popular Badge */}
              {item.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-sm font-medium text-white shadow-lg">
                  Популярное
                </div>
              )}

              {/* Icon */}
              <div className={`w-14 h-14 mb-6 flex items-center justify-center rounded-2xl ${
                item.popular 
                  ? 'bg-gradient-to-br from-purple-500 to-pink-500' 
                  : 'bg-gradient-to-br from-purple-100 to-blue-100'
              }`}>
                <item.icon className={`w-7 h-7 ${item.popular ? 'text-white' : 'text-purple-600'}`} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600 mb-6">{item.description}</p>

              {/* Price */}
              <div className="mb-6">
                <span className={`text-4xl font-bold ${
                  item.popular 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent' 
                    : 'text-slate-900'
                }`}>
                  {item.price}
                </span>
                {item.unit && <span className="text-2xl text-slate-500 ml-1">{item.unit}</span>}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {item.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className={`w-5 h-5 flex-shrink-0 ${item.popular ? 'text-purple-500' : 'text-slate-400'}`} />
                    <span className="text-sm text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="https://t.me/Abel121525"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 w-full py-4 rounded-2xl text-base font-semibold transition-all duration-300 ${
                  item.popular 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Обсудить заказ
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="reveal opacity-0 stagger-3 mt-12 text-center">
          <p className="text-slate-600 mb-4">
            Не уверены, какой пакет выбрать? Свяжитесь с нами для бесплатной консультации
          </p>
          <a
            href="https://t.me/Abel121525"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-base font-semibold text-white hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 hover:-translate-y-1"
          >
            <MessageCircle className="w-5 h-5" />
            Написать в Telegram
          </a>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
