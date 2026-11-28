import React, { useState } from 'react';
import { AlertCircle, ChevronDown, ChevronUp, CheckCircle } from 'lucide-react';

export const PendingItemsBanner = ({ pendingItems }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-amber-100/90 border-b border-amber-300/80 px-4 py-2.5 text-xs text-amber-950 font-sans shadow-sm">
      <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-800 shrink-0" />
          <span className="font-semibold text-[11px] sm:text-xs">
            Review Mode: 4 items awaiting host family confirmation
          </span>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-900 hover:text-amber-950 underline underline-offset-2 shrink-0"
        >
          <span>{expanded ? 'Hide Details' : 'View Items'}</span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {expanded && (
        <div className="max-w-xl mx-auto mt-2.5 pt-2.5 border-t border-amber-300/70 space-y-2">
          {pendingItems.map((item) => (
            <div key={item.id} className="bg-white/80 rounded-lg p-2 border border-amber-200 text-[11px]">
              <div className="font-semibold text-amber-950 flex items-center justify-between">
                <span>{item.label}</span>
                <span className="text-[10px] uppercase tracking-wider text-amber-700 font-bold bg-amber-50 px-1.5 py-0.5 rounded">
                  Pending
                </span>
              </div>
              <p className="text-neutral-700 mt-0.5">{item.detail}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
