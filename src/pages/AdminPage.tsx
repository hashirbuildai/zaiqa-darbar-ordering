import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageSquare,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  ShoppingBag,
  Star,
  Trash2,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { MenuModal } from '../components/admin/MenuModal';
import { SalesChart } from '../components/admin/SalesChart';
import { DishImage } from '../components/DishImage';
import { BUSINESS, MENU_CATEGORIES } from '../data/seed';
import type {
  CustomerSummary,
  MenuCategory,
  MenuItem,
  Order,
  OrderStatus,
  Review,
  ReviewStatus,
  RoutePath,
} from '../types';
import { formatDateTime, formatRs, formatShortDate, isSameLocalDay } from '../utils/format';

type AdminTab = 'overview' | 'orders' | 'menu' | 'customers' | 'reviews';

const ORDER_FLOW: OrderStatus[] = [
  'Pending',
  'Accepted',
  'Preparing',
  'Ready / Dispatched',
  'Completed',
];

const STATUS_STYLE: Record<OrderStatus, string> = {
  Pending: 'text-[#F0C276] border-[#E69B2E]/35 bg-[#E69B2E]/10',
  Accepted: 'text-sky-300 border-sky-400/35 bg-sky-400/10',
  Preparing: 'text-amber-300 border-amber-400/35 bg-amber-400/10',
  'Ready / Dispatched': 'text-indigo-300 border-indigo-400/35 bg-indigo-400/10',
  Completed: 'text-emerald-300 border-emerald-400/35 bg-emerald-400/10',
  Rejected: 'text-rose-300 border-rose-400/35 bg-rose-400/10',
};

const REVIEW_STYLE: Record<ReviewStatus, string> = {
  Approved: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10',
  Pending: 'text-[#F0C276] border-[#E69B2E]/30 bg-[#E69B2E]/10',
  Hidden: 'text-[#A3A09A] border-white/15 bg-white/5',
};

interface AdminPageProps {
  isAuthed: boolean;
  onLogin: (password: string) => boolean;
  onLogout: () => void;
  onNavigate: (route: RoutePath) => void;
  menu: MenuItem[];
  orders: Order[];
  reviews: Review[];
  customers: CustomerSummary[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onAddMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  onUpdateMenuItem: (id: string, patch: Partial<MenuItem>) => void;
  onDeleteMenuItem: (id: string) => void;
  onToggleAvailability: (id: string) => void;
  onUpdateReviewStatus: (id: string, status: ReviewStatus) => void;
  onDeleteReview: (id: string) => void;
  onResetDemo: () => void;
  onToast: (message: string) => void;
}

export function AdminPage({
  isAuthed,
  onLogin,
  onLogout,
  onNavigate,
  menu,
  orders,
  reviews,
  customers,
  onUpdateOrderStatus,
  onAddMenuItem,
  onUpdateMenuItem,
  onDeleteMenuItem,
  onToggleAvailability,
  onUpdateReviewStatus,
  onDeleteReview,
  onResetDemo,
  onToast,
}: AdminPageProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState<AdminTab>('overview');
  const [orderFilter, setOrderFilter] = useState<'All' | OrderStatus>('All');
  const [orderSearch, setOrderSearch] = useState('');

  const [menuFilter, setMenuFilter] = useState<'All' | MenuCategory>('All');
  const [menuSearch, setMenuSearch] = useState('');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [menuModalOpen, setMenuModalOpen] = useState(false);
  const [confirmDeleteMenuId, setConfirmDeleteMenuId] = useState<string | null>(null);

  const [customerSearch, setCustomerSearch] = useState('');
  const [selectedCustomerKey, setSelectedCustomerKey] = useState<string | null>(null);

  const [reviewFilter, setReviewFilter] = useState<'All' | ReviewStatus>('All');
  const [confirmReset, setConfirmReset] = useState(false);

  // Dashboard metrics
  const metrics = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== 'Rejected');
    const todayValid = validOrders.filter((o) => isSameLocalDay(o.createdAt));
    const todayRevenue = todayValid.reduce((sum, o) => sum + o.total, 0);
    const totalRevenue = validOrders.reduce((sum, o) => sum + o.total, 0);
    const avgOrder =
      validOrders.length > 0 ? Math.round(totalRevenue / validOrders.length) : 0;
    const pendingCount = orders.filter((o) => o.status === 'Pending').length;
    const pendingReviews = reviews.filter((r) => r.status === 'Pending').length;

