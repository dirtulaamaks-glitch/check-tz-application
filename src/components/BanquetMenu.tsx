import { useState } from 'react';
import Icon from '@/components/ui/icon';
import { BANQUET_MENUS } from '@/data/banquetMenu';

const BanquetMenu = () => {
  const [active, setActive] = useState(BANQUET_MENUS[1].id);
  const menu = BANQUET_MENUS.find((m) => m.id === active) ?? BANQUET_MENUS[0];

  return (
    <div className="border border-border bg-card/70">
      <div className="flex items-center justify-between gap-4 border-b border-border/70 px-5 py-5 sm:px-7">
        <span className="label-mono">Банкетное меню</span>
        <span className="flex items-center gap-2 text-primary">
          <Icon name="UtensilsCrossed" size={16} />
        </span>
      </div>

      <div className="grid grid-cols-3 border-b border-border/70">
        {BANQUET_MENUS.map((m) => {
          const isActive = m.id === active;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setActive(m.id)}
              className={`border-r border-border/70 px-2 py-4 text-center transition-colors last:border-r-0 ${
                isActive ? 'bg-primary/10' : 'hover:bg-primary/5'
              }`}
            >
              <span
                className={`block text-[0.68rem] uppercase tracking-[0.12em] sm:text-[0.72rem] ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {m.name}
              </span>
              <span
                className={`mt-1.5 block font-head text-[0.9rem] font-light sm:text-[1rem] ${
                  isActive ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                {m.price.replace(' / чел.', '')}
              </span>
            </button>
          );
        })}
      </div>

      <div key={menu.id} className="max-h-[520px] animate-rise overflow-y-auto px-5 py-6 sm:px-7">
        {menu.groups.map((group) => (
          <div key={group.title} className="mb-7 last:mb-0">
            <h4 className="text-[0.66rem] uppercase tracking-[0.2em] text-primary">{group.title}</h4>
            <ul className="mt-3.5 space-y-3.5">
              {group.items.map((item) => (
                <li key={item.name} className="flex items-start justify-between gap-4">
                  <span className="max-w-[78%]">
                    <span className="block text-[0.86rem] leading-snug text-foreground">{item.name}</span>
                    {item.note && (
                      <span className="mt-1 block text-[0.72rem] leading-relaxed text-muted-foreground">
                        {item.note}
                      </span>
                    )}
                  </span>
                  {item.weight && (
                    <span className="whitespace-nowrap pt-0.5 text-[0.7rem] tracking-[0.04em] text-muted-foreground">
                      {item.weight}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border/70 px-5 py-5 sm:px-7">
        <p className="text-[0.74rem] leading-relaxed text-muted-foreground">
          Напитки можно принести с собой — пробковый сбор не взимается. Итоговая смета зависит от количества гостей и
          выбранного меню.
        </p>
      </div>
    </div>
  );
};

export default BanquetMenu;
