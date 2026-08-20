import Icon from '@/components/ui/icon';

const FORMATS = [
  {
    kicker: '19 и 25 декабря',
    title: 'Предновогодние вечера',
    text: 'Готовая праздничная программа, банкет и развлечения в общем зале.',
    price: 'от 7 900 ₽ / чел.',
    href: '#vechera',
    icon: 'Sparkles',
  },
  {
    kicker: 'Всё организуем за вас',
    title: 'Корпоратив под ключ',
    text: 'Ведущий, музыка, артисты, фотограф и полная координация вечера.',
    price: 'от 400 000 ₽',
    priceNote: 'банкетное меню оплачивается отдельно',
    href: '#pod-kluch',
    icon: 'PartyPopper',
  },
  {
    kicker: 'Ваш праздник — ваши правила',
    title: 'По Вашему сценарию',
    text: 'Зал и банкет от нас, концепция и программа — от вас.',
    price: 'от 370 000 ₽',
    href: '#scenariy',
    icon: 'Wand2',
  },
];

const Formats = () => (
  <section id="format" className="relative overflow-hidden border-t border-border/50 py-16 md:py-28">
    <div className="stage-grid pointer-events-none absolute inset-0" />

    <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-14">
      <div className="eyebrow">Выберите свой праздник</div>
      <h2 className="mt-5 max-w-[20ch] font-head text-[1.7rem] font-extralight leading-[1.1] tracking-[-0.03em] sm:text-[2.6rem]">
        Три формата — один повод собраться вместе
      </h2>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {FORMATS.map((f) => (
          <a
            key={f.title}
            href={f.href}
            className="group relative flex flex-col border border-border bg-card/70 p-5 sm:p-7 transition-colors duration-300 hover:border-primary/70"
          >
            <span className="absolute right-6 top-6 text-primary/60 transition-transform duration-300 group-hover:-translate-y-1">
              <Icon name={f.icon} size={22} />
            </span>
            <span className="label-mono">{f.kicker}</span>
            <h3 className="mt-4 max-w-[12ch] font-head text-[1.5rem] font-light leading-tight tracking-[-0.02em] text-foreground">
              {f.title}
            </h3>
            <p className="mt-4 flex-1 text-[0.85rem] leading-relaxed text-muted-foreground">{f.text}</p>
            <span className="mt-7 font-head text-[1.3rem] font-light text-primary">{f.price}</span>
            {f.priceNote && (
              <span className="mt-3 inline-flex items-start gap-2 border border-primary/35 bg-primary/10 px-3 py-2 text-[0.7rem] leading-snug text-primary">
                <Icon name="Info" size={13} className="mt-[1px] shrink-0" />
                {f.priceNote}
              </span>
            )}
            <span className="mt-4 inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.16em] text-foreground transition-colors group-hover:text-primary">
              Подробнее
              <Icon name="ArrowRight" size={14} />
            </span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default Formats;