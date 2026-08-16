'use client';

import React, { useState } from 'react';
import { User, Shield, ChefHat, Building2, Crown, Sparkles, Check, ChevronDown } from 'lucide-react';
import { canteenStore } from '@/lib/store';
import { UserSeed } from '@/lib/seed-data';

interface RoleSwitcherProps {
  onRoleChange?: (user: UserSeed) => void;
}

export const RoleSwitcher: React.FC<RoleSwitcherProps> = ({ onRoleChange }) => {
  const [currentUser, setCurrentUser] = useState<UserSeed>(canteenStore.getCurrentUser());
  const [isOpen, setIsOpen] = useState(false);

  const roles: { role: UserSeed['role']; label: string; icon: React.ReactNode; color: string }[] = [
    { role: 'STUDENT', label: 'Student Portal', icon: <User className="w-4 h-4" />, color: 'text-sky-600 bg-sky-50 border-sky-200' },
    { role: 'FACULTY', label: 'Faculty Member', icon: <Sparkles className="w-4 h-4" />, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
    { role: 'CANTEEN_OPERATOR', label: 'Kitchen Operator', icon: <ChefHat className="w-4 h-4" />, color: 'text-amber-600 bg-amber-50 border-amber-200' },
    { role: 'CANTEEN_MANAGER', label: 'Canteen Manager', icon: <Building2 className="w-4 h-4" />, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
    { role: 'ADMIN', label: 'Campus Admin', icon: <Shield className="w-4 h-4" />, color: 'text-purple-600 bg-purple-50 border-purple-200' },
  ];

  const handleSelectRole = (role: UserSeed['role']) => {
    const updatedUser = canteenStore.setCurrentUserRole(role);
    setCurrentUser(updatedUser);
    setIsOpen(false);
    if (onRoleChange) onRoleChange(updatedUser);
  };

  const currentRoleConfig = roles.find((r) => r.role === currentUser.role) || roles[0];

  return (
    <div className="relative z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-pill hover:shadow-md transition-all text-xs font-semibold text-slate-700"
      >
        <span className={`p-1 rounded-full border ${currentRoleConfig.color}`}>
          {currentRoleConfig.icon}
        </span>
        <div className="text-left hidden sm:block">
          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider leading-none">Demo View</p>
          <p className="text-xs font-semibold text-slate-800 leading-tight">{currentRoleConfig.label}</p>
        </div>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 glass-card rounded-2xl p-2 shadow-2xl border border-white/80 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="px-3 py-2 border-b border-slate-100 mb-1">
            <p className="text-xs font-bold text-slate-900">Switch Role View</p>
            <p className="text-[11px] text-slate-500">Test multi-role permissions live</p>
          </div>
          <div className="space-y-1">
            {roles.map((r) => {
              const isSelected = currentUser.role === r.role;
              return (
                <button
                  key={r.role}
                  onClick={() => handleSelectRole(r.role)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    isSelected ? 'bg-sky-50 text-sky-700 font-semibold' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`p-1 rounded-lg border ${r.color}`}>{r.icon}</span>
                    <span>{r.label}</span>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-sky-600" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
