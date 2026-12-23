import type { MenuCategory, MenuItem, Order, Review } from '../types';

export const BUSINESS = {
  name: 'Zaiqa Darbar',
  fullName: 'Zaiqa Darbar Restaurant',
  city: 'Lahore',
  address: '12-B Main Boulevard Gulberg III, Lahore',
  hours: '12:00 PM – 12:00 AM daily',
  whatsappDisplay: '+92 300 1234567',
  whatsappNumber: '923001234567',
  email: 'orders@zaiqadarbar.pk',
  deliveryFee: 200,
  freeDeliveryThreshold: 3500,
  avgDeliveryTime: '35–45 min',
  demoBadge: 'Demo — Plan 2 Online Ordering Rs 3,000/month',
  adminPassword: 'admin123',
};

export const PHOTO_ASSETS = {
  feast: '/src/assets/images/hero_pakistani_feast_1797997521862.jpg',
  karahi: '/src/assets/images/dish_chicken_karahi_1797997522000.jpg',
  biryani: '/src/assets/images/dish_mutton_biryani_1797997521826.jpg',
  bbq: '/src/assets/images/dish_bbq_platter_1797997521950.jpg',
  nihari: '/src/assets/images/dish_beef_nihari_1797997523188.jpg',
  dessert: '/src/assets/images/dish_gulab_chai_1797997522498.jpg',
} as const;

export const PHOTO_PRESET_OPTIONS = [
  { label: 'Lahori Karahi', value: PHOTO_ASSETS.karahi },
  { label: 'Dum Biryani', value: PHOTO_ASSETS.biryani },
  { label: 'Charcoal BBQ Platter', value: PHOTO_ASSETS.bbq },
  { label: 'Nalli Nihari & Naan', value: PHOTO_ASSETS.nihari },
  { label: 'Gulab Jamun & Chai', value: PHOTO_ASSETS.dessert },
  { label: 'Royal Dastarkhwan Feast', value: PHOTO_ASSETS.feast },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  'Karahi & Handi',
  'BBQ & Tandoor',
  'Biryani & Rice',
  'Traditional Classics',
  'Breads & Sides',
  'Desserts & Drinks',
];

