import { BUSINESS } from '../data/seed';
import type { RoutePath } from '../types';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (target: RoutePath) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <footer className="border-t border-white/8 bg-[#111113] text-[#A3A09A]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-2xl font-semibold text-[#F5F3EF]">
              {BUSINESS.name}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A3A09A]">
              Slow-cooked Lahori karahi, charcoal-seared BBQ, and overnight beef nalli
              nihari prepared fresh daily for dine-in, takeaway, and doorstep delivery
              across Lahore.
            </p>
            <p className="mt-5 text-xs text-[#A3A09A]">
              {BUSINESS.address}
              <span className="mx-2 text-white/20" aria-hidden="true">
                ·
              </span>
              {BUSINESS.hours}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-[#F5F3EF] uppercase">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#/" onClick={go('home')} className="hover:text-[#E69B2E] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#/menu" onClick={go('menu')} className="hover:text-[#E69B2E] transition-colors">
                  Order Menu
                </a>
              </li>
              <li>
                <a href="#/about" onClick={go('about')} className="hover:text-[#E69B2E] transition-colors">
                  About Our Kitchen
                </a>
              </li>
              <li>
                <a href="#/contact" onClick={go('contact')} className="hover:text-[#E69B2E] transition-colors">
                  Contact & Delivery
                </a>
              </li>
              <li>
                <a href="#/admin" onClick={go('admin')} className="hover:text-[#E69B2E] transition-colors">
                  Admin Console
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-[#F5F3EF] uppercase">
              Order Direct
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#E69B2E] transition-colors hover:text-[#F0AC43]"
                >
                  WhatsApp {BUSINESS.whatsappDisplay}
                </a>
              </li>
              <li className="text-[#A3A09A]">{BUSINESS.email}</li>
              <li className="pt-1 text-xs text-[#A3A09A]">
                Free delivery over Rs {BUSINESS.freeDeliveryThreshold.toLocaleString('en-PK')}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/8 pt-6 text-xs text-[#A3A09A] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.fullName}, {BUSINESS.city}. All rights
            reserved.
          </p>
          <p>Interactive online ordering showcase — data stored locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
