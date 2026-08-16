'use client';

import React from 'react';
import { canteenStore, SMSNotificationLog } from '@/lib/store';
import { Bell, Smartphone, X, CheckCircle2, MessageSquare } from 'lucide-react';

interface SMSNotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SMSNotificationCenter: React.FC<SMSNotificationCenterProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const logs = canteenStore.getSMSLogs();

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-sm h-full bg-white/95 backdrop-blur-2xl border-l border-white/80 shadow-2xl flex flex-col justify-between overflow-hidden">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-emerald-500/10">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-emerald-600 text-white">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">SMS Notification Service</h3>
              <p className="text-xs text-slate-500">Live outbound alerts (MSG91 / Twilio Engine)</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Logs */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {logs.length === 0 ? (
            <p className="text-center text-slate-400 text-xs py-10">No SMS notifications sent yet.</p>
          ) : (
            logs.map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-2xl glass-card border-white/80 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 flex items-center gap-1">
                    <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                    {log.recipientPhone}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold">{log.timestamp}</span>
                </div>

                <p className="text-slate-700 font-medium leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  "{log.message}"
                </p>

                <div className="flex justify-between items-center text-[10px]">
                  <span className="font-bold text-slate-400">Order: {log.orderNumber}</span>
                  <span className="text-emerald-700 font-extrabold flex items-center gap-0.5">
                    <CheckCircle2 className="w-3 h-3" /> {log.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-center text-xs text-slate-500">
          Configurable via environment variables (<code>SMS_PROVIDER_API_KEY</code>)
        </div>

      </div>
    </div>
  );
};