export const SEED_MENU: MenuItem[] = [
  // Karahi & Handi (4)
  {
    id: 'm-1',
    name: 'Lahori Chicken Karahi',
    category: 'Karahi & Handi',
    description:
      'Half or full wok-tossed organic chicken in vine-ripened tomatoes, crushed black pepper, ginger juliennes, and fresh green chilies.',
    price: 2150,
    image: PHOTO_ASSETS.karahi,
    spiceLevel: 'Medium',
    available: true,
    featured: true,
    servingSize: 'Serves 2–3',
  },
  {
    id: 'm-2',
    name: 'Peshawari Mutton Karahi',
    category: 'Karahi & Handi',
    description:
      'Tender bone-in mutton simmered over high flame in pure desi ghee with minimal rock salt, tomatoes, and charred chilies.',
    price: 3850,
    image: PHOTO_ASSETS.karahi,
    imagePosition: 'object-[60%_45%] scale-105',
    spiceLevel: 'Medium',
    available: true,
    featured: true,
    servingSize: 'Serves 3',
  },
  {
    id: 'm-3',
    name: 'Makhni Boneless Handi',
    category: 'Karahi & Handi',
    description:
      'Char-grilled boneless chicken folded into velvety cashew-butter gravy finished with fresh cream and roasted kasuri methi.',
    price: 2290,
    image: PHOTO_ASSETS.feast,
    imagePosition: 'object-[48%_52%] scale-125',
    spiceLevel: 'Mild',
    available: true,
    servingSize: 'Serves 2–3',
  },
  {
    id: 'm-4',
    name: 'Paneer Reshmi Handi',
    category: 'Karahi & Handi',
    description:
      'House-pressed cottage cheese cubes simmered in aromatic white pepper, cream, and lightly spiced onion-tomato reduction.',
    price: 1650,
    image: PHOTO_ASSETS.karahi,
    imagePosition: 'object-[38%_62%] scale-110',
    spiceLevel: 'Mild',
    available: true,
    isVeg: true,
    servingSize: 'Serves 2',
  },

  // BBQ & Tandoor (4)
  {
    id: 'm-5',
    name: 'Darbar Royal BBQ Platter',
    category: 'BBQ & Tandoor',
    description:
      'Signature charcoal platter featuring Chicken Tikka, Malai Boti skewers, Beef Seekh Kebabs, charred lemon, and mint raita.',
    price: 3450,
    image: PHOTO_ASSETS.bbq,
    spiceLevel: 'Medium',
    available: true,
    featured: true,
    servingSize: 'Serves 3–4',
  },
  {
    id: 'm-6',
    name: 'Charcoal Chicken Tikka',
    category: 'BBQ & Tandoor',
    description:
      'Quarter chicken marinated overnight in hung yogurt, Kashmiri chili, and roasted cumin, slow-grilled over glowing coals.',
    price: 680,
    image: PHOTO_ASSETS.bbq,
    imagePosition: 'object-[22%_58%] scale-125',
    spiceLevel: 'Hot',
    available: true,
    servingSize: '1 Quarter',
  },
  {
    id: 'm-7',
    name: 'Reshmi Malai Boti',
    category: 'BBQ & Tandoor',
    description:
      'Melt-in-mouth chicken thigh skewers steeped in malai cream, cardamom, and green papaya for unmistakable smoky tenderness.',
    price: 1180,
    image: PHOTO_ASSETS.bbq,
    imagePosition: 'object-[46%_54%] scale-125',
    spiceLevel: 'Mild',
    available: true,
    featured: true,
    servingSize: '8 Pieces',
  },
  {
    id: 'm-8',
    name: 'Lahori Beef Seekh Kebab',
    category: 'BBQ & Tandoor',
    description:
      'Hand-minced spiced beef skewers laced with fresh coriander, crushed pomegranate seed, and caramelized shallots.',
    price: 990,
    image: PHOTO_ASSETS.feast,
    imagePosition: 'object-[84%_74%] scale-125',
    spiceLevel: 'Hot',
    available: true,
    servingSize: '4 Skewers',
  },

  // Biryani & Rice (3)
  {
    id: 'm-9',
    name: 'Royal Mutton Dum Biryani',
    category: 'Biryani & Rice',
    description:
      'Aged long-grain basmati sealed in clay handi with tender mutton, saffron milk, golden fried onions, and fresh mint.',
    price: 1650,
    image: PHOTO_ASSETS.biryani,
    spiceLevel: 'Medium',
    available: true,
    featured: true,
    servingSize: 'Serves 1–2',
  },
  {
    id: 'm-10',
    name: 'Sindhi Chicken Biryani',
    category: 'Biryani & Rice',
    description:
      'Fragrant layered biryani with spiced bone-in chicken, heirloom potatoes, dried plums (alu bukhara), and green chilies.',
    price: 1150,
    image: PHOTO_ASSETS.feast,
    imagePosition: 'object-[73%_27%] scale-125',
    spiceLevel: 'Hot',
    available: true,
    servingSize: 'Serves 1–2',
  },
  {
    id: 'm-11',
    name: 'Kabuli Chicken Pulao',
    category: 'Biryani & Rice',
    description:
      'Subtle aromatic yakhni rice crowned with caramelized carrots, sweet golden raisins, and roasted almond slivers.',
    price: 1290,
    image: PHOTO_ASSETS.biryani,
    imagePosition: 'object-[55%_44%] scale-115',
    spiceLevel: 'Mild',
    available: true,
    servingSize: 'Serves 1–2',
  },

  // Traditional Classics (3)
  {
    id: 'm-12',
    name: 'Beef Nalli Nihari',
    category: 'Traditional Classics',
    description:
      'Overnight slow-braised beef shank with prized marrow bone in glossy nutmeg-mace gravy, served with fresh ginger and lime.',
    price: 1590,
    image: PHOTO_ASSETS.nihari,
    imagePosition: 'object-[34%_56%] scale-105',
    spiceLevel: 'Medium',
    available: true,
    featured: true,
    servingSize: 'Serves 1–2',
  },
  {
    id: 'm-13',
    name: 'Shahi Beef Haleem',
    category: 'Traditional Classics',
    description:
      'Eight-hour pounded wheat, lentils, and shredded beef topped with crispy birista onions, ginger, lemon, and chat masala.',
    price: 890,
    image: PHOTO_ASSETS.nihari,
    imagePosition: 'object-[36%_66%] scale-120',
    spiceLevel: 'Medium',
    available: true,
    servingSize: 'Serves 1–2',
  },
  {
    id: 'm-14',
    name: 'Lahori Dal Makhni',
    category: 'Traditional Classics',
    description:
      'Whole black urad lentils slow-cooked overnight over dying embers with cultured butter, tomato puree, and smoked garlic.',
    price: 980,
    image: PHOTO_ASSETS.nihari,
    imagePosition: 'object-[30%_50%] scale-115',
    spiceLevel: 'Mild',
    available: true,
    isVeg: true,
    servingSize: 'Serves 2',
  },

  // Breads & Sides (4)
  {
    id: 'm-15',
    name: 'Garlic Butter Naan',
    category: 'Breads & Sides',
    description:
      'Blistered tandoor sourdough naan brushed generously with roasted garlic butter and scattered fresh cilantro leaves.',
    price: 180,
    image: PHOTO_ASSETS.feast,
    imagePosition: 'object-[14%_72%] scale-125',
    spiceLevel: 'None',
    available: true,
    isVeg: true,
    servingSize: '1 Piece',
  },
  {
    id: 'm-16',
    name: 'Sesame Roghni Naan',
    category: 'Breads & Sides',
    description:
      'Plush golden flatbread enriched with milk and ghee, dimpled by hand and finished with toasted white sesame seeds.',
    price: 160,
    image: PHOTO_ASSETS.nihari,
    imagePosition: 'object-[88%_34%] scale-135',
    spiceLevel: 'None',
    available: true,
    isVeg: true,
    servingSize: '1 Piece',
  },
  {
    id: 'm-17',
    name: 'Mint Podina Raita',
    category: 'Breads & Sides',
    description:
      'Chilled thick farm yogurt whisked with garden mint, green chili, roasted cumin powder, and crushed coriander.',
    price: 220,
    image: PHOTO_ASSETS.biryani,
    imagePosition: 'object-[10%_82%] scale-150',
    spiceLevel: 'Mild',
    available: true,
    isVeg: true,
    servingSize: '1 Bowl',
  },
  {
    id: 'm-18',
    name: 'Kachumber Fresh Salad',
    category: 'Breads & Sides',
    description:
      'Crisp diced cucumber, heirloom tomato, red onion, and green chili tossed with fresh lime juice and rock salt.',
    price: 250,
    image: PHOTO_ASSETS.bbq,
    imagePosition: 'object-[34%_36%] scale-140',
    spiceLevel: 'None',
    available: true,
    isVeg: true,
    servingSize: '1 Bowl',
  },

  // Desserts & Drinks (3)
  {
    id: 'm-19',
    name: 'Shahi Gulab Jamun',
    category: 'Desserts & Drinks',
    description:
      'Warm caramelized khoya dumplings steeped in saffron-cardamom rose syrup, garnished with crushed Iranian pistachios.',
    price: 540,
    image: PHOTO_ASSETS.dessert,
    imagePosition: 'object-[28%_60%] scale-115',
    spiceLevel: 'None',
    available: true,
    isVeg: true,
    servingSize: '4 Pieces',
  },
  {
    id: 'm-20',
    name: 'Kashmiri Pink Chai',
    category: 'Desserts & Drinks',
    description:
      'Slow-whisked emerald green tea leaves brewed into a velvety rosy infusion with star anise, cardamom, almonds, and cream.',
    price: 380,
    image: PHOTO_ASSETS.dessert,
    imagePosition: 'object-[76%_62%] scale-120',
    spiceLevel: 'None',
    available: true,
    isVeg: true,
    servingSize: '1 Cup',
  },
  {
    id: 'm-21',
    name: 'Fresh Lime Mint Cooler',
    category: 'Desserts & Drinks',
    description:
      'Sparkling Lahore house refresher blending hand-muddled mint, fresh Kagzi lime, black salt, and crushed ice.',
    price: 320,
    image: PHOTO_ASSETS.feast,
    imagePosition: 'object-[92%_34%] scale-135',
    spiceLevel: 'None',
    available: true,
    isVeg: true,
    servingSize: '350 ml',
  },
];

