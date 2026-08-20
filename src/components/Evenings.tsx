import { useState } from 'react';
import Icon from '@/components/ui/icon';
import EveningCalendar from '@/components/EveningCalendar';
import MenuDetails from '@/components/MenuDetails';
import { BANQUET_MENUS } from '@/data/banquetMenu';
import { useBooking } from '@/hooks/use-booking';

const DATES = [
  {
    id: '19',
    label: '19 декабря',
    day: 'суббота',
    note: 'Классический предновогодний вечер с живой музыкой и шоу-программой.',
  },
  {
    id: '25',
    label: '25 декабря',
    day: 'пятница',
    note: 'Финальный сборный вечер сезона — самый насыщенный по программе.',
  },
];

const INCLUDED = [
  { icon: 'GlassWater', label: 'Welcome-фуршет' },
  { icon: 'Music', label: 'Живая музыка' },
  { icon: 'Mic', label: 'Ведущий и DJ' },
  { icon: 'UtensilsCrossed', label: 'Праздничный банкет' },
  { icon: 'Star', label: 'Шоу-программа' },
  { icon: 'Gift', label: 'Розыгрыши подарков' },
];

const TIERS = [
  { name: 'Стандарт', price: '7 900 ₽', popular: false, note: 'Банкетное меню, общая рассадка' },
  { name: 'Комфорт', price: '8 900 ₽', popular: true, note: 'Расширенное меню, удобные столы' },
  { name: 'Премиум', price: '9 900 ₽', popular: false, note: 'Максимальное меню, лучшие места в зале' },
];

