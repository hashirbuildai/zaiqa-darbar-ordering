import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/seed';

const DELIVERY_ZONES = [
  'Gulberg I, II & III',
  'Model Town & Garden Town',
  'Cavalry Ground & Cantt',
  'DHA Phases 1–6',
  'Johar Town & Faisal Town',
  'Shadman & Mall Road',
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Table Reservation');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#E69B2E]">Contact & Delivery</p>
        <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#F5F3EF] sm:text-4xl">
          Reach our Gulberg III kitchen
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#A3A09A] sm:text-base">
          Questions about allergens, large family platters, or event catering? Message us
          directly on WhatsApp or send an inquiry below.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left column: details */}
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-5 rounded-2xl border border-white/8 bg-[#161619] p-6">
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E69B2E]" />
              <div>
                <p className="text-xs text-[#A3A09A]">Restaurant Address</p>
                <p className="mt-1 text-sm font-semibold text-[#F5F3EF]">
                  {BUSINESS.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 border-t border-white/8 pt-5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#E69B2E]" />
              <div>
                <p className="text-xs text-[#A3A09A]">Opening Hours</p>
                <p className="mt-1 text-sm font-semibold text-[#F5F3EF]">{BUSINESS.hours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 border-t border-white/8 pt-5">
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E69B2E]" />
              <div>
                <p className="text-xs text-[#A3A09A]">Phone & WhatsApp</p>
                <a
                  href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tabular mt-1 inline-block text-sm font-semibold text-[#E69B2E] hover:text-[#F0AC43]"
                >
                  {BUSINESS.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5 border-t border-white/8 pt-5">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#E69B2E]" />
              <div>
                <p className="text-xs text-[#A3A09A]">Email</p>
                <p className="mt-1 text-sm font-semibold text-[#F5F3EF]">{BUSINESS.email}</p>
              </div>
            </div>

            <a
              href={`https://wa.me/${BUSINESS.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#E69B2E] px-5 text-sm font-semibold text-[#111113] transition-colors hover:bg-[#F0AC43]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="rounded-2xl border border-white/8 bg-[#161619] p-6">
            <p className="text-xs font-semibold tracking-wider text-[#F5F3EF] uppercase">
              Active Delivery Areas
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-[#A3A09A] sm:grid-cols-2">
              {DELIVERY_ZONES.map((zone) => (
                <li key={zone} className="truncate">
                  {zone}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-white/8 pt-3 text-xs text-[#A3A09A]">
              Standard delivery Rs {BUSINESS.deliveryFee} · Free on orders Rs{' '}
              {BUSINESS.freeDeliveryThreshold.toLocaleString('en-PK')}+
            </p>
          </div>
        </div>

        {/* Right column: inquiry form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-white/8 bg-[#161619] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-[#F5F3EF]">
              Send an inquiry
            </h2>
            <p className="mt-1.5 text-sm text-[#A3A09A]">
              For corporate lunches, mehndi/dholki catering, or private table bookings.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-400" />
                <p className="mt-3 font-display text-xl font-semibold text-[#F5F3EF]">
                  Message received
                </p>
                <p className="mt-1.5 text-sm text-[#A3A09A]">
                  Our Gulberg III host desk will follow up shortly via phone or WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 inline-flex min-h-[40px] items-center rounded-lg border border-white/15 px-4 text-xs font-medium text-[#F5F3EF] hover:border-[#E69B2E]/50 hover:text-[#E69B2E]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="min-h-[44px] w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="c-phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0300-1234567"
                      className="min-h-[44px] w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-topic" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                    Topic
                  </label>
                  <select
                    id="c-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
                  >
                    <option>Table Reservation</option>
                    <option>Event & Catering</option>
                    <option>Large Group Order</option>
                    <option>Feedback</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="c-msg" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share guest count, preferred date, or any special requests..."
                    className="w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 py-2.5 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#E69B2E] px-6 text-sm font-semibold text-[#111113] transition-colors hover:bg-[#F0AC43] sm:w-auto"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
