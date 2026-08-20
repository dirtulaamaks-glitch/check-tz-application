import { useEffect, useState } from 'react';
import Icon from '@/components/ui/icon';
import { useBooking } from '@/hooks/use-booking';

const NAV = [
  { href: '#vechera', label: 'Предновогодние вечера' },
  { href: '#pod-kluch', label: 'Корпоратив под ключ' },
  { href: '#scenariy', label: 'По Вашему сценарию' },
  { href: '#kontakty', label: 'Контакты' },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-background/90 backdrop-blur-md border-b border-border/60' : 'border-b border-border/40'
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-14 md:py-6">
        <a href="#hero" className="flex items-baseline gap-2.5" aria-label="АМАКС Отель Тула">
          <b className="font-head text-[1.05rem] font-semibold uppercase tracking-[0.14em]">АМАКС</b>
          <span className="text-[0.72rem] uppercase tracking-[0.22em] text-muted-foreground">Отель Тула</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="border-b border-transparent pb-1 text-[0.72rem] uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <button type="button" className="gold-btn" onClick={() => openBooking()}>
            Забронировать
          </button>
        </nav>

        <button
          type="button"
          aria-label="Меню"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center border border-border text-foreground lg:hidden"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <Icon name={menuOpen ? 'X' : 'Menu'} size={20} />
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-border bg-background/98 px-6 py-6 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-5">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-[0.8rem] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="gold-btn mt-2 w-full"
              onClick={() => {
                setMenuOpen(false);
                openBooking();
              }}
            >
              Забронировать
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
