'use client';

import React from 'react';
import { MenuItemSeed } from '@/lib/seed-data';
import { Clock, Plus, Minus, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface MenuItemCardProps {
  item: MenuItemSeed;
  quantityInCart: number;
  onAddToCart: (item: MenuItemSeed) => void;
  onRemoveFromCart: (item: MenuItemSeed) => void;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  quantityInCart,
  onAddToCart,
  onRemoveFromCart,
}) => {
  const isOutOfStock = !item.isAvailable || item.stockQuantity <= 0;
  const isLowStock = item.stockQuantity > 0 && item.stockQuantity <= item.lowStockThreshold;

  return (
    <div
      className={`glass-card rounded-3xl p-4 flex flex-col justify-between relative overflow-hidden border transition-all duration-300 ${
        isOutOfStock ? 'opacity-75 bg-slate-50/80 border-slate-200' : 'border-white/80 hover:shadow-lg'
      }`}
    >
      {/* Top Media & Badges */}
      <div>
        <div className="relative h-36 w-full rounded-2xl overflow-hidden bg-slate-100 mb-3">
          <img
            src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400'}
            alt={item.name}
            className={`w-full h-full object-cover transition-transform duration-500 ${
              isOutOfStock ? 'grayscale opacity-70' : 'hover:scale-105'
            }`}
          />

          {/* Veg / Non-Veg Indicator Badge */}
          <div className="absolute top-2.5 left-2.5 p-1 rounded-lg glass-panel backdrop-blur-md shadow-sm">
            <span
              className={`w-4 h-4 rounded-md border-2 flex items-center justify-center ${
                item.isVeg ? 'border-emerald-600 bg-emerald-50' : 'border-rose-600 bg-rose-50'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`} />
            </span>
          </div>

          {/* Out of Stock Overlay / Low Stock Badge */}
          {isOutOfStock ? (
            <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-rose-600 text-white shadow-lg">
                OUT OF STOCK
              </span>
            </div>
          ) : isLowStock ? (
            <div className="absolute top-2.5 right-2.5">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-white flex items-center gap-1 shadow-sm">
                <AlertTriangle className="w-2.5 h-2.5" />
                Only {item.stockQuantity} Left
              </span>
            </div>
          ) : null}
        </div>

        {/* Item Information */}
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-bold text-slate-900 text-sm leading-snug line-clamp-1">{item.name}</h4>
            <span className="font-extrabold text-slate-900 text-sm whitespace-nowrap">₹{item.price}</span>
          </div>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{item.description}</p>
        </div>
      </div>

      {/* Footer Info & Action */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400">
          <Clock className="w-3 h-3 text-slate-400" />
          <span>~{item.preparationTimeMin} mins</span>
        </div>

        {/* Add / Quantity Counter Button */}
        {isOutOfStock ? (
          <button
            disabled
            className="px-3 py-1.5 rounded-xl bg-slate-200 text-slate-400 text-xs font-semibold cursor-not-allowed"
          >
            Unavailable
          </button>
        ) : quantityInCart === 0 ? (
          <button
            onClick={() => onAddToCart(item)}
            className="flex items-center gap-1 px-3.5 py-1.5 rounded-xl glass-button-primary text-xs font-bold transition-transform active:scale-95"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        ) : (
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-sky-50 border border-sky-200">
            <button
              onClick={() => onRemoveFromCart(item)}
              className="w-6 h-6 rounded-lg bg-white text-sky-700 font-bold flex items-center justify-center hover:bg-sky-100 shadow-sm transition-colors"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="text-xs font-extrabold text-sky-900 px-1">{quantityInCart}</span>
            <button
              onClick={() => onAddToCart(item)}
              className="w-6 h-6 rounded-lg bg-sky-600 text-white font-bold flex items-center justify-center hover:bg-sky-700 shadow-sm transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
