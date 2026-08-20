import { useState } from 'react';
import Icon from '@/components/ui/icon';
import { BOOKING_FORMATS } from '@/hooks/use-booking';

type Errors = { name?: string; phone?: string };

type Props = {
  format: string;
  onFormatChange: (value: string) => void;
  compact?: boolean;
};

const BookingForm = ({ format, onFormatChange, compact }: Props) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('');
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = 'Укажите имя';
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) next.phone = 'Укажите корректный телефон';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center border border-primary/50 bg-card/70 px-6 py-12 text-center">
        <span className="text-primary">
          <Icon name="CheckCheck" size={32} />
        </span>
        <h3 className="mt-5 font-head text-[1.35rem] font-light">Заявка отправлена</h3>
        <p className="mt-3 max-w-[38ch] text-[0.85rem] leading-relaxed text-muted-foreground">
          Спасибо, {name.trim()}! Менеджер свяжется с вами в ближайшее время и подберёт формат праздника.
        </p>
        <button
          type="button"
          className="ghost-btn mt-6"
          onClick={() => {
            setSent(false);
            setName('');
            setPhone('');
            setGuests('');
            setComment('');
          }}
        >
          Отправить ещё одну
        </button>
      </div>
    );
  }

  const field =
    'w-full border border-border bg-background/60 px-4 py-3 text-[16px] sm:text-[0.88rem] text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-primary';

  return (
    <form onSubmit={submit} noValidate className="space-y-4 text-left">
      <div>
        <label className="label-mono mb-2 block" htmlFor="bf-format">
          Формат мероприятия
        </label>
        <div className="flex flex-wrap gap-2" id="bf-format">
          {BOOKING_FORMATS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => onFormatChange(f)}
              className={`rounded-full border px-4 py-2 text-[0.72rem] uppercase tracking-[0.1em] transition-colors ${
                format.startsWith(f)
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border text-muted-foreground hover:border-primary/60'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className={compact ? 'space-y-4' : 'grid gap-4 sm:grid-cols-2'}>
        <div>
          <label className="label-mono mb-2 block" htmlFor="bf-name">
            Имя
          </label>
          <input
            id="bf-name"
            className={field}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Как к вам обращаться"
          />
          {errors.name && <p className="mt-1.5 text-[0.72rem] text-destructive">{errors.name}</p>}
        </div>
        <div>
          <label className="label-mono mb-2 block" htmlFor="bf-phone">
            Телефон
          </label>
          <input
            id="bf-phone"
            className={field}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+7 900 000 00 00"
            inputMode="tel"
          />
          {errors.phone && <p className="mt-1.5 text-[0.72rem] text-destructive">{errors.phone}</p>}
        </div>
      </div>

      <div>
        <label className="label-mono mb-2 block" htmlFor="bf-guests">
          Количество гостей
        </label>
        <input
          id="bf-guests"
          className={field}
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          placeholder="Например, 40"
          inputMode="numeric"
        />
      </div>

      <div>
        <label className="label-mono mb-2 block" htmlFor="bf-comment">
          Комментарий
        </label>
        <textarea
          id="bf-comment"
          className={`${field} min-h-[92px] resize-none`}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Дата, пожелания по программе или меню"
        />
      </div>

      <button type="submit" className="gold-btn w-full">
        Отправить заявку
      </button>
      <p className="text-[0.68rem] leading-relaxed text-muted-foreground">
        Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
      </p>
    </form>
  );
};

export default BookingForm;