function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

function daysAgo(days: number, hourOffset = 18): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hourOffset, 15, 0, 0);
  return d.toISOString();
}

export const SEED_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    orderNumber: '#ZD-1001',
    customerName: 'Ayesha Siddiqui',
    phone: '0300-4821934',
    address: 'House 42-C, Block K, Gulberg II, Lahore',
    orderType: 'Delivery',
    paymentMethod: 'Cash on Delivery',
    notes: 'Extra ginger and lime with the karahi please.',
    items: [
      { menuItemId: 'm-1', name: 'Lahori Chicken Karahi', price: 2150, quantity: 1 },
      { menuItemId: 'm-15', name: 'Garlic Butter Naan', price: 180, quantity: 4 },
      { menuItemId: 'm-17', name: 'Mint Podina Raita', price: 220, quantity: 1 },
      { menuItemId: 'm-20', name: 'Kashmiri Pink Chai', price: 380, quantity: 2 },
    ],
    subtotal: 3850,
    deliveryFee: 0,
    total: 3850,
    status: 'Pending',
    createdAt: hoursAgo(0.4),
  },
  {
    id: 'ord-1002',
    orderNumber: '#ZD-1002',
    customerName: 'Bilal Ahmed Khan',
    phone: '0321-9456102',
    address: 'Apartment 5B, Cavalry Ground Extension, Lahore',
    orderType: 'Delivery',
    paymentMethod: 'Demo Card',
    cardLast4: '4242',
    notes: 'Ring bell twice at gate.',
    items: [
      { menuItemId: 'm-5', name: 'Darbar Royal BBQ Platter', price: 3450, quantity: 1 },
      { menuItemId: 'm-9', name: 'Royal Mutton Dum Biryani', price: 1650, quantity: 1 },
      { menuItemId: 'm-16', name: 'Sesame Roghni Naan', price: 160, quantity: 3 },
    ],
    subtotal: 5580,
    deliveryFee: 0,
    total: 5580,
    status: 'Preparing',
    createdAt: hoursAgo(1.5),
  },
  {
    id: 'ord-1003',
    orderNumber: '#ZD-1003',
    customerName: 'Zainab Tariq',
    phone: '0333-7741298',
    address: 'Takeaway — Gulberg III Branch',
    orderType: 'Takeaway',
    paymentMethod: 'Cash on Delivery',
    notes: 'Will pick up in 25 minutes.',
    items: [
      { menuItemId: 'm-12', name: 'Beef Nalli Nihari', price: 1590, quantity: 1 },
      { menuItemId: 'm-16', name: 'Sesame Roghni Naan', price: 160, quantity: 3 },
      { menuItemId: 'm-19', name: 'Shahi Gulab Jamun', price: 540, quantity: 1 },
    ],
    subtotal: 2610,
    deliveryFee: 0,
    total: 2610,
    status: 'Completed',
    createdAt: hoursAgo(3.2),
  },
  {
    id: 'ord-1004',
    orderNumber: '#ZD-1004',
    customerName: 'Hamza Raza',
    phone: '0345-6120487',
    address: '118-A, Street 6, DHA Phase 5, Lahore',
    orderType: 'Delivery',
    paymentMethod: 'Demo Card',
    cardLast4: '8819',
    notes: 'Medium spice on the biryani.',
    items: [
      { menuItemId: 'm-2', name: 'Peshawari Mutton Karahi', price: 3850, quantity: 1 },
      { menuItemId: 'm-9', name: 'Royal Mutton Dum Biryani', price: 1650, quantity: 2 },
      { menuItemId: 'm-15', name: 'Garlic Butter Naan', price: 180, quantity: 5 },
      { menuItemId: 'm-21', name: 'Fresh Lime Mint Cooler', price: 320, quantity: 4 },
    ],
    subtotal: 9330,
    deliveryFee: 0,
    total: 9330,
    status: 'Completed',
    createdAt: daysAgo(1, 20),
  },
  {
    id: 'ord-1005',
    orderNumber: '#ZD-1005',
    customerName: 'Sana Mahmood',
    phone: '0302-8834120',
    address: 'House 19, Model Town Link Road, Lahore',
    orderType: 'Delivery',
    paymentMethod: 'Cash on Delivery',
    notes: 'Please include extra mint raita.',
    items: [
      { menuItemId: 'm-7', name: 'Reshmi Malai Boti', price: 1180, quantity: 1 },
      { menuItemId: 'm-10', name: 'Sindhi Chicken Biryani', price: 1150, quantity: 1 },
      { menuItemId: 'm-17', name: 'Mint Podina Raita', price: 220, quantity: 2 },
    ],
    subtotal: 2770,
    deliveryFee: 200,
    total: 2970,
    status: 'Completed',
    createdAt: daysAgo(2, 19),
  },
];

