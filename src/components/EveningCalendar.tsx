import Icon from '@/components/ui/icon';

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const DAYS_IN_DECEMBER = 31;
const FIRST_DAY_OFFSET = 1;

export const FREE_DAYS = [4, 5, 6, 11, 12, 13, 20, 27];
export const BUSY_DAYS = [26];

type Props = {
  eventDays: string[];
  activeDate: string;
  onSelect: (id: string) => void;
  onFreeSelect?: (day: number) => void;
};

const EveningCalendar = ({ eventDays, activeDate, onSelect, onFreeSelect }: Props) => {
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
          const isFree = FREE_DAYS.includes(day);
          const isBusy = BUSY_DAYS.includes(day);

          if (isEvent) {
            return (
              <button
                key={day}
                type="button"
                onClick={() => onSelect(id)}
                aria-pressed={isActive}
                aria-label={`${day} декабря — сборный вечер`}
                className={`relative flex aspect-square flex-col items-center justify-center border text-[0.9rem] transition-all duration-300 ${
                  isActive
                    ? 'border-primary bg-primary text-primary-foreground shadow-[0_10px_30px_-10px_color-mix(in_srgb,var(--hero-x-glow)_70%,transparent)]'
                    : 'border-primary/50 bg-primary/10 text-primary hover:border-primary hover:bg-primary/20'
                }`}
              >
                {day}
                <span className={`mt-1 h-1 w-1 rounded-full ${isActive ? 'bg-primary-foreground' : 'bg-primary'}`} />
              </button>
            );
          }

          if (isBusy) {
            return (
              <span
                key={day}
                aria-label={`${day} декабря — дата занята`}
                className="relative flex aspect-square items-center justify-center text-[0.82rem] text-muted-foreground/40"
              >
                <span className="line-through decoration-destructive/70 decoration-[1.5px]">{day}</span>
              </span>
            );
          }

          if (isFree) {
            return (
              <button
                key={day}
                type="button"
                onClick={() => onFreeSelect?.(day)}
                aria-label={`${day} декабря — дата свободна для корпоратива`}
                className="group flex aspect-square items-center justify-center"
              >
                <span className="flex h-[82%] w-[82%] items-center justify-center rounded-full border border-emerald-400/45 text-[0.82rem] text-emerald-200/85 transition-all duration-300 group-hover:border-emerald-300 group-hover:bg-emerald-400/15 group-hover:text-emerald-100">
                  {day}
                </span>
              </button>
            );
          }

          return (
            <span
              key={day}
              className="flex aspect-square items-center justify-center text-[0.82rem] text-muted-foreground/45"
            >
              {day}
            </span>
          );
        })}
      </div>

      <div className="hairline mt-6 space-y-2.5 pt-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 border border-primary bg-primary/30" />
          <span className="text-[0.72rem] text-muted-foreground">Сборные предновогодние вечера</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full border border-emerald-400/60" />
          <span className="text-[0.72rem] text-muted-foreground">Свободно для корпоратива</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 text-center text-[0.6rem] leading-[0.62rem] text-destructive">✕</span>
          <span className="text-[0.72rem] text-muted-foreground">Дата занята</span>
        </div>
      </div>
    </div>
  );
};

export default EveningCalendar;
