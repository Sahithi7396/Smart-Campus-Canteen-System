'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { CanteenCard } from '@/components/ui/CanteenCard';
import { MenuItemCard } from '@/components/ui/MenuItemCard';
import { CartDrawer } from '@/components/ui/CartDrawer';
import { OrderPassCard } from '@/components/ui/OrderPassCard';
import { KitchenKanban } from '@/components/ui/KitchenKanban';
import { BentoAnalytics } from '@/components/ui/BentoAnalytics';
import { CounterPOSModal } from '@/components/ui/CounterPOSModal';
import { SMSNotificationCenter } from '@/components/ui/SMSNotificationCenter';
import { canteenStore, CartItem } from '@/lib/store';
import {
  CanteenSeed,
  MenuItemSeed,
  PickupSlotSeed,
  OrderSeed,
  UserSeed,
} from '@/lib/seed-data';
import {
  Utensils,
  Clock,
  Zap,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Filter,
  CheckCircle2,
  Users,
  Search,
  Plus,
  RefreshCw,
} from 'lucide-react';

export default function Home() {
  const [currentUser, setCurrentUser] = useState<UserSeed>(canteenStore.getCurrentUser());
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'orders' | 'kitchen' | 'analytics'>('home');
  const [searchQuery, setSearchQuery] = useState('');

  // Data states
  const [canteens, setCanteens] = useState<CanteenSeed[]>([]);
  const [selectedCanteen, setSelectedCanteen] = useState<CanteenSeed | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItemSeed[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [vegOnlyFilter, setVegOnlyFilter] = useState<boolean>(false);
  const [slots, setSlots] = useState<PickupSlotSeed[]>([]);
  const [orders, setOrders] = useState<OrderSeed[]>([]);

  // Cart & Drawer states
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSMSLogsOpen, setIsSMSLogsOpen] = useState(false);
  const [isCounterPOSOpen, setIsCounterPOSOpen] = useState(false);

  // Load initial store data
  const refreshData = () => {
    const allCanteens = canteenStore.getCanteens();
    setCanteens(allCanteens);
    const activeCanteen = selectedCanteen || allCanteens[0];
    setSelectedCanteen(activeCanteen);

    if (activeCanteen) {
      setMenuItems(canteenStore.getMenuItems(activeCanteen.id));
      setSlots(canteenStore.getPickupSlots(activeCanteen.id));
    }

    setOrders([...canteenStore.getOrders()]);
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleCanteenSelect = (canteen: CanteenSeed) => {
    setSelectedCanteen(canteen);
    setMenuItems(canteenStore.getMenuItems(canteen.id));
    setSlots(canteenStore.getPickupSlots(canteen.id));
    setActiveTab('menu');
  };

  // Cart Handlers
  const handleAddToCart = (item: MenuItemSeed) => {
    setCart((prev) => {
      const existing = prev.find((ci) => ci.item.id === item.id);
      if (existing) {
        return prev.map((ci) => (ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci));
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (item: MenuItemSeed) => {
    setCart((prev) => {
      const existing = prev.find((ci) => ci.item.id === item.id);
      if (!existing) return prev;
      if (existing.quantity === 1) {
        return prev.filter((ci) => ci.item.id !== item.id);
      }
      return prev.map((ci) => (ci.item.id === item.id ? { ...ci, quantity: ci.quantity - 1 } : ci));
    });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prev) => {
      const existing = prev.find((ci) => ci.item.id === itemId);
      if (!existing) return prev;
      const newQty = existing.quantity + delta;
      if (newQty <= 0) return prev.filter((ci) => ci.item.id !== itemId);
      return prev.map((ci) => (ci.item.id === itemId ? { ...ci, quantity: newQty } : ci));
    });
  };

  const cartCount = cart.reduce((acc, i) => acc + i.quantity, 0);

  // Filtered Menu Items
  const filteredMenuItems = menuItems.filter((item) => {
    if (vegOnlyFilter && !item.isVeg) return false;
    if (selectedCategory !== 'ALL' && item.categoryId !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const myOrders = orders.filter((o) => o.userId === currentUser.id);

  return (
    <div className="min-h-screen bg-slate-50 relative pb-20">
      
      {/* 🌌 Aurora Background Element */}
      <div className="aurora-bg" />

      {/* Top Navbar */}
      <Navbar
        currentUser={currentUser}
        onRoleChange={(u) => {
          setCurrentUser(u);
          if (u.role === 'CANTEEN_OPERATOR') setActiveTab('kitchen');
          else if (u.role === 'CANTEEN_MANAGER' || u.role === 'ADMIN') setActiveTab('analytics');
          else setActiveTab('home');
        }}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSMSLogs={() => setIsSMSLogsOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10 space-y-8">
        
        {/* ========================================================= */}
        {/* TAB 1: HOME & HERO BENTO SHOWCASE                          */}
        {/* ========================================================= */}
        {activeTab === 'home' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Aurora Liquid Glass Hero */}
            <div className="p-8 md:p-12 rounded-3xl glass-card bg-gradient-to-r from-sky-600/10 via-indigo-500/10 to-emerald-500/5 border-white/80 shadow-2xl relative overflow-hidden space-y-6">
              
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-sky-100 text-sky-800 border border-sky-200">
                  <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                  <span>Campus Queue Management System</span>
                </div>

                <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                  Skip the Queue. <br />
                  <span className="bg-gradient-to-r from-sky-600 via-indigo-600 to-emerald-600 bg-clip-text text-transparent">
                    Enjoy Your Break.
                  </span>
                </h1>

                <p className="text-sm md:text-base text-slate-600 font-medium leading-relaxed">
                  Order ahead, select your 15-minute pickup time slot, pay via UPI or Cash, and collect your hot food without standing in peak-hour line bottlenecks.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => setActiveTab('menu')}
                    className="px-6 py-3 rounded-2xl glass-button-primary font-bold text-sm flex items-center gap-2 shadow-lg shadow-sky-500/25 active:scale-95"
                  >
                    <span>Browse Today's Menu</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setActiveTab('orders')}
                    className="px-6 py-3 rounded-2xl glass-button-secondary font-bold text-sm"
                  >
                    Track Active Orders
                  </button>
                </div>
              </div>

              {/* Stat Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-200/80">
                <div className="p-3 rounded-2xl bg-white/70 backdrop-blur-md border border-white/80">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Avg Wait Reduction</p>
                  <p className="text-xl font-black text-emerald-600">82% Faster</p>
                </div>

                <div className="p-3 rounded-2xl bg-white/70 backdrop-blur-md border border-white/80">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Slot Capacity</p>
                  <p className="text-xl font-black text-sky-600">20 / Slot</p>
                </div>

                <div className="p-3 rounded-2xl bg-white/70 backdrop-blur-md border border-white/80">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Verification</p>
                  <p className="text-xl font-black text-indigo-600">Instant QR</p>
                </div>

                <div className="p-3 rounded-2xl bg-white/70 backdrop-blur-md border border-white/80">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Campus Domain</p>
                  <p className="text-xl font-black text-slate-800">@college.edu</p>
                </div>
              </div>

            </div>

            {/* Campus Canteens Bento Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Campus Canteens</h2>
                  <p className="text-xs text-slate-500">Live operational status and queue load indicators</p>
                </div>

                <button
                  onClick={() => setActiveTab('menu')}
                  className="text-xs font-bold text-sky-600 hover:underline flex items-center gap-1"
                >
                  View All Menus →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {canteens.map((canteen) => (
                  <CanteenCard
                    key={canteen.id}
                    canteen={canteen}
                    isSelected={selectedCanteen?.id === canteen.id}
                    onSelect={() => handleCanteenSelect(canteen)}
                  />
                ))}
              </div>
            </div>

            {/* Featured Popular Items Bento Grid */}
            <div className="space-y-4">
              <h2 className="text-xl font-black text-slate-900">Popular Today</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {menuItems.slice(0, 4).map((item) => {
                  const cartItem = cart.find((ci) => ci.item.id === item.id);
                  return (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      quantityInCart={cartItem ? cartItem.quantity : 0}
                      onAddToCart={handleAddToCart}
                      onRemoveFromCart={handleRemoveFromCart}
                    />
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: TODAY'S MENU BROWSER & CANTEEN SELECTION           */}
        {/* ========================================================= */}
        {activeTab === 'menu' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            
            {/* Canteen Selector Bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {canteens.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleCanteenSelect(c)}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCanteen?.id === c.id
                      ? 'bg-sky-600 text-white shadow-lg shadow-sky-500/20'
                      : 'glass-card text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {c.name} {c.isOpen ? '●' : '(Closed)'}
                </button>
              ))}
            </div>

            {/* Filters Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl glass-card border-white/80">
              
              {/* Category Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto">
                <button
                  onClick={() => setSelectedCategory('ALL')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedCategory === 'ALL'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  All Items
                </button>
                <button
                  onClick={() => setSelectedCategory('cat-bf')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedCategory === 'cat-bf'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Breakfast
                </button>
                <button
                  onClick={() => setSelectedCategory('cat-meals')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedCategory === 'cat-meals'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Lunch & Meals
                </button>
                <button
                  onClick={() => setSelectedCategory('cat-snack')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedCategory === 'cat-snack'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Snacks
                </button>
                <button
                  onClick={() => setSelectedCategory('cat-bev')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedCategory === 'cat-bev'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Beverages
                </button>
              </div>

              {/* Veg Only Toggle */}
              <button
                onClick={() => setVegOnlyFilter(!vegOnlyFilter)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                  vegOnlyFilter
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                    : 'bg-slate-100 text-slate-600 border-slate-200'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                <span>Veg Only</span>
              </button>

            </div>

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredMenuItems.length === 0 ? (
                <div className="col-span-full py-16 text-center text-slate-400 font-semibold text-xs">
                  No menu items matching your filter or search query.
                </div>
              ) : (
                filteredMenuItems.map((item) => {
                  const cartItem = cart.find((ci) => ci.item.id === item.id);
                  return (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      quantityInCart={cartItem ? cartItem.quantity : 0}
                      onAddToCart={handleAddToCart}
                      onRemoveFromCart={handleRemoveFromCart}
                    />
                  );
                })
              )}
            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: MY ORDERS & REALTIME QR TICKET PASS                */}
        {/* ========================================================= */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-slate-900">My Campus Orders</h2>
                <p className="text-xs text-slate-500">Live order tracking passes & pickup QR codes</p>
              </div>
              <button
                onClick={refreshData}
                className="flex items-center gap-1 text-xs font-bold text-sky-600 hover:underline"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Refresh Status
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myOrders.length === 0 ? (
                <div className="col-span-full py-16 text-center text-slate-400 font-semibold text-xs glass-card rounded-3xl">
                  You have placed no orders yet.
                </div>
              ) : (
                myOrders.map((order) => (
                  <OrderPassCard
                    key={order.id}
                    order={order}
                    onUpdateStatus={refreshData}
                    onReorder={(oldOrder) => {
                      alert(`Reordered items from Order ${oldOrder.orderNumber}!`);
                      setActiveTab('menu');
                    }}
                  />
                ))
              )}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: KITCHEN OPERATOR KANBAN                            */}
        {/* ========================================================= */}
        {activeTab === 'kitchen' && (
          <div className="animate-in fade-in duration-300">
            <KitchenKanban
              orders={orders}
              onRefresh={refreshData}
              onOpenCounterPOS={() => setIsCounterPOSOpen(true)}
            />
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 5: ADMIN BENTO ANALYTICS                              */}
        {/* ========================================================= */}
        {activeTab === 'analytics' && (
          <div className="animate-in fade-in duration-300">
            <BentoAnalytics />
          </div>
        )}

      </main>

      {/* Floating Action Cart Trigger on Mobile */}
      {cartCount > 0 && !isCartOpen && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-3 px-5 py-3 rounded-full glass-button-primary shadow-2xl shadow-sky-500/40 text-sm font-bold animate-bounce"
          >
            <span>View Cart ({cartCount} items)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Modals & Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        canteen={selectedCanteen}
        currentUser={currentUser}
        slots={slots}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={() => setCart([])}
        onOrderSuccess={(orderId) => {
          refreshData();
          setActiveTab('orders');
        }}
      />

      <SMSNotificationCenter
        isOpen={isSMSLogsOpen}
        onClose={() => setIsSMSLogsOpen(false)}
      />

      <CounterPOSModal
        isOpen={isCounterPOSOpen}
        onClose={() => setIsCounterPOSOpen(false)}
        canteens={canteens}
        menuItems={menuItems}
        onOrderCreated={refreshData}
      />

    </div>
  );
}
