'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, Utensils, Bell, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { RoleSwitcher } from './RoleSwitcher';
import { UserSeed } from '@/lib/seed-data';

interface NavbarProps {
  currentUser: UserSeed;
  onRoleChange: (user: UserSeed) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSMSLogs: () => void;
  activeTab: 'home' | 'menu' | 'orders' | 'kitchen' | 'analytics';
  setActiveTab: (tab: 'home' | 'menu' | 'orders' | 'kitchen' | 'analytics') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onRoleChange,
  cartCount,
  onOpenCart,
  onOpenSMSLogs,
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
}) => {
  const isStudentOrFaculty = currentUser.role === 'STUDENT' || currentUser.role === 'FACULTY';
  const isOperator = currentUser.role === 'CANTEEN_OPERATOR';
  const isAdminOrManager = currentUser.role === 'CANTEEN_MANAGER' || currentUser.role === 'ADMIN' || currentUser.role === 'SUPER_ADMIN';

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/75 border-b border-white/60 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Domain */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-600 via-sky-500 to-emerald-400 p-0.5 shadow-md shadow-sky-500/20 flex items-center justify-center">
              <div className="w-full h-full bg-white/90 rounded-[14px] flex items-center justify-center backdrop-blur-sm">
                <Utensils className="w-5 h-5 text-sky-600" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight bg-gradient-to-r from-slate-900 via-sky-950 to-slate-800 bg-clip-text text-transparent">
                  CampusBite
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                  <ShieldCheck className="w-2.5 h-2.5 mr-0.5" /> @college.edu
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">Smart Canteen & Queue Management</p>
            </div>
          </div>

          {/* Navigation Links for Role */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/70 p-1 rounded-2xl border border-slate-200/60">
            {isStudentOrFaculty && (
              <>
                <button
                  onClick={() => setActiveTab('home')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeTab === 'home' ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Home
                </button>
                <button
                  onClick={() => setActiveTab('menu')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeTab === 'menu' ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Today's Menu
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeTab === 'orders' ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  My Orders
                </button>
              </>
            )}

            {(isOperator || isAdminOrManager) && (
              <button
                onClick={() => setActiveTab('kitchen')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'kitchen' ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Kitchen Kanban & QR
              </button>
            )}

            {isAdminOrManager && (
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'analytics' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Admin Analytics
              </button>
            )}
          </nav>

          {/* Search Bar */}
          {activeTab === 'menu' && (
            <div className="relative flex-1 max-w-xs hidden lg:block">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search Biryani, Dosa, Chai..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl glass-input text-xs text-slate-800 placeholder:text-slate-400"
              />
            </div>
          )}

          {/* Right Actions & Utilities */}
          <div className="flex items-center gap-2">
            
            {/* SMS Notification Center Trigger */}
            <button
              onClick={onOpenSMSLogs}
              title="View Simulated Outbound SMS Alerts"
              className="p-2 rounded-2xl glass-pill hover:bg-slate-100/80 text-slate-600 hover:text-slate-900 relative transition-all"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500" />
            </button>

            {/* Cart Button for Students/Faculty */}
            {isStudentOrFaculty && (
              <button
                onClick={onOpenCart}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-2xl glass-button-primary text-xs font-semibold relative"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Cart</span>
                {cartCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-white text-sky-700 font-extrabold text-[11px] flex items-center justify-center shadow-sm">
                    {cartCount}
                  </span>
                )}
              </button>
            )}

            {/* Live Role Switcher */}
            <RoleSwitcher onRoleChange={onRoleChange} />
          </div>

        </div>
      </div>
    </header>
  );
};