const Evenings = () => {
  const [activeDate, setActiveDate] = useState(DATES[0].id);
  const [activeTier, setActiveTier] = useState('Комфорт');
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBooking } = useBooking();

  const date = DATES.find((d) => d.id === activeDate) ?? DATES[0];
  const tierMenu = BANQUET_MENUS.find((m) => m.id === activeTier) ?? BANQUET_MENUS[0];

  return (
    <section id="vechera" className="relative overflow-hidden border-t border-border/50 py-16 md:py-28">
      <div className="stage-light pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-14">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_460px]">
          <div>
            <div className="eyebrow">19 и 25 декабря 2026 · 18:00—00:00</div>
            <h2 className="mt-5 max-w-[16ch] font-head text-[1.7rem] font-extralight leading-[1.1] tracking-[-0.03em] sm:text-[2.6rem]">
              Предновогодние сборные вечера
            </h2>
            <p className="mt-6 max-w-[46ch] text-[0.9rem] leading-relaxed text-muted-foreground">
              Готовый праздничный вечер: банкетное меню, живая музыка, ведущий, DJ, шоу-программа, интерактивы и
              подарки. Приходите компанией любого размера — всё уже продумано.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5 sm:gap-3">
              {DATES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setActiveDate(d.id)}
                  className={`rounded-full border px-5 py-2.5 text-[0.72rem] uppercase tracking-[0.1em] transition-all duration-300 sm:px-6 sm:text-[0.78rem] sm:tracking-[0.12em] ${
                    activeDate === d.id
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border text-muted-foreground hover:border-primary/60 hover:text-foreground'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <p key={date.id} className="mt-5 animate-rise text-[0.82rem] text-muted-foreground">
              <span className="text-foreground">{date.label}</span>, {date.day} — {date.note}
            </p>
          </div>

          <div className="space-y-5">
          <EveningCalendar
            eventDays={DATES.map((d) => d.id)}
            activeDate={activeDate}
            onSelect={setActiveDate}
            onFreeSelect={(day) => openBooking(`Корпоратив ${day} декабря`)}
          />

          <div className="relative h-[200px] overflow-hidden rounded-[2px] border border-primary/30 bg-card sm:h-[240px] lg:h-[280px]">
            <img
              src="https://cdn.poehali.dev/projects/3ad2f5f6-04c6-4f47-918a-c92474f8c793/files/b3e0e8a0-6d8e-4837-9551-199fbba01203.jpg"
              alt="Предновогодний вечер в АМАКС Отель Тула"
              className="h-full w-full object-cover"
            />
            <div className="portal-veil pointer-events-none absolute inset-0" />
            <div className="absolute inset-x-4 bottom-4 border border-border/70 bg-background/80 p-4 backdrop-blur-sm sm:inset-x-6 sm:bottom-6 sm:p-5">
              <span className="label-mono">Праздничная программа</span>
              <p className="mt-2 font-head text-[1rem] font-light leading-snug sm:text-[1.15rem]">
                Музыка · банкет · шоу · подарки
              </p>
            </div>
          </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INCLUDED.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-4 border border-border bg-card/60 px-5 py-5 transition-colors hover:border-primary/60"
            >
              <span className="text-primary">
                <Icon name={item.icon} size={20} />
              </span>
              <span className="text-[0.88rem] text-foreground">{item.label}</span>
            </div>
          ))}
        </div>

        <h3 className="mt-16 font-head text-[1.5rem] font-light tracking-[-0.02em]">Выберите категорию</h3>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {TIERS.map((tier) => {
            const active = activeTier === tier.name;
            return (
              <button
                key={tier.name}
                type="button"
                onClick={() => {
                  setActiveTier(tier.name);
                  setMenuOpen(true);
                }}
                className={`group relative flex flex-col items-start border p-5 sm:p-7 text-left transition-all duration-300 ${
                  active ? 'border-primary bg-card' : 'border-border bg-card/60 hover:border-primary/50'
                }`}
              >
                {tier.popular && (
                  <span className="absolute right-5 top-6 text-[0.6rem] uppercase tracking-[0.18em] text-primary">
                    Популярный
                  </span>
                )}
                <span className="text-[0.85rem] uppercase tracking-[0.14em] text-muted-foreground">{tier.name}</span>
                <span className="mt-4 font-head text-[1.9rem] sm:text-[2.1rem] font-light leading-none tracking-[-0.03em]">
                  {tier.price}
                </span>
                <span className="mt-2 text-[0.75rem] text-muted-foreground">на человека</span>
                <span className="mt-5 text-[0.8rem] leading-relaxed text-muted-foreground">{tier.note}</span>
                <span
                  className={`mt-5 inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.14em] transition-colors ${
                    active ? 'text-primary' : 'text-muted-foreground group-hover:text-primary'
                  }`}
                >
                  Смотреть меню
                  <Icon name="ArrowDown" size={13} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 border border-border bg-card/60">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-primary/5 sm:px-7"
          >
            <span>
              <span className="label-mono block">Банкетное меню</span>
              <span className="mt-1.5 block font-head text-[1.05rem] font-light text-foreground">
                Что входит в категорию «{activeTier}»
              </span>
            </span>
            <span className={`text-primary transition-transform duration-300 ${menuOpen ? 'rotate-180' : ''}`}>
              <Icon name="ChevronDown" size={20} />
            </span>
          </button>

          {menuOpen && (
            <div key={activeTier} className="animate-rise border-t border-border/70 px-5 py-7 sm:px-7">
              <MenuDetails groups={tierMenu.groups} columns />
            </div>
          )}
        </div>

        <div className="mt-6 border border-border bg-card/50 p-6">
          <p className="text-[0.82rem] leading-relaxed text-muted-foreground">
            Во всех категориях — единая развлекательная программа. Отличаются наполнение банкетного меню и расположение
            столов в зале. Напитки можно принести с собой без пробкового сбора.
          </p>
        </div>

        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
          <button
            type="button"
            className="gold-btn w-full sm:w-auto"
            onClick={() => openBooking(`Предновогодний вечер ${activeDate} декабря · ${activeTier}`)}
          >
            Забронировать места
          </button>
          <a className="ghost-btn justify-center" href="tel:+79531805446">
            +7 953 180 54 46
          </a>
        </div>
      </div>
    </section>
  );
};

export default Evenings;