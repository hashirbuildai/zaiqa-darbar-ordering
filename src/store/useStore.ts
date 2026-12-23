import { useCallback, useEffect, useMemo, useState } from 'react';
import { BUSINESS, SEED_MENU, SEED_ORDERS, SEED_REVIEWS } from '../data/seed';
import type {
  CartItem,
  CustomerSummary,
  MenuItem,
  Order,
  OrderStatus,
  OrderType,
  PaymentMethod,
  Review,
  ReviewStatus,
} from '../types';

const KEYS = {
  menu: 'zaiqa_darbar_menu_v1',
  orders: 'zaiqa_darbar_orders_v1',
  reviews: 'zaiqa_darbar_reviews_v1',
  cart: 'zaiqa_darbar_cart_v1',
  adminAuth: 'zaiqa_darbar_admin_auth_v1',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues in demo mode
  }
}

export interface PlaceOrderInput {
  customerName: string;
  phone: string;
  address: string;
  orderType: OrderType;
  paymentMethod: PaymentMethod;
  cardLast4?: string;
  notes: string;
}

export function useStore() {
  const [menu, setMenu] = useState<MenuItem[]>(() => readJson(KEYS.menu, SEED_MENU));
  const [orders, setOrders] = useState<Order[]>(() => readJson(KEYS.orders, SEED_ORDERS));
  const [reviews, setReviews] = useState<Review[]>(() => readJson(KEYS.reviews, SEED_REVIEWS));
  const [cart, setCart] = useState<CartItem[]>(() => readJson(KEYS.cart, []));
  const [isAdminAuthed, setIsAdminAuthed] = useState<boolean>(() =>
    readJson(KEYS.adminAuth, false)
  );

  // Persist changes to localStorage
  useEffect(() => writeJson(KEYS.menu, menu), [menu]);
  useEffect(() => writeJson(KEYS.orders, orders), [orders]);
  useEffect(() => writeJson(KEYS.reviews, reviews), [reviews]);
  useEffect(() => writeJson(KEYS.cart, cart), [cart]);
  useEffect(() => writeJson(KEYS.adminAuth, isAdminAuthed), [isAdminAuthed]);

  // Cart derived details
  const cartDetailed = useMemo(() => {
    return cart
      .map((entry) => {
        const item = menu.find((m) => m.id === entry.menuItemId);
        if (!item) return null;
        return { item, quantity: entry.quantity, lineTotal: item.price * entry.quantity };
      })
      .filter((x): x is { item: MenuItem; quantity: number; lineTotal: number } => x !== null);
  }, [cart, menu]);

  const cartCount = useMemo(
    () => cartDetailed.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartDetailed]
  );

  const cartSubtotal = useMemo(
    () => cartDetailed.reduce((sum, entry) => sum + entry.lineTotal, 0),
    [cartDetailed]
  );

  const addToCart = useCallback(
    (menuItemId: string) => {
      const target = menu.find((m) => m.id === menuItemId);
      if (!target || !target.available) return;
      setCart((prev) => {
        const existing = prev.find((c) => c.menuItemId === menuItemId);
        if (existing) {
          return prev.map((c) =>
            c.menuItemId === menuItemId ? { ...c, quantity: c.quantity + 1 } : c
          );
        }
        return [...prev, { menuItemId, quantity: 1 }];
      });
    },
    [menu]
  );

  const updateCartQty = useCallback((menuItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.menuItemId === menuItemId ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((menuItemId: string) => {
    setCart((prev) => prev.filter((c) => c.menuItemId !== menuItemId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  // Orders
  const placeOrder = useCallback(
    (input: PlaceOrderInput): Order => {
      const nextNum =
        orders.reduce((max, ord) => {
          const match = ord.orderNumber.match(/\d+/);
          const n = match ? parseInt(match[0], 10) : 1000;
          return Math.max(max, n);
        }, 1000) + 1;

      const items = cartDetailed.map((entry) => ({
        menuItemId: entry.item.id,
        name: entry.item.name,
        price: entry.item.price,
        quantity: entry.quantity,
      }));

      const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const deliveryFee =
        input.orderType === 'Takeaway' || subtotal >= BUSINESS.freeDeliveryThreshold
          ? 0
          : BUSINESS.deliveryFee;

      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        orderNumber: `#ZD-${nextNum}`,
        customerName: input.customerName.trim(),
        phone: input.phone.trim(),
        address:
          input.orderType === 'Takeaway'
            ? 'Takeaway — Gulberg III Branch'
            : input.address.trim(),
        orderType: input.orderType,
        paymentMethod: input.paymentMethod,
        cardLast4: input.paymentMethod === 'Demo Card' ? input.cardLast4 || '4242' : undefined,
        notes: input.notes.trim(),
        items,
        subtotal,
        deliveryFee,
        total: subtotal + deliveryFee,
        status: 'Pending',
        createdAt: new Date().toISOString(),
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      return newOrder;
    },
    [cartDetailed, orders]
  );

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  }, []);

  // Menu CRUD
  const addMenuItem = useCallback((item: Omit<MenuItem, 'id'>) => {
    const newItem: MenuItem = {
      ...item,
      id: `m-${Date.now()}`,
    };
    setMenu((prev) => [newItem, ...prev]);
    return newItem;
  }, []);

  const updateMenuItem = useCallback((id: string, patch: Partial<MenuItem>) => {
    setMenu((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  }, []);

  const deleteMenuItem = useCallback((id: string) => {
    setMenu((prev) => prev.filter((m) => m.id !== id));
    setCart((prev) => prev.filter((c) => c.menuItemId !== id));
  }, []);

  const toggleMenuAvailability = useCallback((id: string) => {
    setMenu((prev) =>
      prev.map((m) => (m.id === id ? { ...m, available: !m.available } : m))
    );
  }, []);

  // Reviews
  const addReview = useCallback(
    (input: { customerName: string; rating: number; comment: string; dishOrdered: string }) => {
      const review: Review = {
        id: `rev-${Date.now()}`,
        customerName: input.customerName.trim(),
        rating: input.rating,
        comment: input.comment.trim(),
        dishOrdered: input.dishOrdered.trim() || 'House Selection',
        status: 'Pending',
        createdAt: new Date().toISOString(),
      };
      setReviews((prev) => [review, ...prev]);
      return review;
    },
    []
  );

  const updateReviewStatus = useCallback((id: string, status: ReviewStatus) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  }, []);

  const deleteReview = useCallback((id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  }, []);

  // Customers derived dynamically from orders
  const customers = useMemo<CustomerSummary[]>(() => {
    const map = new Map<string, CustomerSummary>();
    for (const order of orders) {
      const normalizedPhone = order.phone.replace(/\D/g, '') || order.customerName.toLowerCase();
      const existing = map.get(normalizedPhone);
      const validSpend = order.status === 'Rejected' ? 0 : order.total;
      if (existing) {
        existing.totalOrders += 1;
        existing.totalSpent += validSpend;
        existing.orders.push(order);
        if (new Date(order.createdAt) > new Date(existing.lastOrderAt)) {
          existing.lastOrderAt = order.createdAt;
          existing.name = order.customerName;
          if (order.orderType === 'Delivery' && order.address) {
            existing.address = order.address;
          }
        }
      } else {
        map.set(normalizedPhone, {
          key: normalizedPhone,
          name: order.customerName,
          phone: order.phone,
          address: order.address,
          totalOrders: 1,
          totalSpent: validSpend,
          lastOrderAt: order.createdAt,
          orders: [order],
        });
      }
    }
    return Array.from(map.values()).sort(
      (a, b) => new Date(b.lastOrderAt).getTime() - new Date(a.lastOrderAt).getTime()
    );
  }, [orders]);

  // Auth
  const loginAdmin = useCallback((password: string): boolean => {
    if (password.trim() === BUSINESS.adminPassword) {
      setIsAdminAuthed(true);
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthed(false);
  }, []);

  const resetDemoData = useCallback(() => {
    setMenu(SEED_MENU);
    setOrders(SEED_ORDERS);
    setReviews(SEED_REVIEWS);
    setCart([]);
  }, []);

  return {
    menu,
    orders,
    reviews,
    customers,
    cart,
    cartDetailed,
    cartCount,
    cartSubtotal,
    isAdminAuthed,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    placeOrder,
    updateOrderStatus,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    toggleMenuAvailability,
    addReview,
    updateReviewStatus,
    deleteReview,
    loginAdmin,
    logoutAdmin,
    resetDemoData,
  };
}
