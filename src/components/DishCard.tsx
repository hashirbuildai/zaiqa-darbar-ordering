import { Minus, Plus } from 'lucide-react';
import type { MenuItem } from '../types';
import { formatRs } from '../utils/format';
import { DishImage } from './DishImage';

interface DishCardProps {
  item: MenuItem;
  quantityInCart: number;
  onAdd: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

export function DishCard({ item, quantityInCart, onAdd, onUpdateQty }: DishCardProps) {
  const metaParts: string[] = [item.category];
  if (item.spiceLevel !== 'None') metaParts.push(`${item.spiceLevel} Spice`);
  if (item.isVeg) metaParts.push('Vegetarian');
  if (!item.available) metaParts.push('Sold Out');

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-xl border border-white/8 bg-[#1A1A1E] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E69B2E]/35 ${
        !item.available ? 'opacity-70' : ''
      }`}
    >
      <DishImage
        src={item.image}
        alt={item.name}
        className="aspect-[4/3] w-full shrink-0 group-hover:[&_img]:scale-[1.04]"
        imagePosition={item.imagePosition}
      />

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="truncate text-xs text-[#A3A09A]">
          {metaParts.map((part, idx) => (
            <span key={part}>
              {idx > 0 && (
                <span className="mx-1.5 text-white/25" aria-hidden="true">
                  ·
                </span>
              )}
              <span className={part === 'Sold Out' ? 'text-rose-400 font-medium' : ''}>
                {part}
              </span>
            </span>
          ))}
        </p>

        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#F5F3EF]">
          {item.name}
        </h3>

        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-[#A3A09A]">
          {item.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/6 pt-3.5">
          <div className="min-w-0">
            <p className="font-mono-tabular text-base font-semibold text-[#F5F3EF]">
              {formatRs(item.price)}
            </p>
            {item.servingSize && (
              <p className="truncate text-[11px] text-[#A3A09A]">{item.servingSize}</p>
            )}
          </div>

          {!item.available ? (
            <button
              type="button"
              disabled
              className="min-h-[40px] shrink-0 cursor-not-allowed whitespace-nowrap rounded-lg border border-white/10 px-3.5 py-2 text-xs font-medium text-[#A3A09A]"
            >
              Unavailable
            </button>
          ) : quantityInCart > 0 ? (
            <div className="inline-flex shrink-0 items-center rounded-lg border border-[#E69B2E]/50 bg-[#E69B2E]/10">
              <button
                type="button"
                onClick={() => onUpdateQty(item.id, -1)}
                className="flex min-h-[40px] min-w-[38px] items-center justify-center rounded-l-lg text-[#E69B2E] transition-colors hover:bg-[#E69B2E]/20"
                aria-label={`Decrease quantity of ${item.name}`}
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono-tabular min-w-[26px] text-center text-xs font-semibold text-[#F5F3EF]">
                {quantityInCart}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQty(item.id, 1)}
                className="flex min-h-[40px] min-w-[38px] items-center justify-center rounded-r-lg text-[#E69B2E] transition-colors hover:bg-[#E69B2E]/20"
                aria-label={`Increase quantity of ${item.name}`}
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onAdd(item.id)}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#E69B2E] px-4 py-2 text-xs font-semibold text-[#111113] transition-colors hover:bg-[#F0AC43] active:scale-[0.98]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
