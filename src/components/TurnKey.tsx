import Icon from '@/components/ui/icon';
import { useBooking } from '@/hooks/use-booking';

const INCLUDES = [
  'Ведущий и DJ',
  'Кавер-группа',
  'Фотограф',
  'Welcome-зона',
  'Свет и звук',
  'Координация вечера',
  'Оформление зала',
  'Шоу-номера',
];

const TurnKey = () => {
  const { openBooking } = useBooking();

  return (
    <section id="pod-kluch" className="relative overflow-hidden border-t border-border/50 py-16 md:py-28">
      <div className="stage-grid pointer-events-none absolute inset-0" />
      <div className="halo-glow pointer-events-none absolute left-[-160px] top-1/3 h-[520px] w-[520px] animate-breathe rounded-full" />

      <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-10 px-6 md:px-14 lg:grid-cols-[440px_1fr]">
        <div className="relative order-2 h-[260px] overflow-hidden border border-primary/30 bg-card sm:h-[360px] lg:order-1 lg:h-[520px]">
          <img
            src="https://cdn.poehali.dev/projects/3ad2f5f6-04c6-4f47-918a-c92474f8c793/files/efccd684-9647-4638-ab45-2a973988fa50.jpg"
            alt="Корпоратив под ключ в АМАКС Отель Тула"
            className="h-full w-full object-cover"
          />
          <div className="portal-veil pointer-events-none absolute inset-0" />
        </div>

        <div className="order-1 lg:order-2">
          <div className="eyebrow">Всё уже организовано</div>
          <h2 className="mt-5 max-w-[14ch] font-head text-[1.7rem] font-extralight leading-[1.1] tracking-[-0.03em] sm:text-[2.6rem]">
            Корпоратив <span className="block text-muted-foreground">под ключ</span>
          </h2>
          <p className="mt-6 max-w-[46ch] text-[0.9rem] leading-relaxed text-muted-foreground">
            Берём на себя всю организацию и собираем готовый праздник для вашей команды — от сценария до последнего
            аккорда. Вам остаётся только приехать и отдыхать.
          </p>

          <p className="mt-8 font-head text-[1.9rem] font-light leading-none tracking-[-0.03em] text-primary sm:text-[2.6rem]">
            от 400 000 ₽
          </p>
          <p className="mt-2 text-[0.78rem] text-muted-foreground">банкетное меню оплачивается дополнительно</p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {INCLUDES.map((item) => (
              <li key={item} className="flex items-center gap-3 text-[0.85rem] text-muted-foreground">
                <span className="text-primary">
                  <Icon name="Check" size={15} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <button type="button" className="gold-btn mt-10 w-full sm:w-auto" onClick={() => openBooking('Корпоратив под ключ')}>
            Оставить заявку
          </button>
        </div>
      </div>
    </section>
  );
};

export default TurnKey;