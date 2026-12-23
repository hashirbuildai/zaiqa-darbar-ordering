import { useState } from 'react';
import { ArrowRight, MessageCircle, Star } from 'lucide-react';
import { DishCard } from '../components/DishCard';
import { DishImage } from '../components/DishImage';
import { BUSINESS, PHOTO_ASSETS } from '../data/seed';
import type { CartItem, MenuItem, Review, RoutePath } from '../types';
import { formatShortDate } from '../utils/format';

interface HomePageProps {
  menu: MenuItem[];
  reviews: Review[];
  cart: CartItem[];
  onAddToCart: (id: string) => void;
  onUpdateCartQty: (id: string, delta: number) => void;
  onNavigate: (route: RoutePath) => void;
  onSubmitReview: (input: {
    customerName: string;
    rating: number;
    comment: string;
    dishOrdered: string;
  }) => void;
}

export function HomePage({
  menu,
  reviews,
  cart,
  onAddToCart,
  onUpdateCartQty,
  onNavigate,
  onSubmitReview,
}: HomePageProps) {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revName, setRevName] = useState('');
  const [revDish, setRevDish] = useState(menu[0]?.name ?? 'Lahori Chicken Karahi');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [revSubmitted, setRevSubmitted] = useState(false);

  const featured = menu.filter((m) => m.featured && m.available).slice(0, 6);
  const fallbackFeatured =
    featured.length >= 6 ? featured : menu.filter((m) => m.available).slice(0, 6);
  const approvedReviews = reviews.filter((r) => r.status === 'Approved');

  const avgRating =
    approvedReviews.length > 0
      ? (
          approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length
        ).toFixed(1)
      : '4.9';

  const getQty = (id: string) => cart.find((c) => c.menuItemId === id)?.quantity ?? 0;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;
    onSubmitReview({
      customerName: revName,
      rating: revRating,
      comment: revComment,
      dishOrdered: revDish,
    });
    setRevName('');
    setRevComment('');
    setRevRating(5);
    setRevSubmitted(true);
    setShowReviewForm(false);
  };

  return (
    <div>
      {/* Editorial 2-Column Split Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#E69B2E]">
              Gulberg III, Lahore
              <span className="mx-2 text-white/25" aria-hidden="true">
                ·
              </span>
              Est. 2014
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.4rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-[#F5F3EF]">
              Royal Lahori flavors, delivered piping hot.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#A3A09A]">
              Wok-seared karahis, live charcoal BBQ, overnight beef nalli nihari, and
              saffron dum biryani prepared fresh to order from our Main Boulevard kitchen.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#E69B2E] px-6 py-3 text-sm font-semibold text-[#111113] transition-colors hover:bg-[#F0AC43] active:scale-[0.98]"
              >
                Order Online
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-transparent px-5 py-3 text-sm font-medium text-[#F5F3EF] transition-colors hover:border-[#E69B2E]/50 hover:text-[#E69B2E]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Order
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-white/8 bg-[#1A1A1E] sm:min-h-[380px]">
              <DishImage
                src={PHOTO_ASSETS.feast}
                alt="Zaiqa Darbar royal Pakistani dinner feast with karahi, biryani, seekh kebabs, and garlic naan"
                className="h-full w-full lg:h-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111113]/65 via-transparent to-transparent" />
              <div className="absolute right-5 bottom-4 left-5 flex items-end justify-between gap-4">
                <p className="text-xs font-medium text-[#F5F3EF]/90">
                  Freshly prepared for dine-in, takeaway & doorstep delivery
                </p>
                <p className="font-mono-tabular shrink-0 text-xs font-medium text-[#F0C276]">
                  {avgRating} / 5 ({approvedReviews.length} reviews)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column info strip */}
        <div className="mt-8 grid grid-cols-2 divide-y divide-white/8 rounded-xl border border-white/8 bg-[#161619] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-4 sm:p-5">
            <p className="text-xs text-[#A3A09A]">Location</p>
            <p className="mt-1 text-sm font-semibold text-[#F5F3EF]">
              12-B Main Blvd, Gulberg III
            </p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xs text-[#A3A09A]">Open Daily</p>
            <p className="mt-1 text-sm font-semibold text-[#F5F3EF]">{BUSINESS.hours}</p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xs text-[#A3A09A]">Avg Delivery</p>
            <p className="font-mono-tabular mt-1 text-sm font-semibold text-[#F5F3EF]">
              {BUSINESS.avgDeliveryTime}
            </p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xs text-[#A3A09A]">Free Delivery Over</p>
            <p className="font-mono-tabular mt-1 text-sm font-semibold text-[#E69B2E]">
              Rs {BUSINESS.freeDeliveryThreshold.toLocaleString('en-PK')}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Signature Dishes */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#E69B2E]">Signature Kitchen Selection</p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#F5F3EF] sm:text-4xl">
              Most ordered this week
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-[#E69B2E] transition-colors hover:text-[#F0AC43] sm:self-auto"
          >
            View all {menu.length} dishes
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fallbackFeatured.map((item) => (
            <DishCard
              key={item.id}
              item={item}
              quantityInCart={getQty(item.id)}
              onAdd={onAddToCart}
              onUpdateQty={onUpdateCartQty}
            />
          ))}
        </div>
      </section>

      {/* House Story / Craft band */}
      <section className="border-y border-white/8 bg-[#161619]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-white/8 bg-[#1A1A1E]">
              <DishImage
                src={PHOTO_ASSETS.nihari}
                alt="Slow-cooked beef nalli nihari alongside sesame roghni naan"
                className="aspect-[4/3] h-full w-full lg:aspect-auto"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium text-[#E69B2E]">Our Kitchen Philosophy</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F3EF]">
              Whole spices roasted every morning, cooked over live flame.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A3A09A] sm:text-base">
              At Zaiqa Darbar, every karahi starts to order with hand-crushed black pepper
              and fresh vine tomatoes — never pre-made base gravies. Our beef nalli nihari
              simmers gently overnight for ten hours, while kebabs are skewed over glowing
              acacia charcoal minutes before dispatch.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-white/8 pt-6">
              <div>
                <p className="font-mono-tabular text-2xl font-semibold text-[#F5F3EF]">10 hr</p>
                <p className="mt-1 text-xs text-[#A3A09A]">Nihari slow simmer</p>
              </div>
              <div>
                <p className="font-mono-tabular text-2xl font-semibold text-[#F5F3EF]">21</p>
                <p className="mt-1 text-xs text-[#A3A09A]">Fresh menu dishes</p>
              </div>
              <div>
                <p className="font-mono-tabular text-2xl font-semibold text-[#F5F3EF]">Daily</p>
                <p className="mt-1 text-xs text-[#A3A09A]">12 PM – 12 AM</p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-[#F5F3EF] transition-colors hover:border-[#E69B2E]/50 hover:text-[#E69B2E]"
              >
                Read Our Story
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Guest Reviews */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#E69B2E]">Guest Impressions</p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#F5F3EF]">
              Loved across Lahore
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setRevSubmitted(false);
              setShowReviewForm((v) => !v);
            }}
            className="inline-flex min-h-[42px] shrink-0 items-center self-start rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-[#F5F3EF] transition-colors hover:border-[#E69B2E]/50 hover:text-[#E69B2E] sm:self-auto"
          >
            {showReviewForm ? 'Close Form' : 'Write a Review'}
          </button>
        </div>

        {revSubmitted && (
          <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            Thank you for sharing your experience. Your review has been sent to the Admin
            moderation queue and will appear here once approved.
          </div>
        )}

        {showReviewForm && (
          <form
            onSubmit={handleReviewSubmit}
            className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-white/10 bg-[#1A1A1E] p-5 sm:grid-cols-2"
          >
            <div>
              <label htmlFor="rev-name" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                Your Name *
              </label>
              <input
                id="rev-name"
                required
                value={revName}
                onChange={(e) => setRevName(e.target.value)}
                placeholder="e.g. Tariq Mehmood"
                className="min-h-[42px] w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="rev-dish" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                Dish Ordered
              </label>
              <select
                id="rev-dish"
                value={revDish}
                onChange={(e) => setRevDish(e.target.value)}
                className="min-h-[42px] w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
              >
                {menu.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <p className="mb-1.5 text-xs font-medium text-[#A3A09A]">Rating</p>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRevRating(star)}
                    className={`flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border transition-colors ${
                      star <= revRating
                        ? 'border-[#E69B2E]/50 bg-[#E69B2E]/15 text-[#E69B2E]'
                        : 'border-white/10 bg-[#111113] text-[#A3A09A]'
                    }`}
                    aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                  >
                    <Star className={`h-4 w-4 ${star <= revRating ? 'fill-[#E69B2E]' : ''}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="rev-comment" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                Your Review *
              </label>
              <textarea
                id="rev-comment"
                rows={3}
                required
                value={revComment}
                onChange={(e) => setRevComment(e.target.value)}
                placeholder="Tell others how the food, spice, and delivery time were..."
                className="w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 py-2.5 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 sm:col-span-2">
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="min-h-[42px] rounded-lg border border-white/12 px-4 text-xs font-medium text-[#A3A09A] hover:text-[#F5F3EF]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[42px] rounded-lg bg-[#E69B2E] px-5 text-xs font-semibold text-[#111113] hover:bg-[#F0AC43]"
              >
                Submit Review
              </button>
            </div>
          </form>
        )}

        {approvedReviews.length === 0 ? (
          <p className="mt-8 text-sm text-[#A3A09A]">
            No published reviews yet. Be the first to share your experience.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {approvedReviews.slice(0, 6).map((rev) => (
              <figure
                key={rev.id}
                className="flex flex-col justify-between rounded-xl border border-white/8 bg-[#1A1A1E] p-6"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-[#E69B2E]" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < rev.rating ? 'fill-[#E69B2E] text-[#E69B2E]' : 'text-white/15'
                        }`}
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-[#F5F3EF]/90">
                    “{rev.comment}”
                  </blockquote>
                </div>

                <figcaption className="mt-5 border-t border-white/8 pt-4">
                  <p className="text-sm font-semibold text-[#F5F3EF]">{rev.customerName}</p>
                  <p className="mt-0.5 text-xs text-[#A3A09A]">
                    {rev.dishOrdered}
                    <span className="mx-1.5 text-white/25" aria-hidden="true">
                      ·
                    </span>
                    {formatShortDate(rev.createdAt)}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
