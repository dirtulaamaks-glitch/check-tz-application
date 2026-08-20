import Icon from '@/components/ui/icon';
import { useBooking } from '@/hooks/use-booking';

const MENU = [
  { name: 'Стандарт', price: '5 300 ₽ / чел.' },
  { name: 'Комфорт', price: '5 800 ₽ / чел.' },
  { name: 'Премиум', price: '6 300 ₽ / чел.' },
];

const STEPS = [
  { icon: 'DoorOpen', title: 'Отдельный банкетный зал', text: 'Закрытая площадка только для вашей компании.' },
  { icon: 'ConciergeBell', title: 'Обслуживание гостей', text: 'Официанты, сервировка и работа кухни — на нас.' },
  { icon: 'Users', title: 'Подрядчики — ваши', text: 'Ведущего, артистов и программу выбираете сами.' },
];

const OwnScenario = () => {
  const { openBooking } = useBooking();

  return (
    <section id="scenariy" className="relative overflow-hidden border-t border-border/50 py-16 md:py-28">
      <div className="stage-light pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto grid max-w-[1400px] items-start gap-10 px-6 md:px-14 lg:grid-cols-[1fr_420px]">
        <div>
          <div className="eyebrow">Ваш праздник — ваши правила</div>
          <h2 className="mt-5 max-w-[16ch] font-head text-[1.7rem] font-extralight leading-[1.1] tracking-[-0.03em] sm:text-[2.6rem]">
            Корпоратив по Вашему сценарию
          </h2>
          <p className="mt-6 max-w-[46ch] text-[0.9rem] leading-relaxed text-muted-foreground">
            Предоставим отдельный банкетный зал и организуем обслуживание гостей. Ведущего, артистов, подрядчиков и
            развлекательную программу вы можете выбрать самостоятельно.
          </p>

          <p className="mt-8 font-head text-[1.9rem] font-light leading-none tracking-[-0.03em] text-primary sm:text-[2.6rem]">
            от 370 000 ₽
          </p>
          <p className="mt-2 text-[0.78rem] text-muted-foreground">минимальная гарантированная сумма заказа</p>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.title} className="border border-border bg-card/60 p-5">
                <span className="text-primary">
                  <Icon name={s.icon} size={20} />
                </span>
                <h3 className="mt-4 text-[0.9rem] text-foreground">{s.title}</h3>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>

          <button type="button" className="gold-btn mt-10 w-full sm:w-auto" onClick={() => openBooking('По Вашему сценарию')}>
            Обсудить сценарий
          </button>
        </div>

        <div className="border border-border bg-card/70 p-5 sm:p-7">
          <span className="label-mono">Банкетное меню</span>
          <div className="mt-6 divide-y divide-border/70">
            {MENU.map((m) => (
              <div key={m.name} className="flex items-center justify-between py-4">
                <span className="text-[0.9rem] text-foreground">{m.name}</span>
                <span className="font-head text-[1rem] font-light text-primary">{m.price}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[0.75rem] leading-relaxed text-muted-foreground">
            Напитки можно принести с собой — пробковый сбор не взимается. Итоговая смета зависит от количества гостей и
            выбранного меню.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OwnScenario;