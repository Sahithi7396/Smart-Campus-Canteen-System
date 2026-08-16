export interface UserSeed {
  id: string;
  email: string;
  name: string;
  role: 'STUDENT' | 'FACULTY' | 'CANTEEN_OPERATOR' | 'CANTEEN_MANAGER' | 'ADMIN' | 'SUPER_ADMIN';
  avatar: string;
  department: string;
}

export interface CanteenSeed {
  id: string;
  name: string;
  location: string;
  isOpen: boolean;
  queueLoadStatus: 'LOW' | 'MODERATE' | 'HIGH';
  image: string;
  openTime: string;
  closeTime: string;
}

export interface CounterSeed {
  id: string;
  canteenId: string;
  name: string;
  description: string;
  isOperational: boolean;
}

export interface MenuCategorySeed {
  id: string;
  canteenId: string;
  name: string;
  displayOrder: number;
}

export interface MenuItemSeed {
  id: string;
  canteenId: string;
  counterId: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  isVeg: boolean;
  isAvailable: boolean;
  preparationTimeMin: number;
  stockQuantity: number;
  lowStockThreshold: number;
  image: string;
  allergenInfo?: string;
}

export interface PickupSlotSeed {
  id: string;
  canteenId: string;
  slotTimeLabel: string;
  capacityLimit: number;
  currentBookings: number;
  isFull: boolean;
}

