export type MenuCategory =
  | 'Karahi & Handi'
  | 'BBQ & Tandoor'
  | 'Biryani & Rice'
  | 'Traditional Classics'
  | 'Breads & Sides'
  | 'Desserts & Drinks';

export type SpiceLevel = 'Mild' | 'Medium' | 'Hot' | 'None';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  image: string;
  imagePosition?: string;
  spiceLevel: SpiceLevel;
  available: boolean;
  featured?: boolean;
  isVeg?: boolean;
  servingSize?: string;
}

export interface CartItem {
  menuItemId: string;
  quantity: number;
}

export type OrderStatus =
  | 'Pending'
  | 'Accepted'
  | 'Preparing'
  | 'Ready / Dispatched'
  | 'Completed'
  | 'Rejected';

export type OrderType = 'Delivery' | 'Takeaway';
export type PaymentMethod = 'Cash on Delivery' | 'Demo Card';

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  orderType: OrderType;
  paymentMethod: PaymentMethod;
  cardLast4?: string;
  notes: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  createdAt: string; // ISO string
}

export type ReviewStatus = 'Approved' | 'Pending' | 'Hidden';

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  dishOrdered: string;
  status: ReviewStatus;
  createdAt: string; // ISO string
}

export interface CustomerSummary {
  key: string;
  name: string;
  phone: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderAt: string;
  orders: Order[];
}

export type RoutePath = 'home' | 'menu' | 'about' | 'contact' | 'admin';