export const SEED_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    customerName: 'Usman Farooq',
    rating: 5,
    comment:
      'The Peshawari Mutton Karahi arrived piping hot to Gulberg II within 35 minutes. Unmistakable desi ghee aroma and tender cuts — best online order experience in Lahore.',
    dishOrdered: 'Peshawari Mutton Karahi',
    status: 'Approved',
    createdAt: daysAgo(1, 21),
  },
  {
    id: 'rev-2',
    customerName: 'Hira Nawaz',
    rating: 5,
    comment:
      'Beef Nalli Nihari paired with sesame roghni naan feels straight out of Old Lahore, yet the packaging and presentation are completely refined.',
    dishOrdered: 'Beef Nalli Nihari',
    status: 'Approved',
    createdAt: daysAgo(2, 17),
  },
  {
    id: 'rev-3',
    customerName: 'Kamran Sheikh',
    rating: 4,
    comment:
      'We ordered the Darbar Royal BBQ Platter for a family dinner. The malai boti was remarkably juicy and the Kashmiri pink chai finished the evening perfectly.',
    dishOrdered: 'Darbar Royal BBQ Platter',
    status: 'Approved',
    createdAt: daysAgo(4, 22),
  },
  {
    id: 'rev-4',
    customerName: 'Mehwish Ali',
    rating: 5,
    comment:
      'Hands down the most fragrant Mutton Dum Biryani I have ordered online this year. Generous portion and crisp fried onions kept separate.',
    dishOrdered: 'Royal Mutton Dum Biryani',
    status: 'Pending',
    createdAt: hoursAgo(4),
  },
  {
    id: 'rev-5',
    customerName: 'Saad Qureshi',
    rating: 4,
    comment:
      'Smooth checkout and quick takeaway pickup on Main Boulevard. Garlic naan stayed soft even after a 15-minute drive home.',
    dishOrdered: 'Lahori Chicken Karahi',
    status: 'Pending',
    createdAt: hoursAgo(2),
  },
];
