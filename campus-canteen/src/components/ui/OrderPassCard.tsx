'use client';

import React, { useEffect, useState } from 'react';
import { OrderSeed } from '@/lib/seed-data';
import { Clock, MapPin, CheckCircle2, QrCode, AlertCircle, RefreshCw, XCircle } from 'lucide-react';
import QRCode from 'qrcode';
import { canteenStore } from '@/lib/store';

interface OrderPassCardProps {
  order: OrderSeed;
  onUpdateStatus?: () => void;
  onReorder?: (order: OrderSeed) => void;
}

export const OrderPassCard: React.FC<OrderPassCardProps> = ({ order, onUpdateStatus, onReorder }) => {
  const [qrSvg, setQrSvg] = useState<string>('');

  useEffect(() => {
    QRCode.toString(order.qrCodePayload, { type: 'svg', margin: 1, width: 140 }, (err: Error | null, svg?: string) => {
      if (!err && svg) {
        setQrSvg(svg);
      }
    });
  }, [order.qrCodePayload]);

  const steps: { status: OrderSeed['status']; label: string }[] = [
    { status: 'PLACED', label: 'Placed' },
    { status: 'PAID', label: 'Paid' },
    { status: 'PREPARING', label: 'Kitchen Prep' },
    { status: 'READY', label: 'Ready for Pickup' },
    { status: 'PICKED_UP', label: 'Collected' },
  ];

  const currentStepIndex = steps.findIndex((s) => s.status === order.status);

  const handleCancelOrder = () => {
    if (order.status === 'PREPARING' || order.status === 'READY' || order.status === 'PICKED_UP') {
      alert('Order cannot be cancelled because kitchen preparation has already started.');
      return;
    }
    if (confirm('Are you sure you want to cancel this order?')) {
      canteenStore.updateOrderStatus(order.id, 'CANCELLED');
      if (onUpdateStatus) onUpdateStatus();
    }
  };

  return (
    <div className="glass-card rounded-3xl p-5 border-white/80 space-y-5 shadow-xl relative overflow-hidden">
      
      {/* Top Pass Ticket Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Order ID</span>
            <span className="font-extrabold text-base text-slate-900">{order.orderNumber}</span>
          </div>
          <p className="text-xs text-slate-500 font-medium">{order.canteenName}</p>
        </div>

        {/* Big Token Number Display */}
        <div className="px-4 py-2 rounded-2xl bg-gradient-to-br from-sky-600 to-sky-700 text-white text-center shadow-lg shadow-sky-500/25">
          <p className="text-[10px] font-bold uppercase tracking-widest text-sky-200">Token</p>
          <p className="text-2xl font-black tracking-tight leading-none">#{order.tokenNumber}</p>
        </div>
      </div>

      {/* Live Order Timeline Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-slate-700">
          <span>Order Lifecycle Progress</span>
          <span className="text-sky-600 uppercase tracking-wider">{order.status}</span>
        </div>

        <div className="flex items-center justify-between relative px-2">
          {/* Progress Connecting Line */}
          <div className="absolute left-6 right-6 top-3 h-1 bg-slate-200 -z-0" />
          <div
            className="absolute left-6 top-3 h-1 bg-sky-500 transition-all duration-500 -z-0"
            style={{ width: `${Math.max(0, (currentStepIndex / (steps.length - 1)) * 90)}%` }}
          />

          {steps.map((step, idx) => {
            const isCompleted = currentStepIndex >= idx;
            const isCurrent = currentStepIndex === idx;

            return (
              <div key={step.status} className="flex flex-col items-center gap-1 z-10">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isCompleted
                      ? 'bg-sky-600 text-white ring-4 ring-sky-100 shadow-md'
                      : 'bg-white text-slate-400 border-2 border-slate-300'
                  } ${isCurrent ? 'animate-bounce' : ''}`}
                >
                  {isCompleted ? '✓' : idx + 1}
                </div>
                <span
                  className={`text-[10px] font-semibold tracking-tight hidden sm:block ${
                    isCompleted ? 'text-slate-800' : 'text-slate-400'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Middle QR Code & Pickup Information Grid */}
      <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        
        {/* QR Code Graphic */}
        <div className="md:col-span-4 flex flex-col items-center justify-center p-3 bg-white rounded-xl shadow-sm border border-slate-100 text-center">
          {qrSvg ? (
            <div
              className="w-32 h-32 flex items-center justify-center"
              dangerouslySetInnerHTML={{ __html: qrSvg }}
            />
          ) : (
            <QrCode className="w-24 h-24 text-slate-400" />
          )}
          <p className="text-[10px] font-mono text-slate-500 mt-1 uppercase tracking-wider">Scan at counter</p>
        </div>

        {/* Order Details */}
        <div className="md:col-span-8 space-y-2 text-xs">
          <div className="flex items-center gap-1.5 text-slate-700">
            <MapPin className="w-4 h-4 text-sky-600 shrink-0" />
            <span>Counter: <strong>{order.counterName}</strong></span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-700">
            <Clock className="w-4 h-4 text-amber-500 shrink-0" />
            <span>Pickup Time: <strong>{order.pickupSlotTime}</strong></span>
          </div>

          <div className="pt-2 border-t border-slate-200 space-y-1">
            <p className="font-bold text-slate-800">Items Ordered:</p>
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between text-slate-600 text-xs">
                <span>{item.quantity} × {item.name}</span>
                <span className="font-semibold text-slate-800">₹{item.subtotal}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 flex justify-between font-extrabold text-slate-900 text-sm">
            <span>Total Paid</span>
            <span className="text-sky-600">₹{order.totalAmount} ({order.paymentMethod.replace('ONLINE_', '')})</span>
          </div>
        </div>

      </div>

      {/* Card Actions */}
      <div className="flex items-center justify-between gap-2 text-xs">
        {order.status === 'PLACED' || order.status === 'PAID' ? (
          <button
            onClick={handleCancelOrder}
            className="flex items-center gap-1 text-rose-600 font-semibold hover:underline"
          >
            <XCircle className="w-3.5 h-3.5" /> Cancel Order
          </button>
        ) : (
          <span className="text-slate-400 text-[11px]">
            {order.status === 'PICKED_UP' ? '✅ Order Completed' : '🔒 Preparation started (cancellation locked)'}
          </span>
        )}

        {onReorder && (
          <button
            onClick={() => onReorder(order)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl glass-button-secondary font-bold text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reorder Items
          </button>
        )}
      </div>

    </div>
  );
};
