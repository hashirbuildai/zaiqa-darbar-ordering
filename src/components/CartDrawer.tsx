import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { BUSINESS } from '../data/seed';
import type { PlaceOrderInput } from '../store/useStore';
import type { MenuItem, Order, OrderType, PaymentMethod } from '../types';
import { buildWhatsAppOrderUrl, formatRs } from '../utils/format';
import { DishImage } from './DishImage';

interface CartEntry {
  item: MenuItem;
  quantity: number;
  lineTotal: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: CartEntry[];
  subtotal: number;
  onUpdateQty: (menuItemId: string, delta: number) => void;
  onRemove: (menuItemId: string) => void;
  onClear: () => void;
  onPlaceOrder: (input: PlaceOrderInput) => Order;
  onGoToMenu: () => void;
  onOrderCreatedToast: (orderNumber: string) => void;
}

type DrawerStep = 'cart' | 'checkout' | 'success';

export function CartDrawer({
  isOpen,
  onClose,
  entries,
  subtotal,
  onUpdateQty,
  onRemove,
  onClear,
  onPlaceOrder,
  onGoToMenu,
  onOrderCreatedToast,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [orderType, setOrderType] = useState<OrderType>('Delivery');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash on Delivery');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [error, setError] = useState('');
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'checkout' && entries.length === 0) {
      setStep('cart');
    }
  }, [isOpen, step, entries.length]);

  if (!isOpen) return null;

  const isFreeDelivery = subtotal >= BUSINESS.freeDeliveryThreshold;
  const deliveryFee =
    entries.length === 0 || orderType === 'Takeaway' || isFreeDelivery
      ? 0
      : BUSINESS.deliveryFee;
  const total = subtotal + deliveryFee;

  const remainingForFree = Math.max(0, BUSINESS.freeDeliveryThreshold - subtotal);

  const handleClose = () => {
    if (step === 'success') {
      setStep('cart');
      setLastOrder(null);
    }
    setError('');
    onClose();
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!customerName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid mobile number (e.g. 0300-1234567).');
      return;
    }
    if (orderType === 'Delivery' && address.trim().length < 8) {
      setError('Please provide your full street address in Lahore for delivery.');
      return;
    }
    if (paymentMethod === 'Demo Card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (digits.length < 12) {
        setError('Enter any 12–16 digits for the simulated demo card payment.');
        return;
      }
    }

    const last4 = cardNumber.replace(/\D/g, '').slice(-4) || '4242';
    const order = onPlaceOrder({
      customerName,
      phone,
      address,
      orderType,
      paymentMethod,
      cardLast4: paymentMethod === 'Demo Card' ? last4 : undefined,
      notes,
    });

    setLastOrder(order);
    setStep('success');
    onOrderCreatedToast(order.orderNumber);
    setCustomerName('');
    setPhone('');
    setAddress('');
    setNotes('');
    setCardNumber('');
    setCardExpiry('');
    setCardCvc('');
  };

  const headerTitle =
    step === 'cart' ? 'Your Order Bag' : step === 'checkout' ? 'Checkout Details' : 'Order Confirmed';

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={headerTitle}>
      {/* Backdrop */}
      <button
        type="button"
        onClick={handleClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
        aria-label="Close bag drawer"
      />

      {/* Drawer panel */}
      <aside className="animate-drawer-in relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#161619] shadow-2xl">
        {/* Drawer header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/8 px-5 py-4">
          <div className="flex items-center gap-2.5 min-w-0">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setStep('cart');
                }}
                className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-white/10 text-[#F5F3EF] transition-colors hover:bg-white/5"
                aria-label="Back to bag"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="truncate font-display text-xl font-semibold text-[#F5F3EF]">
              {headerTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#A3A09A] transition-colors hover:bg-white/5 hover:text-[#F5F3EF]"
            aria-label="Close drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 'cart' && (
            <>
              {entries.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-[#1A1A1E] text-[#A3A09A]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="mt-5 font-display text-xl font-semibold text-[#F5F3EF]">
                    Your bag is empty
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#A3A09A]">
                    Explore our sizzling Lahori karahis, charcoal BBQ platters, and fresh
                    tandoor breads.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      onGoToMenu();
                    }}
                    className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-[#E69B2E] px-6 py-2.5 text-sm font-semibold text-[#111113] transition-colors hover:bg-[#F0AC43]"
                  >
                    Browse Full Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Delivery progress notice */}
                  <div className="rounded-lg border border-white/8 bg-[#1A1A1E] px-3.5 py-2.5 text-xs text-[#A3A09A]">
                    {isFreeDelivery ? (
                      <span className="font-medium text-emerald-400">
                        You unlocked free delivery across Lahore.
                      </span>
                    ) : (
                      <span>
                        Add{' '}
                        <span className="font-mono-tabular font-semibold text-[#F5F3EF]">
                          {formatRs(remainingForFree)}
                        </span>{' '}
                        more for free delivery (standard Rs {BUSINESS.deliveryFee}).
                      </span>
                    )}
                  </div>

                  {/* Items */}
                  <ul className="divide-y divide-white/8">
                    {entries.map(({ item, quantity, lineTotal }) => (
                      <li key={item.id} className="flex gap-3.5 py-4 first:pt-1">
                        <DishImage
                          src={item.image}
                          alt={item.name}
                          className="h-20 w-20 shrink-0 rounded-lg"
                          imagePosition={item.imagePosition}
                        />
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-[#F5F3EF]">
                                {item.name}
                              </p>
                              <p className="font-mono-tabular mt-0.5 text-xs text-[#A3A09A]">
                                {formatRs(item.price)} each
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemove(item.id)}
                              className="flex min-h-[32px] min-w-[32px] items-center justify-center rounded text-[#A3A09A] transition-colors hover:bg-rose-500/10 hover:text-rose-400"
                              aria-label={`Remove ${item.name}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-lg border border-white/10 bg-[#1A1A1E]">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, -1)}
                                className="flex min-h-[34px] min-w-[34px] items-center justify-center text-[#F5F3EF] transition-colors hover:bg-white/5"
                                aria-label={`Decrease quantity of ${item.name}`}
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="font-mono-tabular min-w-[26px] text-center text-xs font-semibold text-[#F5F3EF]">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, 1)}
                                className="flex min-h-[34px] min-w-[34px] items-center justify-center text-[#F5F3EF] transition-colors hover:bg-white/5"
                                aria-label={`Increase quantity of ${item.name}`}
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <p className="font-mono-tabular text-sm font-semibold text-[#F5F3EF]">
                              {formatRs(lineTotal)}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={onClear}
                    className="text-xs font-medium text-[#A3A09A] underline-offset-4 transition-colors hover:text-rose-400 hover:underline"
                  >
                    Clear bag
                  </button>
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="zaiqa-checkout-form" onSubmit={handleSubmitOrder} className="space-y-5">
              {/* Delivery or Takeaway toggle */}
              <div>
                <p className="mb-2 text-xs font-medium text-[#A3A09A]">Order Type</p>
                <div className="grid grid-cols-2 gap-1 rounded-lg border border-white/10 bg-[#111113] p-1">
                  {(['Delivery', 'Takeaway'] as OrderType[]).map((type) => {
                    const active = orderType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setOrderType(type)}
                        className={`min-h-[40px] rounded-md text-sm font-medium transition-colors ${
                          active
                            ? 'bg-[#E69B2E] text-[#111113]'
                            : 'text-[#A3A09A] hover:text-[#F5F3EF]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
                {orderType === 'Takeaway' && (
                  <p className="mt-2 text-xs text-[#A3A09A]">
                    Pickup at {BUSINESS.address}. Ready in ~25 minutes.
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-name" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                  Full Name *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Omar Farooq"
                  className="min-h-[44px] w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 text-sm text-[#F5F3EF] placeholder:text-[#A3A09A]/50 focus:border-[#E69B2E] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                  Phone / WhatsApp *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0300-1234567"
                  className="min-h-[44px] w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 text-sm text-[#F5F3EF] placeholder:text-[#A3A09A]/50 focus:border-[#E69B2E] focus:outline-none"
                />
              </div>

              {orderType === 'Delivery' && (
                <div>
                  <label htmlFor="checkout-address" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                    Delivery Address (Lahore) *
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Street / Block / Sector, Lahore"
                    className="w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 py-2.5 text-sm text-[#F5F3EF] placeholder:text-[#A3A09A]/50 focus:border-[#E69B2E] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label htmlFor="checkout-notes" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                  Kitchen Notes (Optional)
                </label>
                <textarea
                  id="checkout-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Spice preference, extra cutlery, gate instructions..."
                  className="w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 py-2.5 text-sm text-[#F5F3EF] placeholder:text-[#A3A09A]/50 focus:border-[#E69B2E] focus:outline-none"
                />
              </div>

              {/* Payment method */}
              <div>
                <p className="mb-2 text-xs font-medium text-[#A3A09A]">Payment Method</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['Cash on Delivery', 'Demo Card'] as PaymentMethod[]).map((method) => {
                    const active = paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#E69B2E] bg-[#E69B2E]/15 text-[#E69B2E]'
                            : 'border-white/10 bg-[#111113] text-[#A3A09A] hover:text-[#F5F3EF]'
                        }`}
                      >
                        {method === 'Demo Card' && <CreditCard className="h-3.5 w-3.5" />}
                        <span>{method}</span>
                      </button>
                    );
                  })}
                </div>

                {paymentMethod === 'Demo Card' && (
                  <div className="mt-3 space-y-2.5 rounded-lg border border-white/10 bg-[#111113] p-3.5">
                    <p className="text-[11px] text-[#E69B2E]">
                      Simulated demo payment — no real card is charged or transmitted.
                    </p>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4242 4242 4242 4242"
                      className="font-mono-tabular min-h-[40px] w-full rounded border border-white/12 bg-[#1A1A1E] px-3 text-xs text-[#F5F3EF] placeholder:text-[#A3A09A]/50 focus:border-[#E69B2E] focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="font-mono-tabular min-h-[40px] w-full rounded border border-white/12 bg-[#1A1A1E] px-3 text-xs text-[#F5F3EF] placeholder:text-[#A3A09A]/50 focus:border-[#E69B2E] focus:outline-none"
                      />
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        placeholder="CVC"
                        className="font-mono-tabular min-h-[40px] w-full rounded border border-white/12 bg-[#1A1A1E] px-3 text-xs text-[#F5F3EF] placeholder:text-[#A3A09A]/50 focus:border-[#E69B2E] focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              {error && (
                <p
                  className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300"
                  role="alert"
                >
                  {error}
                </p>
              )}
            </form>
          )}

          {step === 'success' && lastOrder && (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/12 text-emerald-400">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <p className="mt-4 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                Order Placed
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#F5F3EF]">
                Thank you, {lastOrder.customerName}
              </h3>
              <p className="mt-2 text-sm text-[#A3A09A]">
                Your order{' '}
                <span className="font-mono-tabular font-semibold text-[#E69B2E]">
                  {lastOrder.orderNumber}
                </span>{' '}
                has been saved and sent to the kitchen console.
              </p>

              <div className="mt-6 rounded-xl border border-white/10 bg-[#111113] p-4 text-left text-sm">
                <div className="flex items-center justify-between border-b border-white/8 pb-2.5">
                  <span className="text-xs text-[#A3A09A]">Order Number</span>
                  <span className="font-mono-tabular font-semibold text-[#F5F3EF]">
                    {lastOrder.orderNumber}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-white/8 py-2.5">
                  <span className="text-xs text-[#A3A09A]">Fulfillment</span>
                  <span className="font-medium text-[#F5F3EF]">{lastOrder.orderType}</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/8 py-2.5">
                  <span className="text-xs text-[#A3A09A]">Payment</span>
                  <span className="font-medium text-[#F5F3EF]">
                    {lastOrder.paymentMethod}
                    {lastOrder.cardLast4 ? ` (••${lastOrder.cardLast4})` : ''}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-white/8 py-2.5">
                  <span className="text-xs text-[#A3A09A]">Estimated Ready</span>
                  <span className="font-medium text-[#F5F3EF]">
                    {lastOrder.orderType === 'Takeaway' ? '25–30 min' : BUSINESS.avgDeliveryTime}
                  </span>
                </div>

                <ul className="space-y-1.5 border-b border-white/8 py-3 text-xs text-[#A3A09A]">
                  {lastOrder.items.map((item) => (
                    <li key={item.menuItemId} className="flex justify-between gap-2">
                      <span className="truncate">
                        {item.quantity}× {item.name}
                      </span>
                      <span className="font-mono-tabular shrink-0 text-[#F5F3EF]">
                        {formatRs(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-3 text-sm font-semibold">
                  <span className="text-[#F5F3EF]">Total</span>
                  <span className="font-mono-tabular text-[#E69B2E]">
                    {formatRs(lastOrder.total)}
                  </span>
                </div>
              </div>

              <a
                href={buildWhatsAppOrderUrl(
                  lastOrder.orderNumber,
                  lastOrder.customerName,
                  lastOrder.total,
                  lastOrder.orderType,
                  lastOrder.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-4 py-2.5 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                Share Receipt on WhatsApp
              </a>
            </div>
          )}
        </div>

        {/* Drawer footer */}
        {step !== 'success' && entries.length > 0 && (
          <div className="border-t border-white/10 bg-[#141417] px-5 py-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#A3A09A]">
                <span>Subtotal</span>
                <span className="font-mono-tabular text-[#F5F3EF]">{formatRs(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#A3A09A]">
                <span>
                  {orderType === 'Takeaway' && step === 'checkout'
                    ? 'Takeaway Fee'
                    : 'Delivery Fee'}
                </span>
                <span className="font-mono-tabular text-[#F5F3EF]">
                  {deliveryFee === 0 ? 'Free' : formatRs(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-white/8 pt-2.5 text-base font-semibold">
                <span className="text-[#F5F3EF]">Total</span>
                <span className="font-mono-tabular text-[#E69B2E]">{formatRs(total)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#E69B2E] px-5 py-3 text-sm font-semibold text-[#111113] transition-colors hover:bg-[#F0AC43] active:scale-[0.98]"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="zaiqa-checkout-form"
                className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#E69B2E] px-5 py-3 text-sm font-semibold text-[#111113] transition-colors hover:bg-[#F0AC43] active:scale-[0.98]"
              >
                Place Order — {formatRs(total)}
              </button>
            )}
          </div>
        )}

        {step === 'success' && (
          <div className="border-t border-white/10 bg-[#141417] px-5 py-4">
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#E69B2E] px-5 py-2.5 text-sm font-semibold text-[#111113] transition-colors hover:bg-[#F0AC43]"
            >
              Done — Return to Menu
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
