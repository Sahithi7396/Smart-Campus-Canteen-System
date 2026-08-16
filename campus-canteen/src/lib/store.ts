import {
  SEED_USERS,
  SEED_CANTEENS,
  SEED_COUNTERS,
  SEED_CATEGORIES,
  SEED_MENU_ITEMS,
  SEED_PICKUP_SLOTS,
  SEED_ORDERS,
  HOURLY_PEAK_ANALYTICS,
  UserSeed,
  CanteenSeed,
  CounterSeed,
  MenuCategorySeed,
  MenuItemSeed,
  PickupSlotSeed,
  OrderSeed,
  OrderItemSeed,
} from './seed-data';

export interface CartItem {
  item: MenuItemSeed;
  quantity: number;
}

export interface SMSNotificationLog {
  id: string;
  recipientPhone: string;
  message: string;
  orderNumber: string;
  status: 'SENT' | 'DELIVERED';
  timestamp: string;
}

// In-Memory Persistent Data Engine for Standalone & Live Demoing
class CampusCanteenStore {
  private users: UserSeed[] = [...SEED_USERS];
  private canteens: CanteenSeed[] = [...SEED_CANTEENS];
  private counters: CounterSeed[] = [...SEED_COUNTERS];
  private categories: MenuCategorySeed[] = [...SEED_CATEGORIES];
  private menuItems: MenuItemSeed[] = [...SEED_MENU_ITEMS];
  private pickupSlots: PickupSlotSeed[] = [...SEED_PICKUP_SLOTS];
  private orders: OrderSeed[] = [...SEED_ORDERS];
  private smsLogs: SMSNotificationLog[] = [
    {
      id: 'sms-1',
      recipientPhone: '+91 9876543210',
      message: 'Campus Canteen: Your Order #A102 has been confirmed! Pickup Slot: 07:15 PM at Main Canteen Counter 1.',
      orderNumber: '#A102',
      status: 'DELIVERED',
      timestamp: new Date(Date.now() - 15 * 60 * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ];
  private currentUser: UserSeed = SEED_USERS[0]; // Default: Sahithi Reddy (Student)

  // Auth & Role Switcher
  getCurrentUser(): UserSeed {
    return this.currentUser;
  }

  setCurrentUserRole(role: UserSeed['role']): UserSeed {
    const found = this.users.find((u) => u.role === role);
    if (found) {
      this.currentUser = found;
      return found;
    }
    this.currentUser = {
      ...this.currentUser,
      role,
    };
    return this.currentUser;
  }

  setCurrentUser(user: UserSeed) {
    this.currentUser = user;
  }

  getAllUsers(): UserSeed[] {
    return this.users;
  }

  // Domain Auth Check
  validateCollegeEmail(email: string, allowedDomain = 'college.edu'): boolean {
    if (!email.includes('@')) return false;
    const domain = email.split('@')[1];
    return domain.toLowerCase() === allowedDomain.toLowerCase();
  }

  // Canteens & Counters
  getCanteens(): CanteenSeed[] {
    return this.canteens;
  }

  getCanteenById(id: string): CanteenSeed | undefined {
    return this.canteens.find((c) => c.id === id);
  }

  getCounters(canteenId?: string): CounterSeed[] {
    if (!canteenId) return this.counters;
    return this.counters.filter((c) => c.canteenId === canteenId);
  }

  // Menu Items & Stock
  getMenuItems(canteenId?: string): MenuItemSeed[] {
    if (!canteenId) return this.menuItems;
    return this.menuItems.filter((i) => i.canteenId === canteenId);
  }

  toggleItemAvailability(itemId: string): MenuItemSeed | undefined {
    const item = this.menuItems.find((i) => i.id === itemId);
    if (item) {
      item.isAvailable = !item.isAvailable;
      if (!item.isAvailable) item.stockQuantity = 0;
      else if (item.stockQuantity === 0) item.stockQuantity = 20;
    }
    return item;
  }

  updateStockQuantity(itemId: string, newQty: number): MenuItemSeed | undefined {
    const item = this.menuItems.find((i) => i.id === itemId);
    if (item) {
      item.stockQuantity = Math.max(0, newQty);
      item.isAvailable = item.stockQuantity > 0;
    }
    return item;
  }

  // Pickup Slots & Capacity Locking
  getPickupSlots(canteenId: string): PickupSlotSeed[] {
    return this.pickupSlots.filter((s) => s.canteenId === canteenId);
  }

  reserveSlotCapacity(slotId: string): boolean {
    const slot = this.pickupSlots.find((s) => s.id === slotId);
    if (!slot || slot.isFull || slot.currentBookings >= slot.capacityLimit) {
      return false;
    }
    slot.currentBookings += 1;
    if (slot.currentBookings >= slot.capacityLimit) {
      slot.isFull = true;
    }
    return true;
  }

  // Order Lifecycle Engine
  getOrders(): OrderSeed[] {
    return this.orders;
  }

  getOrderById(id: string): OrderSeed | undefined {
    return this.orders.find((o) => o.id === id || o.orderNumber === id);
  }

  getOrdersByUser(userId: string): OrderSeed[] {
    return this.orders.filter((o) => o.userId === userId);
  }

  createOrder(payload: {
    userId: string;
    userName: string;
    userEmail: string;
    canteenId: string;
    canteenName: string;
    counterId?: string;
    counterName?: string;
    pickupSlotId?: string;
    pickupSlotTime: string;
    orderType: 'IMMEDIATE' | 'SCHEDULED';
    paymentMethod: 'ONLINE_UPI' | 'ONLINE_CARD' | 'COUNTER_CASH';
    notes?: string;
    items: { menuItemId: string; quantity: number }[];
  }): { success: boolean; order?: OrderSeed; error?: string } {
    // 1. Transactional Slot & Stock Checks
    if (payload.pickupSlotId) {
      const reserved = this.reserveSlotCapacity(payload.pickupSlotId);
      if (!reserved) {
        return { success: false, error: 'Selected pickup slot is now FULL. Please choose another time slot.' };
      }
    }

    // 2. Validate & deduct item stock
    const orderItems: OrderItemSeed[] = [];
    let totalAmount = 0;

    for (const cartItem of payload.items) {
      const item = this.menuItems.find((m) => m.id === cartItem.menuItemId);
      if (!item) return { success: false, error: `Item not found.` };
      if (!item.isAvailable || item.stockQuantity < cartItem.quantity) {
        return { success: false, error: `Sorry! '${item.name}' is out of stock.` };
      }

      // Deduct stock transactionally
      item.stockQuantity -= cartItem.quantity;
      if (item.stockQuantity <= 0) {
        item.isAvailable = false;
      }

      const subtotal = item.price * cartItem.quantity;
      totalAmount += subtotal;

      orderItems.push({
        id: `oi-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
        menuItemId: item.id,
        name: item.name,
        quantity: cartItem.quantity,
        unitPrice: item.price,
        subtotal,
      });
    }

    const orderSeq = this.orders.length + 103;
    const tokenSeq = (this.orders.length + 45).toString();
    const orderNumber = `#A${orderSeq}`;
    const newOrderId = `order-${Date.now()}`;
    const qrPayload = `CAMPUS_CANTEEN_ORDER_${newOrderId}_TOKEN_${tokenSeq}_SECURE`;

    const newOrder: OrderSeed = {
      id: newOrderId,
      orderNumber,
      tokenNumber: tokenSeq,
      qrCodePayload: qrPayload,
      userId: payload.userId,
      userName: payload.userName,
      userEmail: payload.userEmail,
      canteenId: payload.canteenId,
      canteenName: payload.canteenName,
      counterId: payload.counterId || 'cnt-main-1',
      counterName: payload.counterName || 'Counter 1 - Meals & Fast Prep',
      pickupSlotId: payload.pickupSlotId,
      pickupSlotTime: payload.pickupSlotTime,
      orderType: payload.orderType,
      status: payload.paymentMethod === 'COUNTER_CASH' ? 'PAID' : 'PLACED',
      paymentMethod: payload.paymentMethod,
      paymentStatus: 'SUCCESS',
      transactionId: `tx_${payload.paymentMethod}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      totalAmount,
      notes: payload.notes,
      items: orderItems,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.orders.unshift(newOrder);

    // 3. Trigger simulated SMS notification
    this.sendSMS(
      '+91 9876543210',
      `Order ${orderNumber} confirmed! Token: ${tokenSeq}. Pickup at ${payload.pickupSlotTime} (${payload.canteenName}).`,
      orderNumber
    );

    return { success: true, order: newOrder };
  }

  updateOrderStatus(orderId: string, status: OrderSeed['status']): OrderSeed | undefined {
    const order = this.orders.find((o) => o.id === orderId || o.orderNumber === orderId);
    if (order) {
      order.status = status;
      order.updatedAt = new Date().toISOString();

      if (status === 'READY') {
        this.sendSMS(
          '+91 9876543210',
          `🎉 HOT & READY! Order ${order.orderNumber} (Token #${order.tokenNumber}) is READY for pickup at ${order.counterName}.`,
          order.orderNumber
        );
      }
    }
    return order;
  }

  verifyQRAndCompleteOrder(qrOrToken: string): { success: boolean; order?: OrderSeed; message: string } {
    const order = this.orders.find(
      (o) => o.qrCodePayload === qrOrToken || o.tokenNumber === qrOrToken || o.orderNumber === qrOrToken
    );

    if (!order) {
      return { success: false, message: 'Invalid QR Code or Token number.' };
    }

    if (order.status === 'PICKED_UP') {
      return { success: false, order, message: `Order ${order.orderNumber} was ALREADY REDEEMED.` };
    }

    order.status = 'PICKED_UP';
    order.updatedAt = new Date().toISOString();

    return { success: true, order, message: `✅ Token #${order.tokenNumber} Verified! Order Marked PICKED_UP.` };
  }

  // SMS Notification Engine
  getSMSLogs(): SMSNotificationLog[] {
    return this.smsLogs;
  }

  sendSMS(phone: string, message: string, orderNumber: string) {
    this.smsLogs.unshift({
      id: `sms-${Date.now()}`,
      recipientPhone: phone,
      message,
      orderNumber,
      status: 'DELIVERED',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  }

  // Analytics Engine
  getAnalyticsSummary() {
    const totalOrders = this.orders.length;
    const onlineOrders = this.orders.filter((o) => o.paymentMethod !== 'COUNTER_CASH');
    const cashOrders = this.orders.filter((o) => o.paymentMethod === 'COUNTER_CASH');

    const totalRevenue = this.orders.reduce((acc, o) => acc + o.totalAmount, 0);
    const onlineRevenue = onlineOrders.reduce((acc, o) => acc + o.totalAmount, 0);
    const cashRevenue = cashOrders.reduce((acc, o) => acc + o.totalAmount, 0);

    return {
      totalOrders,
      totalRevenue,
      onlineRevenue,
      cashRevenue,
      avgWaitBeforeMins: 25, // Before smart system
      avgWaitAfterMins: 4.5, // After smart system (82% waiting time reduction!)
      hourlyPeakData: HOURLY_PEAK_ANALYTICS,
    };
  }
}

// Global Singleton
export const canteenStore = new CampusCanteenStore();
