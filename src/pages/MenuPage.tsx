import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { DishCard } from '../components/DishCard';
import { MENU_CATEGORIES } from '../data/seed';
import type { CartItem, MenuCategory, MenuItem } from '../types';

interface MenuPageProps {
  menu: MenuItem[];
  cart: CartItem[];
  onAddToCart: (id: string) => void;
  onUpdateCartQty: (id: string, delta: number) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name';

export function MenuPage({ menu, cart, onAddToCart, onUpdateCartQty }: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = menu.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (vegOnly && !item.isVeg) return false;
      if (availableOnly && !item.available) return false;
      if (q) {
        const hay = `${item.name} ${item.category} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      // Featured first, then available first
      if (Boolean(a.available) !== Boolean(b.available)) return a.available ? -1 : 1;
      if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
      return 0;
    });
  }, [menu, selectedCategory, searchQuery, vegOnly, availableOnly, sortBy]);

  const getQty = (id: string) => cart.find((c) => c.menuItemId === id)?.quantity ?? 0;

  const hasFilters =
    selectedCategory !== 'All' || searchQuery.trim() !== '' || vegOnly || availableOnly;

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setVegOnly(false);
    setAvailableOnly(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#E69B2E]">Full Kitchen Menu</p>
        <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#F5F3EF] sm:text-4xl">
          Crafted to order in Gulberg III
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#A3A09A] sm:text-base">
          Browse {menu.length} Pakistani classics across six categories. Prices in PKR
          include fresh house packaging.
        </p>
      </div>

      {/* Controls bar */}
      <div className="mt-8 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A3A09A]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search karahi, biryani, kebab, naan..."
              aria-label="Search menu dishes"
              className="min-h-[44px] w-full rounded-lg border border-white/12 bg-[#1A1A1E] pr-9 pl-10 text-sm text-[#F5F3EF] placeholder:text-[#A3A09A]/60 focus:border-[#E69B2E] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-[#A3A09A] hover:text-[#F5F3EF]"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-lg border px-3.5 text-xs font-medium transition-colors ${
                vegOnly
                  ? 'border-[#E69B2E]/60 bg-[#E69B2E]/15 text-[#E69B2E]'
                  : 'border-white/12 bg-[#1A1A1E] text-[#A3A09A] hover:text-[#F5F3EF]'
              }`}
            >
              Vegetarian
            </button>

            <button
              type="button"
              onClick={() => setAvailableOnly((v) => !v)}
              className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-lg border px-3.5 text-xs font-medium transition-colors ${
                availableOnly
                  ? 'border-[#E69B2E]/60 bg-[#E69B2E]/15 text-[#E69B2E]'
                  : 'border-white/12 bg-[#1A1A1E] text-[#A3A09A] hover:text-[#F5F3EF]'
              }`}
            >
              In Stock Only
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort dishes"
              className="min-h-[44px] rounded-lg border border-white/12 bg-[#1A1A1E] px-3.5 text-xs font-medium text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Category filter tabs */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
          {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            const count =
              cat === 'All'
                ? menu.length
                : menu.filter((m) => m.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#E69B2E] font-semibold text-[#111113]'
                    : 'border border-white/8 bg-[#1A1A1E] text-[#A3A09A] hover:text-[#F5F3EF]'
                }`}
              >
                {cat}
                <span
                  className={`font-mono-tabular ml-1.5 text-[11px] ${
                    active ? 'text-[#111113]/75' : 'text-[#A3A09A]/70'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <div className="mt-6 flex items-center justify-between text-xs text-[#A3A09A]">
        <p className="font-mono-tabular">
          Showing {filtered.length} of {menu.length} dishes
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="font-medium text-[#E69B2E] hover:text-[#F0AC43]"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/8 bg-[#161619] px-6 py-16 text-center">
          <p className="font-display text-2xl font-semibold text-[#F5F3EF]">
            No dishes match your filter
          </p>
          <p className="mt-2 text-sm text-[#A3A09A]">
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-[#E69B2E] px-5 text-xs font-semibold text-[#111113] hover:bg-[#F0AC43]"
          >
            Show All Dishes
          </button>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <DishCard
              key={item.id}
              item={item}
              quantityInCart={getQty(item.id)}
              onAdd={onAddToCart}
              onUpdateQty={onUpdateCartQty}
            />
          ))}
        </div>
      )}
    </div>
  );
}
