'use client';

import React, { useState } from 'react';
import { CartItem, canteenStore } from '@/lib/store';
import { CanteenSeed, PickupSlotSeed, UserSeed } from '@/lib/seed-data';
import { SlotSelector } from './SlotSelector';
import { X, ShoppingBag, CreditCard, Banknote, ShieldCheck, ArrowRight, Trash2, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  canteen: CanteenSeed | null;
  currentUser: UserSeed;
  slots: PickupSlotSeed[];
  onUpdateQuantity: (menuItemId: string, delta: number) => void;
  onClearCart: () => void;
  onOrderSuccess: (orderId: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  canteen,
  currentUser,
  slots,
  onUpdateQuantity,
  onClearCart,
  onOrderSuccess,
}) => {
  const [orderType, setOrderType] = useState<'IMMEDIATE' | 'SCHEDULED'>('IMMEDIATE');
  const [selectedSlot, setSelectedSlot] = useState<PickupSlotSeed | null>(slots[0] || null);
  const [paymentMethod, setPaymentMethod] = useState<'ONLINE_UPI' | 'ONLINE_CARD' | 'COUNTER_CASH'>('ONLINE_UPI');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, i) => acc + i.item.price * i.quantity, 0);
  const platformFee = 2; // Nominal ₹2 technology maintenance fee
  const totalAmount = subtotal > 0 ? subtotal + platformFee : 0;

  const handleCheckout = async () => {
    if (items.length === 0 || !canteen) return;
    setIsSubmitting(true);
    setErrorMessage(null);

    // Simulate server processing & payment gateway confirmation
    setTimeout(() => {
      const slotTime =
        orderType === 'SCHEDULED' && selectedSlot
          ? selectedSlot.slotTimeLabel
          : 'Immediate Pickup (Next ~10 mins)';

      const result = canteenStore.createOrder({
        userId: currentUser.id,
        userName: currentUser.name,
        userEmail: currentUser.email,
        canteenId: canteen.id,
        canteenName: canteen.name,
        pickupSlotId: orderType === 'SCHEDULED' && selectedSlot ? selectedSlot.id : undefined,
        pickupSlotTime: slotTime,
        orderType,
        paymentMethod,
        items: items.map((i) => ({ menuItemId: i.item.id, quantity: i.quantity })),
      });

      setIsSubmitting(false);

      if (result.success && result.order) {
        // Trigger celebratory confetti burst!
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });

        onClearCart();
        onClose();
        onOrderSuccess(result.order.id);
      } else {
        setErrorMessage(result.error || 'Failed to place order.');
      }
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md h-full bg-white/90 backdrop-blur-2xl border-l border-white/80 shadow-2xl flex flex-col justify-between overflow-hidden">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white/50">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-sky-50 text-sky-600">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Your Cart</h3>
              <p className="text-xs text-slate-500">{canteen?.name || 'Select canteen'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-slate-700">Your cart is empty</h4>
              <p className="text-xs text-slate-400 max-w-xs mx-auto">
                Browse our daily menu and schedule your meals to skip campus queues!
              </p>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Order Summary</span>
                  <button
                    onClick={onClearCart}
                    className="text-xs text-rose-600 font-semibold hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> Clear
                  </button>
                </div>

                <div className="space-y-2">
                  {items.map((cartItem) => (
                    <div
                      key={cartItem.item.id}
                      className="p-3 rounded-2xl glass-card border-white/80 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={cartItem.item.image}
                          alt={cartItem.item.name}
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                        <div>
                          <h5 className="font-bold text-xs text-slate-900">{cartItem.item.name}</h5>
                          <p className="text-[11px] text-slate-500">₹{cartItem.item.price} each</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, -1)}
                          className="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold text-slate-800">{cartItem.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, 1)}
                          className="w-6 h-6 rounded-lg bg-sky-600 text-white text-xs font-bold hover:bg-sky-700"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pickup Slot Selection */}
              <div className="pt-2 border-t border-slate-100">
                <SlotSelector
                  slots={slots}
                  orderType={orderType}
                  setOrderType={setOrderType}
                  selectedSlotId={selectedSlot?.id || null}
                  onSelectSlot={(slot) => setSelectedSlot(slot)}
                />
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">Select Payment Method</p>
                
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setPaymentMethod('ONLINE_UPI')}
                    className={`p-3 rounded-2xl border text-left flex items-center gap-2.5 transition-all ${
                      paymentMethod === 'ONLINE_UPI'
                        ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-500/20 text-sky-900 font-bold'
                        : 'glass-card text-slate-700 border-white/80'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-sky-600 shrink-0" />
                    <div>
                      <p className="text-xs font-bold">UPI / Gateway</p>
                      <p className="text-[10px] text-slate-400 font-medium">Instant Online</p>
                    </div>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('COUNTER_CASH')}
                    className={`p-3 rounded-2xl border text-left flex items-center gap-2.5 transition-all ${
                      paymentMethod === 'COUNTER_CASH'
                        ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 text-emerald-900 font-bold'
                        : 'glass-card text-slate-700 border-white/80'
                    }`}
                  >
                    <Banknote className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <p className="text-xs font-bold">Counter Cash</p>
                      <p className="text-[10px] text-slate-400 font-medium">Pay on Pickup</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Error Message banner */}
              {errorMessage && (
                <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
                  <X className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Checkout CTA */}
        {items.length > 0 && (
          <div className="p-4 bg-white/80 border-t border-slate-100 space-y-3">
            <div className="space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold text-slate-900">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Queue Maintenance Fee</span>
                <span className="font-semibold text-slate-900">₹{platformFee}</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-1.5 border-t border-slate-200">
                <span>Total Amount</span>
                <span className="text-sky-600">₹{totalAmount}</span>
              </div>
            </div>

            <button
              disabled={isSubmitting}
              onClick={handleCheckout}
              className="w-full py-3 px-4 rounded-2xl glass-button-primary font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20 active:scale-98 transition-all"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Confirming Order...</span>
                </>
              ) : (
                <>
                  <span>Place Order • ₹{totalAmount}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