    // Top items
    const itemStats = new Map<string, { name: string; qty: number; revenue: number }>();
    for (const o of validOrders) {
      for (const item of o.items) {
        const cur = itemStats.get(item.name) ?? { name: item.name, qty: 0, revenue: 0 };
        cur.qty += item.quantity;
        cur.revenue += item.price * item.quantity;
        itemStats.set(item.name, cur);
      }
    }
    const topItems = Array.from(itemStats.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    return {
      todayRevenue,
      todayCount: todayValid.length,
      totalOrders: validOrders.length,
      totalRevenue,
      avgOrder,
      pendingCount,
      pendingReviews,
      topItems,
      availableCount: menu.filter((m) => m.available).length,
    };
  }, [orders, reviews, menu]);

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return orders.filter((o) => {
      if (orderFilter !== 'All' && o.status !== orderFilter) return false;
      if (q) {
        const hay = `${o.orderNumber} ${o.customerName} ${o.phone}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [orders, orderFilter, orderSearch]);

  const filteredMenu = useMemo(() => {
    const q = menuSearch.trim().toLowerCase();
    return menu.filter((m) => {
      if (menuFilter !== 'All' && m.category !== menuFilter) return false;
      if (q) {
        const hay = `${m.name} ${m.category} ${m.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [menu, menuFilter, menuSearch]);

  const filteredCustomers = useMemo(() => {
    const q = customerSearch.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter((c) =>
      `${c.name} ${c.phone} ${c.address}`.toLowerCase().includes(q)
    );
  }, [customers, customerSearch]);

  const selectedCustomer = customers.find((c) => c.key === selectedCustomerKey) ?? null;

  const filteredReviews = useMemo(() => {
    if (reviewFilter === 'All') return reviews;
    return reviews.filter((r) => r.status === reviewFilter);
  }, [reviews, reviewFilter]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (onLogin(password)) {
      setPassword('');
      onToast('Signed in to Admin Console');
    } else {
      setAuthError(`Incorrect password. Use demo password: ${BUSINESS.adminPassword}`);
    }
  };

  const getNextStatus = (status: OrderStatus): OrderStatus | null => {
    const idx = ORDER_FLOW.indexOf(status);
    if (idx === -1 || idx >= ORDER_FLOW.length - 1) return null;
    return ORDER_FLOW[idx + 1];
  };

  // Unauthenticated Login View
  if (!isAuthed) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-md flex-col justify-center px-4 py-14">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="mb-6 inline-flex items-center gap-1.5 self-start text-xs font-medium text-[#A3A09A] transition-colors hover:text-[#E69B2E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Storefront
        </button>

        <div className="rounded-2xl border border-white/10 bg-[#161619] p-6 sm:p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E69B2E]/30 bg-[#E69B2E]/12 text-[#E69B2E]">
            <Lock className="h-5 w-5" />
          </div>

          <h1 className="mt-5 font-display text-2xl font-semibold text-[#F5F3EF]">
            Admin Console
          </h1>
          <p className="mt-1.5 text-sm text-[#A3A09A]">
            Manage Zaiqa Darbar orders, menu items, customers, and guest reviews.
          </p>

          <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-medium text-[#A3A09A]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  autoComplete="current-password"
                  className="min-h-[44px] w-full rounded-lg border border-white/12 bg-[#111113] pr-11 pl-3.5 text-sm text-[#F5F3EF] placeholder:text-[#A3A09A]/50 focus:border-[#E69B2E] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-[#A3A09A] hover:text-[#F5F3EF]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <p className="mt-2 text-xs text-[#E69B2E]">
                Demo hint: password is{' '}
                <button
                  type="button"
                  onClick={() => setPassword(BUSINESS.adminPassword)}
                  className="font-mono-tabular underline underline-offset-2 hover:text-[#F0AC43]"
                >
                  {BUSINESS.adminPassword}
                </button>
              </p>
            </div>

            {authError && (
              <p
                className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300"
                role="alert"
              >
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#E69B2E] px-5 text-sm font-semibold text-[#111113] transition-colors hover:bg-[#F0AC43]"
            >
              Sign In to Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const NAV_TABS: { id: AdminTab; label: string; icon: typeof LayoutDashboard; count?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, count: metrics.pendingCount },
    { id: 'menu', label: 'Menu Items', icon: UtensilsCrossed, count: menu.length },
    { id: 'customers', label: 'Customers', icon: Users, count: customers.length },
    { id: 'reviews', label: 'Reviews', icon: MessageSquare, count: metrics.pendingReviews },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top admin bar */}
      <div className="flex flex-col gap-4 border-b border-white/8 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#E69B2E]">
            Store Management
            <span className="mx-2 text-white/25" aria-hidden="true">
              ·
            </span>
            {BUSINESS.city}
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-[#F5F3EF] sm:text-3xl">
            {BUSINESS.name} Admin
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {confirmReset ? (
            <div className="flex items-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-500/10 px-2.5 py-1.5 text-xs">
              <span className="text-rose-200">Reset seed data?</span>
              <button
                type="button"
                onClick={() => {
                  onResetDemo();
                  setConfirmReset(false);
                  onToast('Demo data restored');
                }}
                className="font-semibold text-rose-300 underline"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-[#A3A09A] hover:text-[#F5F3EF]"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/12 px-3 text-xs font-medium text-[#A3A09A] transition-colors hover:text-[#F5F3EF]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onLogout();
              onToast('Signed out');
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/12 px-3.5 text-xs font-medium text-[#F5F3EF] transition-colors hover:border-rose-400/50 hover:text-rose-300"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </div>

      {/* Layout: sidebar on desktop, scrollable tabs on mobile */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav
            className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible"
            aria-label="Admin sections"
          >
            {NAV_TABS.map(({ id, label, icon: Icon, count }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`flex min-h-[44px] shrink-0 items-center justify-between gap-3 whitespace-nowrap rounded-lg px-3.5 text-left text-sm font-medium transition-colors lg:w-full ${
                    active
                      ? 'bg-[#E69B2E]/14 text-[#E69B2E]'
                      : 'text-[#A3A09A] hover:bg-white/5 hover:text-[#F5F3EF]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    {label}
                  </span>
                  {typeof count === 'number' && count > 0 && (
                    <span
                      className={`font-mono-tabular text-[11px] font-semibold ${
                        id === 'orders' || id === 'reviews'
                          ? active
                            ? 'text-[#E69B2E]'
                            : 'text-[#F0C276]'
                          : 'text-[#A3A09A]'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Area */}
        <section className="min-w-0 lg:col-span-9">
          {/* OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-6">
              {/* KPI Grid */}
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
                <div className="rounded-xl border border-white/8 bg-[#161619] p-4 sm:p-5">
                  <p className="text-xs text-[#A3A09A]">Today’s Revenue</p>
                  <p className="font-mono-tabular mt-2 text-xl font-semibold text-[#E69B2E] sm:text-2xl">
                    {formatRs(metrics.todayRevenue)}
                  </p>
                  <p className="mt-1 text-[11px] text-[#A3A09A]">
                    {metrics.todayCount} order{metrics.todayCount === 1 ? '' : 's'} today
                  </p>
                </div>

                <div className="rounded-xl border border-white/8 bg-[#161619] p-4 sm:p-5">
                  <p className="text-xs text-[#A3A09A]">Total Orders</p>
                  <p className="font-mono-tabular mt-2 text-xl font-semibold text-[#F5F3EF] sm:text-2xl">
                    {metrics.totalOrders}
                  </p>
                  <p className="mt-1 text-[11px] text-[#A3A09A]">
                    {metrics.pendingCount} awaiting action
                  </p>
                </div>

                <div className="rounded-xl border border-white/8 bg-[#161619] p-4 sm:p-5">
                  <p className="text-xs text-[#A3A09A]">Avg Order Value</p>
                  <p className="font-mono-tabular mt-2 text-xl font-semibold text-[#F5F3EF] sm:text-2xl">
                    {formatRs(metrics.avgOrder)}
                  </p>
                  <p className="mt-1 text-[11px] text-[#A3A09A]">Across active orders</p>
                </div>

                <div className="rounded-xl border border-white/8 bg-[#161619] p-4 sm:p-5">
                  <p className="text-xs text-[#A3A09A]">Available Dishes</p>
                  <p className="font-mono-tabular mt-2 text-xl font-semibold text-[#F5F3EF] sm:text-2xl">
                    {metrics.availableCount} / {menu.length}
                  </p>
                  <p className="mt-1 text-[11px] text-[#A3A09A]">
                    {metrics.pendingReviews} reviews pending
                  </p>
                </div>
              </div>

              {/* Chart */}
              <SalesChart orders={orders} />

              {/* Bottom two-column grid */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Top Selling Items */}
                <div className="rounded-xl border border-white/8 bg-[#161619] p-5">
                  <h3 className="text-sm font-semibold text-[#F5F3EF]">Top Selling Dishes</h3>
                  {metrics.topItems.length === 0 ? (
                    <p className="mt-4 text-xs text-[#A3A09A]">No sales recorded yet.</p>
                  ) : (
                    <ul className="mt-4 divide-y divide-white/6">
                      {metrics.topItems.map((item, i) => (
                        <li
                          key={item.name}
                          className="flex items-center justify-between gap-3 py-2.5 text-sm"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="font-mono-tabular text-xs text-[#A3A09A]">
                              0{i + 1}
                            </span>
                            <span className="truncate font-medium text-[#F5F3EF]">
                              {item.name}
                            </span>
                          </div>
                          <div className="shrink-0 text-right">
                            <p className="font-mono-tabular text-xs font-semibold text-[#E69B2E]">
                              {formatRs(item.revenue)}
                            </p>
                            <p className="font-mono-tabular text-[11px] text-[#A3A09A]">
                              {item.qty} sold
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Quick Pending Orders */}
                <div className="rounded-xl border border-white/8 bg-[#161619] p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-[#F5F3EF]">
                      Pending Orders Queue
                    </h3>
                    <button
                      type="button"
                      onClick={() => setTab('orders')}
                      className="text-xs font-medium text-[#E69B2E] hover:text-[#F0AC43]"
                    >
                      View all
                    </button>
                  </div>

                  {orders.filter((o) => o.status === 'Pending').length === 0 ? (
                    <p className="mt-6 text-xs text-[#A3A09A]">
                      All caught up — no pending orders right now.
                    </p>
                  ) : (
                    <ul className="mt-4 space-y-3">
                      {orders
                        .filter((o) => o.status === 'Pending')
                        .slice(0, 4)
                        .map((ord) => (
                          <li
                            key={ord.id}
                            className="rounded-lg border border-white/8 bg-[#111113] p-3.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-mono-tabular text-xs font-semibold text-[#E69B2E]">
                                {ord.orderNumber}
                              </p>
                              <p className="font-mono-tabular text-xs font-semibold text-[#F5F3EF]">
                                {formatRs(ord.total)}
                              </p>
                            </div>
                            <p className="mt-1 text-sm font-medium text-[#F5F3EF]">
                              {ord.customerName}
                            </p>
                            <p className="text-xs text-[#A3A09A]">
                              {ord.orderType} · {ord.items.reduce((s, i) => s + i.quantity, 0)}{' '}
                              items
                            </p>
                            <div className="mt-3 flex gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  onUpdateOrderStatus(ord.id, 'Accepted');
                                  onToast(`${ord.orderNumber} accepted`);
                                }}
                                className="inline-flex min-h-[34px] flex-1 items-center justify-center gap-1 rounded-md bg-emerald-500/20 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/30"
                              >
                                <Check className="h-3.5 w-3.5" />
                                Accept
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onUpdateOrderStatus(ord.id, 'Rejected');
                                  onToast(`${ord.orderNumber} rejected`);
                                }}
                                className="inline-flex min-h-[34px] flex-1 items-center justify-center gap-1 rounded-md bg-rose-500/15 text-xs font-semibold text-rose-300 hover:bg-rose-500/25"
                              >
                                <X className="h-3.5 w-3.5" />
                                Reject
                              </button>
                            </div>
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ORDERS */}
          {tab === 'orders' && (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A3A09A]" />
                  <input
                    type="search"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search order #, customer, phone..."
                    className="min-h-[42px] w-full rounded-lg border border-white/12 bg-[#161619] pr-3 pl-9 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
                {(['All', ...ORDER_FLOW, 'Rejected'] as const).map((status) => {
                  const active = orderFilter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setOrderFilter(status)}
                      className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#E69B2E] font-semibold text-[#111113]'
                          : 'border border-white/8 bg-[#161619] text-[#A3A09A] hover:text-[#F5F3EF]'
                      }`}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>

              {filteredOrders.length === 0 ? (
                <div className="rounded-xl border border-white/8 bg-[#161619] p-10 text-center text-sm text-[#A3A09A]">
                  No orders found for this filter.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredOrders.map((ord) => {
                    const nextStatus = getNextStatus(ord.status);
                    return (
                      <article
                        key={ord.id}
                        className="rounded-xl border border-white/8 bg-[#161619] p-5"
                      >
                        <div className="flex flex-col gap-3 border-b border-white/8 pb-4 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="font-mono-tabular text-sm font-semibold text-[#E69B2E]">
                                {ord.orderNumber}
                              </span>
                              <span
                                className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-semibold ${
                                  STATUS_STYLE[ord.status]
                                }`}
                              >
                                {ord.status}
                              </span>
                              <span className="text-xs text-[#A3A09A]">
                                {formatDateTime(ord.createdAt)}
                              </span>
                            </div>
                            <p className="mt-1.5 text-base font-semibold text-[#F5F3EF]">
                              {ord.customerName}
                              <span className="ml-2 font-mono-tabular text-xs font-normal text-[#A3A09A]">
                                {ord.phone}
                              </span>
                            </p>
                            <p className="mt-0.5 text-xs text-[#A3A09A]">
                              {ord.orderType} · {ord.address}
                            </p>
                          </div>

                          <div className="sm:text-right">
                            <p className="font-mono-tabular text-lg font-semibold text-[#F5F3EF]">
                              {formatRs(ord.total)}
                            </p>
                            <p className="text-xs text-[#A3A09A]">
                              {ord.paymentMethod}
                              {ord.cardLast4 ? ` (••${ord.cardLast4})` : ''}
                            </p>
                          </div>
                        </div>

                        <ul className="mt-3 space-y-1 text-xs text-[#A3A09A]">
                          {ord.items.map((item) => (
                            <li
                              key={`${ord.id}-${item.menuItemId}`}
                              className="flex justify-between gap-2"
                            >
                              <span>
                                {item.quantity}× {item.name}
                              </span>
                              <span className="font-mono-tabular text-[#F5F3EF]/85">
                                {formatRs(item.price * item.quantity)}
                              </span>
                            </li>
                          ))}
                        </ul>

                        {ord.notes && (
                          <p className="mt-3 rounded-lg bg-[#111113] px-3 py-2 text-xs text-[#A3A09A]">
                            Note: {ord.notes}
                          </p>
                        )}

                        {/* Actions */}
                        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/8 pt-4">
                          {ord.status === 'Pending' && (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  onUpdateOrderStatus(ord.id, 'Accepted');
                                  onToast(`${ord.orderNumber} accepted`);
                                }}
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-emerald-500/20 px-3.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/30"
                              >
                                <Check className="h-3.5 w-3.5" />
                                Accept Order
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onUpdateOrderStatus(ord.id, 'Rejected');
                                  onToast(`${ord.orderNumber} rejected`);
                                }}
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-rose-500/15 px-3.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/25"
                              >
                                <X className="h-3.5 w-3.5" />
                                Reject
                              </button>
                            </>
                          )}

                          {nextStatus && ord.status !== 'Pending' && (
                            <button
                              type="button"
                              onClick={() => {
                                onUpdateOrderStatus(ord.id, nextStatus);
                                onToast(`${ord.orderNumber} moved to ${nextStatus}`);
                              }}
                              className="inline-flex min-h-[38px] items-center rounded-lg bg-[#E69B2E] px-3.5 text-xs font-semibold text-[#111113] hover:bg-[#F0AC43]"
                            >
                              Mark {nextStatus}
                            </button>
                          )}

                          <select
                            value={ord.status}
                            onChange={(e) => {
                              const s = e.target.value as OrderStatus;
                              onUpdateOrderStatus(ord.id, s);
                              onToast(`${ord.orderNumber} set to ${s}`);
                            }}
                            aria-label={`Change status for ${ord.orderNumber}`}
                            className="ml-auto min-h-[38px] rounded-lg border border-white/12 bg-[#111113] px-3 text-xs text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
                          >
                            {[...ORDER_FLOW, 'Rejected'].map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* MENU CRUD */}
          {tab === 'menu' && (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A3A09A]" />
                  <input
                    type="search"
                    value={menuSearch}
                    onChange={(e) => setMenuSearch(e.target.value)}
                    placeholder="Search dishes..."
                    className="min-h-[42px] w-full rounded-lg border border-white/12 bg-[#161619] pr-3 pl-9 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
                  />
                </div>

                <select
                  value={menuFilter}
                  onChange={(e) => setMenuFilter(e.target.value as 'All' | MenuCategory)}
                  className="min-h-[42px] rounded-lg border border-white/12 bg-[#161619] px-3 text-xs text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
                >
                  <option value="All">All Categories</option>
                  {MENU_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => {
                    setEditingItem(null);
                    setMenuModalOpen(true);
                  }}
                  className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#E69B2E] px-4 text-xs font-semibold text-[#111113] hover:bg-[#F0AC43]"
                >
                  <Plus className="h-4 w-4" />
                  Add Dish
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-white/8 bg-[#161619]">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/8 text-xs font-medium text-[#A3A09A]">
                      <th className="px-4 py-3">Dish</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3 text-right">Price</th>
                      <th className="px-4 py-3">Availability</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/6">
                    {filteredMenu.map((item) => (
                      <tr key={item.id} className="transition-colors hover:bg-white/[0.02]">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <DishImage
                              src={item.image}
                              alt={item.name}
                              className="h-11 w-14 shrink-0 rounded-md"
                              imagePosition={item.imagePosition}
                            />
                            <div className="min-w-0">
                              <p className="truncate font-medium text-[#F5F3EF]">{item.name}</p>
                              <p className="text-[11px] text-[#A3A09A]">
                                {item.spiceLevel === 'None' ? 'Mild / Classic' : `${item.spiceLevel} Spice`}
                                {item.featured ? ' · Featured' : ''}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-[#A3A09A]">{item.category}</td>
                        <td className="font-mono-tabular px-4 py-3 text-right text-sm font-medium text-[#F5F3EF]">
                          {formatRs(item.price)}
                        </td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => {
                              onToggleAvailability(item.id);
                              onToast(
                                `${item.name} marked ${
                                  item.available ? 'unavailable' : 'available'
                                }`
                              );
                            }}
                            className={`inline-flex min-h-[32px] items-center rounded border px-2.5 text-[11px] font-semibold transition-colors ${
                              item.available
                                ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/20'
                                : 'border-rose-400/30 bg-rose-400/10 text-rose-300 hover:bg-rose-400/20'
                            }`}
                          >
                            {item.available ? 'Available' : 'Sold Out'}
                          </button>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingItem(item);
                                setMenuModalOpen(true);
                              }}
                              className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-white/10 text-[#F5F3EF] hover:border-[#E69B2E]/50 hover:text-[#E69B2E]"
                              aria-label={`Edit ${item.name}`}
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>

                            {confirmDeleteMenuId === item.id ? (
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteMenuItem(item.id);
                                  setConfirmDeleteMenuId(null);
                                  onToast(`${item.name} deleted`);
                                }}
                                className="min-h-[34px] rounded-lg bg-rose-500/25 px-2.5 text-[11px] font-semibold text-rose-200"
                              >
                                Confirm
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteMenuId(item.id)}
                                className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-white/10 text-[#A3A09A] hover:border-rose-400/40 hover:text-rose-300"
                                aria-label={`Delete ${item.name}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* CUSTOMERS */}
          {tab === 'customers' && (
            <div className="space-y-5">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A3A09A]" />
                <input
                  type="search"
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  placeholder="Search customer name, phone, or address..."
                  className="min-h-[42px] w-full rounded-lg border border-white/12 bg-[#161619] pr-3 pl-9 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
                />
              </div>

              <div className="overflow-x-auto rounded-xl border border-white/8 bg-[#161619]">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/8 text-xs font-medium text-[#A3A09A]">
                      <th className="px-4 py-3">Customer</th>
                      <th className="px-4 py-3">Phone</th>
                      <th className="px-4 py-3 text-right">Orders</th>
                      <th className="px-4 py-3 text-right">Total Spent</th>
                      <th className="px-4 py-3 text-right">Last Order</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/6">
                    {filteredCustomers.map((cust) => {
                      const isSelected = selectedCustomerKey === cust.key;
                      return (
                        <tr
                          key={cust.key}
                          onClick={() =>
                            setSelectedCustomerKey(isSelected ? null : cust.key)
                          }
                          className={`cursor-pointer transition-colors ${
                            isSelected ? 'bg-[#E69B2E]/10' : 'hover:bg-white/[0.03]'
                          }`}
                        >
                          <td className="px-4 py-3.5">
                            <p className="font-medium text-[#F5F3EF]">{cust.name}</p>
                            <p className="max-w-[220px] truncate text-xs text-[#A3A09A]">
                              {cust.address}
                            </p>
                          </td>
                          <td className="font-mono-tabular px-4 py-3.5 text-xs text-[#A3A09A]">
                            {cust.phone}
                          </td>
                          <td className="font-mono-tabular px-4 py-3.5 text-right text-sm text-[#F5F3EF]">
                            {cust.totalOrders}
                          </td>
                          <td className="font-mono-tabular px-4 py-3.5 text-right text-sm font-semibold text-[#E69B2E]">
                            {formatRs(cust.totalSpent)}
                          </td>
                          <td className="px-4 py-3.5 text-right text-xs text-[#A3A09A]">
                            {formatShortDate(cust.lastOrderAt)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {selectedCustomer && (
                <div className="rounded-xl border border-white/10 bg-[#161619] p-5">
                  <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-3">
                    <div>
                      <p className="text-xs text-[#E69B2E]">Order History</p>
                      <h3 className="mt-0.5 font-display text-xl font-semibold text-[#F5F3EF]">
                        {selectedCustomer.name}
                      </h3>
                      <p className="text-xs text-[#A3A09A]">
                        {selectedCustomer.phone} · {selectedCustomer.address}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCustomerKey(null)}
                      className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded text-[#A3A09A] hover:text-[#F5F3EF]"
                      aria-label="Close customer history"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <ul className="mt-3 divide-y divide-white/6">
                    {selectedCustomer.orders.map((ord) => (
                      <li key={ord.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-sm font-medium text-[#F5F3EF]">
                            <span className="font-mono-tabular text-[#E69B2E]">
                              {ord.orderNumber}
                            </span>{' '}
                            · {ord.status}
                          </p>
                          <p className="text-xs text-[#A3A09A]">
                            {ord.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                          </p>
                        </div>
                        <div className="sm:text-right">
                          <p className="font-mono-tabular text-sm font-semibold text-[#F5F3EF]">
                            {formatRs(ord.total)}
                          </p>
                          <p className="text-[11px] text-[#A3A09A]">
                            {formatDateTime(ord.createdAt)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* REVIEWS */}
          {tab === 'reviews' && (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Approved', 'Pending', 'Hidden'] as const).map((status) => {
                  const active = reviewFilter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setReviewFilter(status)}
                      className={`min-h-[38px] rounded-lg px-3.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#E69B2E] font-semibold text-[#111113]'
                          : 'border border-white/8 bg-[#161619] text-[#A3A09A] hover:text-[#F5F3EF]'
                      }`}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>

              {filteredReviews.length === 0 ? (
                <div className="rounded-xl border border-white/8 bg-[#161619] p-10 text-center text-sm text-[#A3A09A]">
                  No reviews in this view.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredReviews.map((rev) => (
                    <article
                      key={rev.id}
                      className="rounded-xl border border-white/8 bg-[#161619] p-5"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-semibold text-[#F5F3EF]">
                              {rev.customerName}
                            </p>
                            <span
                              className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${
                                REVIEW_STYLE[rev.status]
                              }`}
                            >
                              {rev.status}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#A3A09A]">
                            {rev.dishOrdered} · {formatShortDate(rev.createdAt)}
                          </p>
                        </div>

                        <div className="flex items-center gap-0.5 text-[#E69B2E]">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3.5 w-3.5 ${
                                i < rev.rating ? 'fill-[#E69B2E]' : 'text-white/15'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#F5F3EF]/90">
                        “{rev.comment}”
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2 border-t border-white/8 pt-3">
                        {rev.status !== 'Approved' && (
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateReviewStatus(rev.id, 'Approved');
                              onToast('Review approved and published');
                            }}
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-emerald-500/20 px-3 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/30"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Approve
                          </button>
                        )}
                        {rev.status !== 'Hidden' && (
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateReviewStatus(rev.id, 'Hidden');
                              onToast('Review hidden from storefront');
                            }}
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/12 px-3 text-xs font-medium text-[#A3A09A] hover:text-[#F5F3EF]"
                          >
                            <EyeOff className="h-3.5 w-3.5" />
                            Hide
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteReview(rev.id);
                            onToast('Review deleted');
                          }}
                          className="ml-auto inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs font-medium text-rose-300 hover:bg-rose-500/15"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {menuModalOpen && (
        <MenuModal
          initialItem={editingItem}
          onClose={() => {
            setMenuModalOpen(false);
            setEditingItem(null);
          }}
          onSave={(data, existingId) => {
            if (existingId) {
              onUpdateMenuItem(existingId, data);
              onToast(`Updated ${data.name}`);
            } else {
              onAddMenuItem(data);
              onToast(`Added ${data.name} to menu`);
            }
            setMenuModalOpen(false);
            setEditingItem(null);
          }}
        />
      )}
    </div>
  );
}
