import { MenuGroup } from '@/data/banquetMenu';

type Props = {
  groups: MenuGroup[];
  columns?: boolean;
};

const MenuDetails = ({ groups, columns }: Props) => (
  <div className={columns ? 'gap-x-12 sm:columns-2 lg:columns-3' : ''}>
    {groups.map((group) => (
      <div key={group.title} className="mb-7 break-inside-avoid last:mb-0">
        <h4 className="text-[0.66rem] uppercase tracking-[0.2em] text-primary">{group.title}</h4>
        <ul className="mt-3.5 space-y-3.5">
          {group.items.map((item) => (
            <li key={item.name} className="flex items-start justify-between gap-4">
              <span className="max-w-[78%]">
                <span className="block text-[0.86rem] leading-snug text-foreground">{item.name}</span>
                {item.note && (
                  <span className="mt-1 block text-[0.72rem] leading-relaxed text-muted-foreground">{item.note}</span>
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
);

export default MenuDetails;
