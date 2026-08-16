'use client';

import React from 'react';
import { canteenStore } from '@/lib/store';
import { TrendingUp, Clock, CreditCard, Banknote, ShieldAlert, BarChart3, Users, Sparkles } from 'lucide-react';

export const BentoAnalytics: React.FC = () => {
  const summary = canteenStore.getAnalyticsSummary();
  const waitingTimeReduction = Math.round(
    ((summary.avgWaitBeforeMins - summary.avgWaitAfterMins) / summary.avgWaitBeforeMins) * 100
  );

  return (
    <div className="space-y-6">
      
      {/* Top Banner Header */}
      <div className="p-6 rounded-3xl glass-card bg-gradient-to-r from-sky-600/10 via-indigo-600/5 to-transparent border-sky-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-sky-100 text-sky-800 border border-sky-200">
              Operational Analytics
            </span>
            <span className="text-xs text-slate-500 font-medium">Campus Canteen Governance</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">Campus Canteen Performance & Demand Insights</h2>
          <p className="text-xs text-slate-500">Live operational data tracking queue reduction & revenue reconciliation</p>
        </div>
      </div>

      {/* Bento Grid Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* 🌟 HIGHLIGHT METRIC: Average Student Waiting Time (Core Product Objective!) */}
        <div className="md:col-span-8 glass-card rounded-3xl p-6 border-emerald-200/80 bg-gradient-to-br from-emerald-500/10 via-white to-white space-y-4 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-2xl bg-emerald-500 text-white shadow-md shadow-emerald-500/25">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">Primary Product Metric</p>
                <h3 className="text-base font-bold text-slate-900">Average Student Queue Waiting Time</h3>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-600 text-white shadow-sm">
              ↓ {waitingTimeReduction}% Faster Queue
            </span>
          </div>

          {/* Before vs After Visual Comparison */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            
            {/* Before System */}
            <div className="p-4 rounded-2xl bg-slate-100/90 border border-slate-200 space-y-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase">Before Smart Queue System</span>
              <p className="text-2xl font-black text-slate-700">{summary.avgWaitBeforeMins} Minutes</p>
              <p className="text-[11px] text-slate-500">Physical unorganized queues during lunch peak</p>
            </div>

            {/* After System */}
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 space-y-1 relative">
              <span className="text-[11px] font-bold text-emerald-700 uppercase flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> With CampusBite Slot Control
              </span>
              <p className="text-3xl font-black text-emerald-700">{summary.avgWaitAfterMins} Minutes</p>
              <p className="text-[11px] text-emerald-800 font-medium">Scheduled slot pickup & digital order token pass</p>
            </div>

          </div>
        </div>

        {/* Revenue Breakdown Bento Card */}
        <div className="md:col-span-4 glass-card rounded-3xl p-6 border-sky-200/80 flex flex-col justify-between space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-sky-50 text-sky-600">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Today's Revenue</h4>
              <p className="text-2xl font-black text-slate-900 mt-0.5">₹{summary.totalRevenue.toLocaleString()}</p>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100 text-xs font-semibold">
            <div className="flex justify-between items-center text-sky-700 bg-sky-50 p-2 rounded-xl border border-sky-100">
              <span className="flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5" /> Online UPI / Cards
              </span>
              <span className="font-extrabold">₹{summary.onlineRevenue.toLocaleString()}</span>
            </div>

            <div className="flex justify-between items-center text-emerald-700 bg-emerald-50 p-2 rounded-xl border border-emerald-100">
              <span className="flex items-center gap-1.5">
                <Banknote className="w-3.5 h-3.5" /> Counter Cash
              </span>
              <span className="font-extrabold">₹{summary.cashRevenue.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Peak-Hour Ordering Volume Heatmap / Chart */}
        <div className="md:col-span-12 glass-card rounded-3xl p-6 border-white/80 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-indigo-600" />
              <div>
                <h3 className="font-bold text-slate-900 text-base">Peak-Hour Demand Volume Heatmap</h3>
                <p className="text-xs text-slate-500">Hourly order load distribution across all campus canteens</p>
              </div>
            </div>
            <span className="text-xs font-extrabold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
              Peak: 07:00 PM (160 Orders)
            </span>
          </div>

          {/* Bar Chart Visualizer */}
          <div className="h-44 w-full flex items-end justify-between gap-2 pt-6 px-2 border-b border-slate-200">
            {summary.hourlyPeakData.map((data) => {
              const maxVal = 160;
              const heightPercent = Math.round((data.orders / maxVal) * 100);
              const isPeak = data.orders > 130;

              return (
                <div key={data.hour} className="flex-1 flex flex-col items-center gap-2 group relative">
                  
                  {/* Tooltip on hover */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-10 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded-md whitespace-nowrap shadow-lg z-20 pointer-events-none">
                    {data.orders} orders ({data.avgWaitMins}m wait)
                  </div>

                  {/* Bar */}
                  <div className="w-full bg-slate-100 rounded-t-xl h-full flex items-end overflow-hidden">
                    <div
                      className={`w-full rounded-t-xl transition-all duration-500 ${
                        isPeak
                          ? 'bg-gradient-to-t from-indigo-600 to-sky-400 group-hover:from-indigo-700 group-hover:to-sky-500'
                          : 'bg-gradient-to-t from-sky-500 to-sky-300 group-hover:from-sky-600 group-hover:to-sky-400'
                      }`}
                      style={{ height: `${heightPercent}%` }}
                    />
                  </div>

                  {/* Hour Label */}
                  <span className="text-[10px] font-bold text-slate-500 rotate-[-30deg] sm:rotate-0 tracking-tighter">
                    {data.hour}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
