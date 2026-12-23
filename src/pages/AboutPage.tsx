import { ArrowRight } from 'lucide-react';
import { DishImage } from '../components/DishImage';
import { BUSINESS, PHOTO_ASSETS } from '../data/seed';
import type { RoutePath } from '../types';

interface AboutPageProps {
  onNavigate: (route: RoutePath) => void;
}

const PILLARS = [
  {
    number: '01',
    title: 'Fresh Wok Discipline',
    body: 'Every karahi is built to order over high-pressure burners in hammered iron woks using hand-crushed spices and fresh vine tomatoes—zero batch gravies.',
  },
  {
    number: '02',
    title: 'Live Acacia Charcoal',
    body: 'Our BBQ skewers are marinated for 18 hours in strained yogurt, ginger, and roasted cumin before hitting glowing acacia charcoal right before dispatch.',
  },
  {
    number: '03',
    title: 'Overnight Slow Craft',
    body: 'Beef nalli nihari and Lahori dal makhni rest over low heat from midnight until morning so every bone and grain delivers unmistakable depth.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-medium text-[#E69B2E]">About Zaiqa Darbar</p>
          <h1 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight text-[#F5F3EF] sm:text-5xl">
            Born from Lahore’s evening dastarkhwan tradition.
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-[#A3A09A] sm:text-base">
            Opened in 2014 on Main Boulevard Gulberg III, {BUSINESS.fullName} brings the
            generosity and fire of Old Lahore kitchens into a calm, modern dining room—and
            straight to your home through direct online ordering.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#A3A09A] sm:text-base">
            We source daily farm poultry, pasture-raised mutton, aged basmati from
            Gujranwala, and saffron threads ground in small batches so every takeaway box
            arrives fragrant, intact, and genuinely piping hot.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E69B2E] px-6 text-sm font-semibold text-[#111113] transition-colors hover:bg-[#F0AC43]"
            >
              Explore Menu
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-white/15 px-5 text-sm font-medium text-[#F5F3EF] transition-colors hover:border-[#E69B2E]/50 hover:text-[#E69B2E]"
            >
              Visit Gulberg III
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full overflow-hidden rounded-2xl border border-white/8 bg-[#1A1A1E]">
            <DishImage
              src={PHOTO_ASSETS.bbq}
              alt="Charcoal-grilled Pakistani BBQ platter at Zaiqa Darbar"
              className="aspect-[4/3] h-full w-full lg:aspect-auto"
            />
          </div>
        </div>
      </div>

      {/* Kitchen pillars */}
      <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/8 pt-14 md:grid-cols-3">
        {PILLARS.map((pillar) => (
          <div key={pillar.number}>
            <p className="font-mono-tabular text-xs font-semibold text-[#E69B2E]">
              {pillar.number}.
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F3EF]">
              {pillar.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A3A09A]">{pillar.body}</p>
          </div>
        ))}
      </div>

      {/* Dining & Hours panel */}
      <div className="mt-16 grid grid-cols-1 gap-8 rounded-2xl border border-white/8 bg-[#161619] p-6 sm:p-10 md:grid-cols-2">
        <div>
          <p className="text-xs font-medium text-[#E69B2E]">Gulberg III Flagship</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F3EF]">
            Dine-in, Takeaway & Direct Delivery
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A3A09A]">
            Whether you are hosting family over the weekend or ordering a quiet weeknight
            nihari, our insulated delivery dispatch keeps naans blistered and gravies hot
            from Gulberg to DHA, Model Town, Cantt, and Cavalry Ground.
          </p>
        </div>
        <div className="space-y-4 text-sm">
          <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-3">
            <span className="text-[#A3A09A]">Address</span>
            <span className="text-right font-medium text-[#F5F3EF]">{BUSINESS.address}</span>
          </div>
          <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-3">
            <span className="text-[#A3A09A]">Hours</span>
            <span className="text-right font-medium text-[#F5F3EF]">{BUSINESS.hours}</span>
          </div>
          <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-3">
            <span className="text-[#A3A09A]">WhatsApp</span>
            <span className="font-mono-tabular text-right font-medium text-[#E69B2E]">
              {BUSINESS.whatsappDisplay}
            </span>
          </div>
          <div className="flex items-start justify-between gap-4">
            <span className="text-[#A3A09A]">Free Delivery</span>
            <span className="font-mono-tabular text-right font-medium text-[#F5F3EF]">
              Orders Rs {BUSINESS.freeDeliveryThreshold.toLocaleString('en-PK')}+
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
