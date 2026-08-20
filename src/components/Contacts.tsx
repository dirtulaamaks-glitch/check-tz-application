import Icon from '@/components/ui/icon';
import BookingForm from '@/components/BookingForm';
import { useBooking } from '@/hooks/use-booking';

const Contacts = () => {
  const { format, setFormat } = useBooking();

  return (
    <section id="kontakty" className="relative overflow-hidden border-t border-border/50 py-16 md:py-28">
      <div className="stage-light pointer-events-none absolute inset-0" />
      <div className="halo-glow pointer-events-none absolute right-[-120px] top-1/4 h-[560px] w-[560px] animate-breathe rounded-full" />

      <div className="relative z-10 mx-auto grid max-w-[1400px] gap-10 px-6 md:px-14 lg:grid-cols-[1fr_520px]">
        <div>
          <div className="eyebrow">Бронирование и организация</div>
          <h2 className="mt-5 max-w-[14ch] font-head text-[1.7rem] font-extralight leading-[1.1] tracking-[-0.03em] sm:text-[2.6rem]">
            Давайте обсудим ваш праздник
          </h2>
          <p className="mt-6 max-w-[44ch] text-[0.9rem] leading-relaxed text-muted-foreground">
            Выберите готовый вечер или расскажите о своём формате мероприятия — поможем подобрать подходящий вариант и
            рассчитаем смету.
          </p>

          <div className="mt-10 space-y-5">
            <a href="tel:+79531805446" className="group flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center border border-border text-primary transition-colors group-hover:border-primary">
                <Icon name="Phone" size={18} />
              </span>
              <span>
                <span className="label-mono block">Телефон</span>
                <span className="font-head text-[1.15rem] font-light transition-colors group-hover:text-primary">
                  +7 953 180 54 46
                </span>
              </span>
            </a>

            <a href="mailto:corp-tula@amaks-hotels.ru" className="group flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center border border-border text-primary transition-colors group-hover:border-primary">
                <Icon name="Mail" size={18} />
              </span>
              <span>
                <span className="label-mono block">Почта</span>
                <span className="font-head text-[1.05rem] font-light transition-colors group-hover:text-primary">
                  corp-tula@amaks-hotels.ru
                </span>
              </span>
            </a>

            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center border border-border text-primary">
                <Icon name="MapPin" size={18} />
              </span>
              <span>
                <span className="label-mono block">Площадка</span>
                <span className="font-head text-[1.05rem] font-light">АМАКС Отель Тула</span>
              </span>
            </div>
          </div>
        </div>

        <div className="border border-border bg-card/70 p-5 sm:p-9">
          <BookingForm format={format} onFormatChange={setFormat} />
        </div>
      </div>
    </section>
  );
};

export default Contacts;
