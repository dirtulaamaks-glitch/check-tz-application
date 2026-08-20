import { useBooking } from '@/hooks/use-booking';

const DATES = [
  { d: '19 декабря', t: 'суббота', accent: false },
  { d: '25 декабря', t: 'пятница', accent: false },
  { d: '18:00—00:00', t: 'сбор гостей', accent: true },
];

const Hero = () => {
  const { openBooking } = useBooking();

  return (
    <section id="hero" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 md:pt-28">
      <div className="stage-light pointer-events-none absolute inset-0" />
      <div className="stage-grid pointer-events-none absolute inset-0" />
      <div className="halo-glow pointer-events-none absolute right-[-70px] top-1/2 h-[640px] w-[640px] -translate-y-1/2 animate-breathe rounded-full" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] flex-1 items-center gap-10 px-6 py-14 md:px-14 lg:grid-cols-[1fr_486px]">
        <div>
          <div className="eyebrow animate-rise [animation-delay:.05s]">Новый год 2027 · Тула, центр</div>

          <h1 className="mt-6 max-w-[13ch] animate-rise font-head text-[2.15rem] font-extralight leading-[1.06] tracking-[-0.035em] [animation-delay:.18s] sm:text-[3.4rem] lg:text-[4.25rem]">
            Предновогодние вечера
            <span className="block font-extralight text-muted-foreground">и&nbsp;корпоративы</span>
          </h1>

          <p className="mt-7 max-w-[44ch] animate-rise text-[0.95rem] leading-[1.55] text-muted-foreground [animation-delay:.3s]">
            Готовый вечер с&nbsp;банкетом, ведущим и&nbsp;шоу-программой —{' '}
            <b className="font-medium text-foreground">от&nbsp;7&nbsp;900&nbsp;₽ за&nbsp;гостя</b>. Или отдельный зал
            только для вашей компании: под&nbsp;ключ или по&nbsp;вашему сценарию.
          </p>

          <div className="mt-9 flex animate-rise flex-col items-stretch gap-3 [animation-delay:.3s] sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <a className="gold-btn text-center" href="#format">
              Выбрать формат
            </a>
            <button type="button" className="ghost-btn justify-center" onClick={() => openBooking()}>
              Оставить заявку
            </button>
          </div>

          <div className="hairline mt-10 grid max-w-[430px] animate-rise grid-cols-3 gap-2 pt-5 [animation-delay:.42s] sm:gap-2.5">
            {DATES.map((item) => (
              <div key={item.d} className="border border-border/80 bg-card/80 px-2.5 pb-3 pt-3 sm:px-3.5">
                <span
                  className={`block font-head text-[0.82rem] font-light leading-tight tracking-[-0.02em] sm:text-[1.3rem] ${
                    item.accent ? 'text-primary' : ''
                  }`}
                >
                  {item.d}
                </span>
                <span className="mt-1.5 block text-[0.55rem] uppercase tracking-[0.14em] text-muted-foreground sm:text-[0.6rem] sm:tracking-[0.18em]">
                  {item.t}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative h-[280px] animate-rise overflow-hidden border border-primary/45 bg-card [animation-delay:.15s] [border-radius:160px_160px_2px_2px] sm:h-[380px] sm:[border-radius:243px_243px_2px_2px] lg:h-[520px]">
          <img
            src="https://cdn.poehali.dev/projects/3ad2f5f6-04c6-4f47-918a-c92474f8c793/files/3e0c4490-2173-405f-9f91-ca3a3e6b6ec1.jpg"
            alt="Праздничная сервировка банкетного зала АМАКС Отель Тула"
            className="h-full w-full object-cover [object-position:52%_60%]"
          />
          <div className="portal-veil pointer-events-none absolute inset-0" />
          <div className="absolute inset-x-5 bottom-5 z-10 flex flex-wrap justify-between gap-2 text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground sm:inset-x-8 sm:bottom-7 sm:text-[0.65rem] sm:tracking-[0.2em]">
            <span>Банкетный зал</span>
            <span className="text-primary">Без пробкового сбора</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-6 pb-7 text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:text-[0.66rem] sm:tracking-[0.18em] md:px-14">
        <span>Корпоратив под&nbsp;ключ — от&nbsp;400&nbsp;000&nbsp;₽</span>
        <a href="tel:+79531805446" className="transition-colors hover:text-primary">
          +7 953 180 54 46
        </a>
      </div>
    </section>
  );
};

export default Hero;