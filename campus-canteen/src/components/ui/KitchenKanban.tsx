'use client';

import React, { useState } from 'react';
import { OrderSeed } from '@/lib/seed-data';
import { canteenStore } from '@/lib/store';
import { ChefHat, QrCode, Search, CheckCircle2, Clock, MapPin, AlertCircle, PlusCircle, Check } from 'lucide-react';

interface KitchenKanbanProps {
  orders: OrderSeed[];
  onRefresh: () => void;
  onOpenCounterPOS: () => void;
}

export const KitchenKanban: React.FC<KitchenKanbanProps> = ({ orders, onRefresh, onOpenCounterPOS }) => {
  const [activeTab, setActiveTab] = useState<'ALL' | 'PENDING' | 'PREPARING' | 'READY'>('PREPARING');
  const [tokenSearchInput, setTokenSearchInput] = useState('');
  const [verificationResult, setVerificationResult] = useState<{ success: boolean; message: string } | null>(null);

  const filteredOrders = orders.filter((o) => {
    if (activeTab === 'PENDING') return o.status === 'PLACED' || o.status === 'PAID' || o.status === 'ACCEPTED';
    if (activeTab === 'PREPARING') return o.status === 'PREPARING';
    if (activeTab === 'READY') return o.status === 'READY';
    return true;
  });

  const handleStatusTransition = (orderId: string, nextStatus: OrderSeed['status']) => {
    canteenStore.updateOrderStatus(orderId, nextStatus);
    onRefresh();
  };

  const handleVerifyQRToken = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tokenSearchInput.trim()) return;
    const res = canteenStore.verifyQRAndCompleteOrder(tokenSearchInput.trim());
    setVerificationResult(res);
    onRefresh();
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Fast Actions */}
      <div className="p-6 rounded-3xl glass-card bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border-amber-200/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/25">
            <ChefHat className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-900">Kitchen Preparation Kanban</h2>
            <p className="text-xs text-slate-500">Live order queue routing & redemption verification</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCounterPOS}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl glass-button-primary bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-xs font-bold shadow-md shadow-amber-600/20"
          >
            <PlusCircle className="w-4 h-4" />
            <span>New Counter Cash Order</span>
          </button>
        </div>
      </div>

      {/* QR Code / Token Verification Tool */}
      <div className="p-5 rounded-3xl glass-card border-sky-200/80 bg-sky-50/40 space-y-3">
        <div className="flex items-center gap-2">
          <QrCode className="w-5 h-5 text-sky-600" />
          <h3 className="font-extrabold text-slate-900 text-sm">Scan QR Code or Enter Token Number</h3>
        </div>

        <form onSubmit={handleVerifyQRToken} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="e.g. Enter Token #42 or Scan QR..."
              value={tokenSearchInput}
              onChange={(e) => setTokenSearchInput(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-2xl glass-input text-xs font-semibold text-slate-800"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2 rounded-2xl glass-button-primary text-xs font-bold whitespace-nowrap"
          >
            Verify & Redeem
          </button>
        </form>

        {verificationResult && (
          <div
            className={`p-3 rounded-2xl text-xs font-semibold flex items-center justify-between ${
              verificationResult.success ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
            }`}
          >
            <span>{verificationResult.message}</span>
            <button onClick={() => setVerificationResult(null)} className="text-slate-400 font-bold">×</button>
          </div>
        )}
      </div>

      {/* Queue Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('PREPARING')}
          className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
            activeTab === 'PREPARING' ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          ● Preparing ({orders.filter((o) => o.status === 'PREPARING').length})
        </button>
        <button
          onClick={() => setActiveTab('PENDING')}
          className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
            activeTab === 'PENDING' ? 'bg-sky-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Incoming / Paid ({orders.filter((o) => o.status === 'PAID' || o.status === 'PLACED').length})
        </button>
        <button
          onClick={() => setActiveTab('READY')}
          className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
            activeTab === 'READY' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Ready for Pickup ({orders.filter((o) => o.status === 'READY').length})
        </button>
        <button
          onClick={() => setActiveTab('ALL')}
          className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
            activeTab === 'ALL' ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          All Orders ({orders.length})
        </button>
      </div>

      {/* Kitchen Orders Kanban Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredOrders.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400 font-semibold text-xs">
            No orders in this queue state right now.
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div
              key={order.id}
              className="glass-card rounded-3xl p-4 border-white/80 space-y-3 flex flex-col justify-between"
            >
              <div>
                {/* Header Token & Pickup Slot */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-xl bg-slate-900 text-white text-xs font-black">
                      #{order.tokenNumber}
                    </span>
                    <span className="font-bold text-xs text-slate-800">{order.orderNumber}</span>
                  </div>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                    <Clock className="w-3 h-3 inline mr-1" />
                    {order.pickupSlotTime}
                  </span>
                </div>

                <p className="text-xs text-slate-500 font-medium">Customer: {order.userName}</p>

                {/* Items List */}
                <div className="space-y-1.5 my-3 bg-slate-50 p-2.5 rounded-2xl border border-slate-100 text-xs">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-slate-800 font-semibold">
                      <span>{item.quantity} × {item.name}</span>
                      <span className="text-slate-500">₹{item.subtotal}</span>
                    </div>
                  ))}
                  {order.notes && (
                    <p className="text-[11px] italic text-amber-700 mt-1 border-t border-slate-200 pt-1">
                      Note: {order.notes}
                    </p>
                  )}
                </div>
              </div>

              {/* Status Action Button */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400 uppercase">{order.status}</span>

                {order.status === 'PAID' || order.status === 'PLACED' ? (
                  <button
                    onClick={() => handleStatusTransition(order.id, 'PREPARING')}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-500 text-white font-bold text-xs hover:bg-amber-600 shadow-sm"
                  >
                    Start Preparing →
                  </button>
                ) : order.status === 'PREPARING' ? (
                  <button
                    onClick={() => handleStatusTransition(order.id, 'READY')}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shadow-sm"
                  >
                    Mark Ready for Pickup ✓
                  </button>
                ) : order.status === 'READY' ? (
                  <button
                    onClick={() => handleStatusTransition(order.id, 'PICKED_UP')}
                    className="px-3.5 py-1.5 rounded-xl bg-sky-600 text-white font-bold text-xs hover:bg-sky-700 shadow-sm"
                  >
                    Mark Picked Up ✓
                  </button>
                ) : (
                  <span className="text-emerald-600 text-xs font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Completed
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
