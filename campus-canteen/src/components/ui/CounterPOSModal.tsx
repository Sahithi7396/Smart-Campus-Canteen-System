'use client';

import React, { useState } from 'react';
import { MenuItemSeed, CanteenSeed } from '@/lib/seed-data';
import { canteenStore } from '@/lib/store';
import { X, Plus, Minus, Banknote, ShoppingCart, CheckCircle2 } from 'lucide-react';

interface CounterPOSModalProps {
  isOpen: boolean;
  onClose: () => void;
  canteens: CanteenSeed[];
  menuItems: MenuItemSeed[];
  onOrderCreated: () => void;
}

export const CounterPOSModal: React.FC<CounterPOSModalProps> = ({
  isOpen,
  onClose,
  canteens,
  menuItems,
  onOrderCreated,
}) => {
  const [selectedCanteenId, setSelectedCanteenId] = useState(canteens[0]?.id || 'canteen-main');
  const [cart, setCart] = useState<{ menuItem: MenuItemSeed; quantity: number }[]>([]);
  const [customerName, setCustomerName] = useState('Walk-in Customer');

  if (!isOpen) return null;

  const currentCanteen = canteens.find((c) => c.id === selectedCanteenId);
  const availableItems = menuItems.filter((m) => m.canteenId === selectedCanteenId && m.isAvailable);

  const handleUpdateQty = (item: MenuItemSeed, delta: number) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.menuItem.id === item.id);
      if (!existing && delta > 0) {
        return [...prev, { menuItem: item, quantity: 1 }];
      }
      if (existing) {
        const newQty = existing.quantity + delta;
        if (newQty <= 0) return prev.filter((i) => i.menuItem.id !== item.id);
        return prev.map((i) => (i.menuItem.id === item.id ? { ...i, quantity: newQty } : i));
      }
      return prev;
    });
  };

  const subtotal = cart.reduce((acc, i) => acc + i.menuItem.price * i.quantity, 0);

  const handleSubmitCashOrder = () => {
    if (cart.length === 0 || !currentCanteen) return;

    const res = canteenStore.createOrder({
      userId: 'user-student-1',
      userName: customerName || 'Walk-in Customer',
      userEmail: 'counter.cash@college.edu',
      canteenId: currentCanteen.id,
      canteenName: currentCanteen.name,
      pickupSlotTime: 'Immediate Counter',
      orderType: 'IMMEDIATE',
      paymentMethod: 'COUNTER_CASH',
      items: cart.map((i) => ({ menuItemId: i.menuItem.id, quantity: i.quantity })),
    });

    if (res.success && res.order) {
      alert(`✅ Counter Cash Order Created! Token #${res.order.tokenNumber} (Order ${res.order.orderNumber})`);
      setCart([]);
      onOrderCreated();
      onClose();
    } else {
      alert(res.error || 'Failed to create counter order.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-white/95 backdrop-blur-2xl rounded-3xl border border-white/80 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-amber-500/10">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500 text-white">
              <Banknote className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">Counter POS - Offline Cash Order</h3>
              <p className="text-xs text-slate-500">Record walk-in customer orders into the unified queue</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          
          {/* Customer Name & Canteen selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Customer Identifier / Name</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl glass-input text-xs font-semibold text-slate-800"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Select Canteen</label>
              <select
                value={selectedCanteenId}
                onChange={(e) => setSelectedCanteenId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl glass-input text-xs font-semibold text-slate-800"
              >
                {canteens.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Menu Selection Grid */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">Select Available Menu Items</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {availableItems.map((item) => {
                const inCart = cart.find((i) => i.menuItem.id === item.id);
                const qty = inCart ? inCart.quantity : 0;

                return (
                  <div
                    key={item.id}
                    className="p-3 rounded-2xl glass-card border-white/80 flex items-center justify-between gap-2"
                  >
                    <div>
                      <h5 className="font-bold text-xs text-slate-900">{item.name}</h5>
                      <p className="text-[11px] text-slate-500">₹{item.price} (Stock: {item.stockQuantity})</p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {qty > 0 ? (
                        <>
                          <button
                            onClick={() => handleUpdateQty(item, -1)}
                            className="w-6 h-6 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold px-1">{qty}</span>
                          <button
                            onClick={() => handleUpdateQty(item, 1)}
                            className="w-6 h-6 rounded-lg bg-amber-600 text-white text-xs font-bold"
                          >
                            +
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => handleUpdateQty(item, 1)}
                          className="px-3 py-1 rounded-xl bg-amber-500 text-white text-xs font-bold hover:bg-amber-600"
                        >
                          + Add
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-500 font-medium">Payment Method: <strong>CASH (POS)</strong></p>
            <p className="text-sm font-extrabold text-slate-900">Total: ₹{subtotal}</p>
          </div>

          <button
            disabled={cart.length === 0}
            onClick={handleSubmitCashOrder}
            className="px-6 py-2.5 rounded-2xl glass-button-primary bg-gradient-to-r from-amber-600 to-amber-700 font-bold text-xs shadow-md shadow-amber-600/20 disabled:opacity-50"
          >
            Create Cash Order & Generate Token
          </button>
        </div>

      </div>
    </div>
  );
};
