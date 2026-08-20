import Icon from '@/components/ui/icon';

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const DAYS_IN_DECEMBER = 31;
const FIRST_DAY_OFFSET = 1;

type Props = {
  eventDays: string[];
  activeDate: string;
  onSelect: (id: string) => void;
};

const EveningCalendar = ({ eventDays, activeDate, onSelect }: Props) => {
  const days = Array.from({ length: DAYS_IN_DECEMBER }, (_, i) => i + 1);
  const leadingBlanks = Array.from({ length: FIRST_DAY_OFFSET }, (_, i) => i);

  return (
    <div className="border border-border bg-card/70 p-4 sm:p-7">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-primary">
            <Icon name="CalendarDays" size={18} />
          </span>
          <span className="font-head text-[1.15rem] font-light tracking-[-0.02em]">Декабрь 2026</span>
        </div>
        <span className="label-mono">18:00—00:00</span>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-1.5 text-center">
        {WEEKDAYS.map((w) => (
          <span key={w} className="pb-2 text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
            {w}
          </span>
        ))}

        {leadingBlanks.map((i) => (
          <span key={`blank-${i}`} className="aspect-square" />
        ))}

        {days.map((day) => {
          const id = String(day);
          const isEvent = eventDays.includes(id);
          const isActive = isEvent && activeDate === id;

          if (!isEvent) {
            return (
              <span
                key={day}
                className="flex aspect-square items-center justify-center text-[0.82rem] text-muted-foreground/45"
              >
                {day}
              </span>
            );
          }

          return (
            <button
              key={day}
              type="button"
              onClick={() => onSelect(id)}
              aria-pressed={isActive}
              aria-label={`${day} декабря`}
              className={`relative flex aspect-square flex-col items-center justify-center border text-[0.9rem] transition-all duration-300 ${
                isActive
                  ? 'border-primary bg-primary text-primary-foreground shadow-[0_10px_30px_-10px_color-mix(in_srgb,var(--hero-x-glow)_70%,transparent)]'
                  : 'border-primary/50 bg-primary/10 text-primary hover:border-primary hover:bg-primary/20'
              }`}
            >
              {day}
              <span
                className={`mt-1 h-1 w-1 rounded-full ${isActive ? 'bg-primary-foreground' : 'bg-primary'}`}
              />
            </button>
          );
        })}
      </div>

      <div className="hairline mt-6 flex items-center gap-2.5 pt-4">
        <span className="h-2 w-2 border border-primary bg-primary/30" />
        <span className="text-[0.72rem] text-muted-foreground">Даты сборных предновогодних вечеров</span>
      </div>
    </div>
  );
};

export default EveningCalendar;