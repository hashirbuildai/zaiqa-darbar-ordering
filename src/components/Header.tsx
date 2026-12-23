import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { RoutePath } from '../types';

interface HeaderProps {
  route: RoutePath;
  onNavigate: (route: RoutePath) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS: { id: RoutePath; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
  { id: 'admin', label: 'Admin' },
];

export function Header({ route, onNavigate, cartCount, onOpenCart }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (target: RoutePath) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="fixed top-7 left-0 right-0 z-40 h-14 border-b border-white/8 bg-[#111113]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="font-display shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight text-[#F5F3EF] transition-colors hover:text-[#E69B2E]"
        >
          Zaiqa Darbar
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active = route === item.id;
            return (
              <a
                key={item.id}
                href={item.id === 'home' ? '#/' : `#/${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  active ? 'text-[#E69B2E]' : 'text-[#A3A09A] hover:text-[#F5F3EF]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute right-0 -bottom-[17px] left-0 h-[2px] bg-[#E69B2E]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#E69B2E] px-4 py-2 text-xs font-semibold text-[#111113] transition-colors hover:bg-[#F0AC43] active:scale-[0.98]"
            aria-label={`Open order bag (${cartCount} items)`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag</span>
            <span className="font-mono-tabular inline-flex min-w-[1.25rem] items-center justify-center rounded bg-[#111113]/15 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-[#111113]">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-white/10 text-[#F5F3EF] transition-colors hover:bg-white/5 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileOpen && (
        <div className="border-b border-white/10 bg-[#161619] px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const active = route === item.id;
              return (
                <a
                  key={item.id}
                  href={item.id === 'home' ? '#/' : `#/${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#E69B2E]/12 text-[#E69B2E]'
                      : 'text-[#F5F3EF] hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