export interface OrderItemSeed {
  id: string;
  menuItemId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface OrderSeed {
  id: string;
  orderNumber: string;
  tokenNumber: string;
  qrCodePayload: string;
  userId: string;
  userName: string;
  userEmail: string;
  canteenId: string;
  canteenName: string;
  counterId: string;
  counterName: string;
  pickupSlotId?: string;
  pickupSlotTime: string;
  orderType: 'IMMEDIATE' | 'SCHEDULED';
  status: 'PLACED' | 'PAYMENT_PENDING' | 'PAID' | 'ACCEPTED' | 'PREPARING' | 'READY' | 'PICKED_UP' | 'CANCELLED' | 'REFUNDED';
  paymentMethod: 'ONLINE_UPI' | 'ONLINE_CARD' | 'COUNTER_CASH';
  paymentStatus: 'PENDING' | 'SUCCESS' | 'FAILED' | 'REFUNDED';
  transactionId?: string;
  totalAmount: number;
  notes?: string;
  items: OrderItemSeed[];
  createdAt: string;
  updatedAt: string;
}

export const SEED_USERS: UserSeed[] = [
  {
    id: 'user-student-1',
    email: 'sahithi@college.edu',
    name: 'Sahithi Reddy',
    role: 'STUDENT',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    department: 'Computer Science & Engineering',
  },
  {
    id: 'user-faculty-1',
    email: 'dr.sharma@college.edu',
    name: 'Dr. Rajesh Sharma',
    role: 'FACULTY',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    department: 'Electrical Engineering',
  },
  {
    id: 'user-operator-1',
    email: 'operator.main@college.edu',
    name: 'Ramu K. (Kitchen Lead)',
    role: 'CANTEEN_OPERATOR',
    avatar: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=250',
    department: 'Main Canteen Staff',
  },
  {
    id: 'user-manager-1',
    email: 'manager.canteen@college.edu',
    name: 'Venkatesh Rao',
    role: 'CANTEEN_MANAGER',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    department: 'Campus Hospitality',
  },
  {
    id: 'user-admin-1',
    email: 'admin@college.edu',
    name: 'Campus Dean Office',
    role: 'ADMIN',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250',
    department: 'Administration',
  },
];

export const SEED_CANTEENS: CanteenSeed[] = [
  {
    id: 'canteen-main',
    name: 'Main Campus Canteen',
    location: 'Central Academic Block (Ground Floor)',
    isOpen: true,
    queueLoadStatus: 'MODERATE',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600',
    openTime: '07:30 AM',
    closeTime: '08:30 PM',
  },
  {
    id: 'canteen-foodcourt',
    name: 'Engg Food Court',
    location: 'Engineering Complex Block B',
    isOpen: true,
    queueLoadStatus: 'LOW',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600',
    openTime: '08:00 AM',
    closeTime: '09:00 PM',
  },
  {
    id: 'canteen-snacks',
    name: 'Juice & Snack Corner',
    location: 'Sports Complex Plaza',
    isOpen: true,
    queueLoadStatus: 'HIGH',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600',
    openTime: '09:00 AM',
    closeTime: '07:00 PM',
  },
];

export const SEED_COUNTERS: CounterSeed[] = [
  {
    id: 'cnt-main-1',
    canteenId: 'canteen-main',
    name: 'Counter 1 - South Indian & Meals',
    description: 'Fresh Dosa, Idli, Vada, Thali & Biryani',
    isOperational: true,
  },
  {
    id: 'cnt-main-2',
    canteenId: 'canteen-main',
    name: 'Counter 2 - Snacks & Fast Food',
    description: 'Samosa, Sandwiches, Noodles & Rolls',
    isOperational: true,
  },
  {
    id: 'cnt-main-3',
    canteenId: 'canteen-main',
    name: 'Counter 3 - Hot & Cold Beverages',
    description: 'Filter Coffee, Tea, Fresh Juices & Shakes',
    isOperational: true,
  },
  {
    id: 'cnt-fc-1',
    canteenId: 'canteen-foodcourt',
    name: 'FC Counter A - Rice Bowls & Combos',
    description: 'Fried Rice, Manchurian & Biryani Combos',
    isOperational: true,
  },
];

export const SEED_CATEGORIES: MenuCategorySeed[] = [
  { id: 'cat-bf', canteenId: 'canteen-main', name: 'Breakfast', displayOrder: 1 },
  { id: 'cat-meals', canteenId: 'canteen-main', name: 'Lunch & Meals', displayOrder: 2 },
  { id: 'cat-snack', canteenId: 'canteen-main', name: 'Snacks', displayOrder: 3 },
  { id: 'cat-bev', canteenId: 'canteen-main', name: 'Beverages', displayOrder: 4 },
];

export const SEED_MENU_ITEMS: MenuItemSeed[] = [
  {
    id: 'item-biryani-chx',
    canteenId: 'canteen-main',
    counterId: 'cnt-main-1',
    categoryId: 'cat-meals',
    name: 'Chicken Dum Biryani',
    description: 'Authentic Hyderabadi spiced aromatic rice served with Mirchi ka Salan & Raita',
    price: 130,
    isVeg: false,
    isAvailable: true,
    preparationTimeMin: 15,
    stockQuantity: 45,
    lowStockThreshold: 10,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=400',
    allergenInfo: 'Contains Dairy',
  },
  {
    id: 'item-dosa-masala',
    canteenId: 'canteen-main',
    counterId: 'cnt-main-1',
    categoryId: 'cat-bf',
    name: 'Crispy Masala Dosa',
    description: 'Golden fermented rice crepe filled with spiced potato masala, served with 2 chutneys & sambar',
    price: 60,
    isVeg: true,
    isAvailable: true,
    preparationTimeMin: 10,
    stockQuantity: 60,
    lowStockThreshold: 12,
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=400',
    allergenInfo: 'Gluten Free option available',
  },
  {
    id: 'item-idli-sambar',
    canteenId: 'canteen-main',
    counterId: 'cnt-main-1',
    categoryId: 'cat-bf',
    name: 'Steamed Idli (2 Pcs)',
    description: 'Ultra soft steamed rice cakes served with hot lentil sambar and fresh coconut chutney',
    price: 40,
    isVeg: true,
    isAvailable: true,
    preparationTimeMin: 5,
    stockQuantity: 80,
    lowStockThreshold: 15,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'item-veg-meals',
    canteenId: 'canteen-main',
    counterId: 'cnt-main-1',
    categoryId: 'cat-meals',
    name: 'Executive South Indian Thali',
    description: 'Rice, Sambar, Rasam, 2 Veg Curries, Curd, Papad, Sweet & Pickle',
    price: 95,
    isVeg: true,
    isAvailable: true,
    preparationTimeMin: 10,
    stockQuantity: 30,
    lowStockThreshold: 8,
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'item-samosa',
    canteenId: 'canteen-main',
    counterId: 'cnt-main-2',
    categoryId: 'cat-snack',
    name: 'Crispy Potato Samosa (2 Pcs)',
    description: 'Flaky pastry filled with seasoned potato & peas, paired with tangy mint-tamarind chutney',
    price: 30,
    isVeg: true,
    isAvailable: true,
    preparationTimeMin: 5,
    stockQuantity: 12,
    lowStockThreshold: 15,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'item-paneer-roll',
    canteenId: 'canteen-main',
    counterId: 'cnt-main-2',
    categoryId: 'cat-snack',
    name: 'Grilled Paneer Tikka Roll',
    description: 'Smoky grilled cottage cheese wrapped in a whole wheat paratha with mint mayonnaise',
    price: 85,
    isVeg: true,
    isAvailable: false, // Out of stock demo!
    preparationTimeMin: 12,
    stockQuantity: 0,
    lowStockThreshold: 5,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'item-coffee-filter',
    canteenId: 'canteen-main',
    counterId: 'cnt-main-3',
    categoryId: 'cat-bev',
    name: 'Special South Indian Filter Coffee',
    description: 'Strong, frothy decoction brewed fresh with pure whole milk',
    price: 25,
    isVeg: true,
    isAvailable: true,
    preparationTimeMin: 3,
    stockQuantity: 100,
    lowStockThreshold: 20,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'item-tea-chai',
    canteenId: 'canteen-main',
    counterId: 'cnt-main-3',
    categoryId: 'cat-bev',
    name: 'Masala Ginger Tea',
    description: 'Hot fragrant chai infused with fresh crushed ginger & cardamom',
    price: 20,
    isVeg: true,
    isAvailable: true,
    preparationTimeMin: 3,
    stockQuantity: 120,
    lowStockThreshold: 20,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=400',
  },
];

export const SEED_PICKUP_SLOTS: PickupSlotSeed[] = [
  {
    id: 'slot-18-45',
    canteenId: 'canteen-main',
    slotTimeLabel: '06:45 PM - 07:00 PM',
    capacityLimit: 20,
    currentBookings: 20,
    isFull: true, // Demostrates FULL capacity UI!
  },
  {
    id: 'slot-19-00',
    canteenId: 'canteen-main',
    slotTimeLabel: '07:00 PM - 07:15 PM',
    capacityLimit: 20,
    currentBookings: 18,
    isFull: false,
  },
  {
    id: 'slot-19-15',
    canteenId: 'canteen-main',
    slotTimeLabel: '07:15 PM - 07:30 PM',
    capacityLimit: 20,
    currentBookings: 12,
    isFull: false,
  },
  {
    id: 'slot-19-30',
    canteenId: 'canteen-main',
    slotTimeLabel: '07:30 PM - 07:45 PM',
    capacityLimit: 20,
    currentBookings: 5,
    isFull: false,
  },
  {
    id: 'slot-19-45',
    canteenId: 'canteen-main',
    slotTimeLabel: '07:45 PM - 08:00 PM',
    capacityLimit: 20,
    currentBookings: 2,
    isFull: false,
  },
];

export const SEED_ORDERS: OrderSeed[] = [
  {
    id: 'order-101',
    orderNumber: '#A102',
    tokenNumber: '42',
    qrCodePayload: 'CAMPUS_CANTEEN_ORDER_101_TOKEN_42_SECURE',
    userId: 'user-student-1',
    userName: 'Sahithi Reddy',
    userEmail: 'sahithi@college.edu',
    canteenId: 'canteen-main',
    canteenName: 'Main Campus Canteen',
    counterId: 'cnt-main-1',
    counterName: 'Counter 1 - South Indian & Meals',
    pickupSlotId: 'slot-19-15',
    pickupSlotTime: '07:15 PM',
    orderType: 'SCHEDULED',
    status: 'PREPARING',
    paymentMethod: 'ONLINE_UPI',
    paymentStatus: 'SUCCESS',
    transactionId: 'pay_UPI_98324178',
    totalAmount: 190,
    notes: 'Please keep extra chutney',
    items: [
      { id: 'oi-1', menuItemId: 'item-biryani-chx', name: 'Chicken Dum Biryani', quantity: 1, unitPrice: 130, subtotal: 130 },
      { id: 'oi-2', menuItemId: 'item-dosa-masala', name: 'Crispy Masala Dosa', quantity: 1, unitPrice: 60, subtotal: 60 },
    ],
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-102',
    orderNumber: '#A103',
    tokenNumber: '43',
    qrCodePayload: 'CAMPUS_CANTEEN_ORDER_102_TOKEN_43_SECURE',
    userId: 'user-faculty-1',
    userName: 'Dr. Rajesh Sharma',
    userEmail: 'dr.sharma@college.edu',
    canteenId: 'canteen-main',
    canteenName: 'Main Campus Canteen',
    counterId: 'cnt-main-3',
    counterName: 'Counter 3 - Hot & Cold Beverages',
    pickupSlotId: 'slot-19-00',
    pickupSlotTime: '07:00 PM',
    orderType: 'IMMEDIATE',
    status: 'READY',
    paymentMethod: 'ONLINE_CARD',
    paymentStatus: 'SUCCESS',
    transactionId: 'pay_CARD_55419082',
    totalAmount: 65,
    items: [
      { id: 'oi-3', menuItemId: 'item-coffee-filter', name: 'Special Filter Coffee', quantity: 1, unitPrice: 25, subtotal: 25 },
      { id: 'oi-4', menuItemId: 'item-idli-sambar', name: 'Steamed Idli (2 Pcs)', quantity: 1, unitPrice: 40, subtotal: 40 },
    ],
    createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-103',
    orderNumber: '#A104',
    tokenNumber: '44',
    qrCodePayload: 'CAMPUS_CANTEEN_ORDER_103_TOKEN_44_SECURE',
    userId: 'user-student-1',
    userName: 'Walk-in Student',
    userEmail: 'counter.cash@college.edu',
    canteenId: 'canteen-main',
    canteenName: 'Main Campus Canteen',
    counterId: 'cnt-main-2',
    counterName: 'Counter 2 - Snacks & Fast Food',
    pickupSlotTime: 'Counter Immediate',
    orderType: 'IMMEDIATE',
    status: 'PAID',
    paymentMethod: 'COUNTER_CASH',
    paymentStatus: 'SUCCESS',
    totalAmount: 50,
    items: [
      { id: 'oi-5', menuItemId: 'item-samosa', name: 'Crispy Potato Samosa (2 Pcs)', quantity: 1, unitPrice: 30, subtotal: 30 },
      { id: 'oi-6', menuItemId: 'item-tea-chai', name: 'Masala Ginger Tea', quantity: 1, unitPrice: 20, subtotal: 20 },
    ],
    createdAt: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
  },
];

export const HOURLY_PEAK_ANALYTICS = [
  { hour: '12:00 PM', orders: 42, avgWaitMins: 4.2 },
  { hour: '12:30 PM', orders: 88, avgWaitMins: 5.1 },
  { hour: '01:00 PM', orders: 145, avgWaitMins: 6.5 },
  { hour: '01:30 PM', orders: 120, avgWaitMins: 5.8 },
  { hour: '02:00 PM', orders: 65, avgWaitMins: 4.0 },
  { hour: '05:00 PM', orders: 50, avgWaitMins: 3.5 },
  { hour: '06:00 PM', orders: 95, avgWaitMins: 4.8 },
  { hour: '06:30 PM', orders: 135, avgWaitMins: 5.9 },
  { hour: '07:00 PM', orders: 160, avgWaitMins: 6.2 },
  { hour: '07:30 PM', orders: 110, avgWaitMins: 4.9 },
];
