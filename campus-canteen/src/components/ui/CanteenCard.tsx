'use client';

import React from 'react';
import { CanteenSeed } from '@/lib/seed-data';
import { MapPin, Clock, Users, ArrowRight, ShieldCheck } from 'lucide-react';

interface CanteenCardProps {
  canteen: CanteenSeed;
  isSelected: boolean;
  onSelect: () => void;
}

export const CanteenCard: React.FC<CanteenCardProps> = ({ canteen, isSelected, onSelect }) => {
  const queueColor =
    canteen.queueLoadStatus === 'LOW'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : canteen.queueLoadStatus === 'MODERATE'
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-rose-50 text-rose-700 border-rose-200';

  return (
    <div
      onClick={onSelect}
      className={`glass-card rounded-3xl overflow-hidden cursor-pointer group border transition-all duration-300 ${
        isSelected
          ? 'border-sky-500 ring-4 ring-sky-500/10 shadow-xl scale-[1.01]'
          : 'border-white/80 hover:border-sky-300'
      }`}
    >
      {/* Canteen Cover Image with Glass Overlay */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        <img
          src={canteen.image}
          alt={canteen.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase backdrop-blur-md shadow-sm ${
              canteen.isOpen
                ? 'bg-emerald-500/90 text-white border border-emerald-400/30'
                : 'bg-slate-800/90 text-slate-300 border border-slate-700'
            }`}
          >
            {canteen.isOpen ? '● OPEN' : 'CLOSED'}
          </span>

          <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border backdrop-blur-md ${queueColor}`}>
            <Users className="w-3 h-3 inline mr-1" />
            {canteen.queueLoadStatus} CROWD
          </span>
        </div>

        {/* Canteen Name Overlay */}
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <h3 className="text-lg font-bold tracking-tight text-white drop-shadow-md">{canteen.name}</h3>
          <p className="text-xs text-slate-200 flex items-center gap-1 font-medium mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            {canteen.location}
          </p>
        </div>
      </div>

      {/* Card Content & Action */}
      <div className="p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span>{canteen.openTime} – {canteen.closeTime}</span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl glass-button-primary text-xs font-semibold group-hover:translate-x-0.5 transition-all"
        >
          <span>View Menu</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
