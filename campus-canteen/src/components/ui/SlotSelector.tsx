'use client';

import React from 'react';
import { PickupSlotSeed } from '@/lib/seed-data';
import { Clock, Zap, CalendarCheck, AlertCircle, CheckCircle2 } from 'lucide-react';

interface SlotSelectorProps {
  slots: PickupSlotSeed[];
  orderType: 'IMMEDIATE' | 'SCHEDULED';
  setOrderType: (type: 'IMMEDIATE' | 'SCHEDULED') => void;
  selectedSlotId: string | null;
  onSelectSlot: (slot: PickupSlotSeed) => void;
}

export const SlotSelector: React.FC<SlotSelectorProps> = ({
  slots,
  orderType,
  setOrderType,
  selectedSlotId,
  onSelectSlot,
}) => {
  const availableSlots = slots.filter((s) => !s.isFull);
  const nextAvailableSlot = availableSlots[0];

  return (
    <div className="space-y-4">
      {/* Order Type Toggle Header */}
      <div className="flex items-center justify-between gap-2 p-1 rounded-2xl bg-slate-100/80 border border-slate-200/80">
        <button
          onClick={() => setOrderType('IMMEDIATE')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-all ${
            orderType === 'IMMEDIATE'
              ? 'bg-white text-sky-700 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Zap className="w-3.5 h-3.5 text-amber-500" />
          <span>Order Now (Earliest Slot)</span>
        </button>

        <button
          onClick={() => setOrderType('SCHEDULED')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-all ${
            orderType === 'SCHEDULED'
              ? 'bg-white text-sky-700 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <CalendarCheck className="w-3.5 h-3.5 text-sky-600" />
          <span>Schedule Pickup Time</span>
        </button>
      </div>

      {/* Schedule Slot Selection Grid */}
      {orderType === 'SCHEDULED' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">Select 15-Min Pickup Slot</p>
            <span className="text-[11px] text-slate-500 font-medium">Slot Capacity Controlled</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {slots.map((slot) => {
              const isSelected = selectedSlotId === slot.id;
              const remaining = slot.capacityLimit - slot.currentBookings;
              const percentBooked = Math.round((slot.currentBookings / slot.capacityLimit) * 100);

              return (
                <button
                  key={slot.id}
                  disabled={slot.isFull}
                  onClick={() => onSelectSlot(slot)}
                  className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden ${
                    slot.isFull
                      ? 'bg-slate-100 border-slate-200 opacity-60 cursor-not-allowed'
                      : isSelected
                      ? 'bg-sky-50/90 border-sky-500 ring-2 ring-sky-500/20 shadow-md'
                      : 'glass-card border-white/80 hover:border-sky-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-sky-600" />
                      {slot.slotTimeLabel}
                    </span>

                    {slot.isFull ? (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-rose-600 text-white uppercase">
                        FULL
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-slate-600">
                        {remaining}/{slot.capacityLimit} slots
                      </span>
                    )}
                  </div>

                  {/* Slot Capacity Meter */}
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        slot.isFull
                          ? 'bg-rose-500'
                          : percentBooked > 75
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${percentBooked}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Next Available Recommendation Helper if selected is full */}
          {nextAvailableSlot && (
            <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 flex items-center gap-2 text-xs text-sky-900">
              <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
              <span>
                Recommended available slot: <strong>{nextAvailableSlot.slotTimeLabel}</strong> ({nextAvailableSlot.capacityLimit - nextAvailableSlot.currentBookings} slots left)
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
