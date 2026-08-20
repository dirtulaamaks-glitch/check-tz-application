import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const ITEMS = [
  {
    q: 'Можно ли принести свои напитки?',
    a: 'Да, напитки можно принести с собой — пробковый сбор мы не берём ни на сборных вечерах, ни на корпоративах.',
  },
  {
    q: 'Чем отличаются категории Стандарт, Комфорт и Премиум?',
    a: 'Развлекательная программа одинаковая для всех гостей вечера. Отличаются наполнение банкетного меню и расположение столов в зале.',
  },
  {
    q: 'Какое минимальное количество гостей?',
    a: 'На сборные вечера можно прийти компанией любого размера — хоть вдвоём. Для отдельного зала действует минимальная сумма заказа: 400 000 ₽ под ключ и 370 000 ₽ по вашему сценарию.',
  },
  {
    q: 'Как забронировать и внести оплату?',
    a: 'Оставьте заявку на сайте или позвоните — мы подберём формат, зафиксируем дату и вышлем счёт. Бронь закрепляется предоплатой.',
  },
  {
    q: 'Есть ли размещение в отеле для гостей?',
    a: 'Да, гости мероприятия могут остаться в номерах АМАКС Отель Тула по специальному тарифу. Уточните при бронировании.',
  },
];

const Faq = () => (
  <section className="relative overflow-hidden border-t border-border/50 py-16 md:py-28">
    <div className="stage-grid pointer-events-none absolute inset-0" />
    <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-14">
      <div className="grid gap-10 lg:grid-cols-[380px_1fr]">
        <div>
          <div className="eyebrow">Частые вопросы</div>
          <h2 className="mt-5 max-w-[14ch] font-head text-[1.7rem] font-extralight leading-[1.1] tracking-[-0.03em] sm:text-[2.4rem]">
            Что важно знать заранее
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {ITEMS.map((item, i) => (
            <AccordionItem key={item.q} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="gap-4 text-left font-head text-[0.95rem] font-light sm:text-[1rem] hover:text-primary hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-[0.85rem] leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);

export default Faq;