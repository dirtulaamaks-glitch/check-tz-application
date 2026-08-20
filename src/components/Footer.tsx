const Footer = () => (
  <footer className="border-t border-border/60 py-10">
    <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between md:px-14">
      <div className="flex items-baseline gap-2.5">
        <b className="font-head text-[1rem] font-semibold uppercase tracking-[0.14em]">АМАКС</b>
        <span className="text-[0.68rem] uppercase tracking-[0.22em] text-muted-foreground">Отель Тула</span>
      </div>

      <nav className="flex flex-wrap gap-6 text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">
        <a href="#vechera" className="transition-colors hover:text-primary">
          Вечера
        </a>
        <a href="#pod-kluch" className="transition-colors hover:text-primary">
          Под ключ
        </a>
        <a href="#scenariy" className="transition-colors hover:text-primary">
          Свой сценарий
        </a>
        <a href="#kontakty" className="transition-colors hover:text-primary">
          Контакты
        </a>
      </nav>

      <div className="text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">
        <a href="tel:+79531805446" className="transition-colors hover:text-primary">
          +7 953 180 54 46
        </a>
        <span className="mx-3 opacity-40">/</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </div>
  </footer>
);

export default Footer;
