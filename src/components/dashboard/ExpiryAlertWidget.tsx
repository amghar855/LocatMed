import React from 'react';

export function ExpiryAlertWidget() {
  return (
    <div className="mt-8 grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-5 bg-gradient-to-br from-surface-container-high to-surface-container-lowest rounded-xl p-6 border-l-4 border-error/50">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h4 className="text-lg font-bold text-white mb-1">Immediate Action Required</h4>
            <p className="text-xs text-on-surface-variant">Batch #4421 - Heparin Sodium is expiring in 12 days.</p>
          </div>
          <span className="material-symbols-outlined text-error">priority_high</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-[11px] font-bold uppercase tracking-widest text-error hover:underline cursor-pointer">Mark for Disposal</button>
          <button className="text-[11px] font-bold uppercase tracking-widest text-outline hover:text-white transition-colors cursor-pointer">Transfer Stock</button>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-7 bg-surface-container-low/50 backdrop-blur-md rounded-xl p-6 flex items-center justify-between border border-outline-variant/5">
        <div className="flex items-center gap-6">
          <div className="relative w-16 h-16 flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-surface-container-highest" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="4"></circle>
              <circle className="text-primary" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeDasharray="175" strokeDashoffset="40" strokeWidth="4"></circle>
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white">78%</span>
          </div>
          <div>
            <p className="text-sm font-bold text-white">Inventory Optimization</p>
            <p className="text-xs text-outline">Your stock turnover is 15% higher than medical benchmarks this quarter.</p>
          </div>
        </div>
        <button className="px-4 py-2 bg-surface-container-high hover:bg-surface-container-highest text-white text-[11px] font-bold uppercase rounded-lg transition-colors whitespace-nowrap cursor-pointer">View Report</button>
      </div>
    </div>
  );
}
