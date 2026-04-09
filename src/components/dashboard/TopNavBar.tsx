import React from 'react';

export function TopNavBar() {
  return (
    <header className="fixed top-0 right-0 w-[calc(100%-16rem)] h-16 bg-slate-900/80 dark:bg-[#0b1326]/80 backdrop-blur-xl flex items-center justify-between px-8 z-40 font-['Inter'] text-sm">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">search</span>
          <input className="w-full bg-surface-container-lowest border-none rounded-lg pl-10 pr-4 py-2 text-sm text-on-surface placeholder:text-outline focus:ring-2 focus:ring-blue-500/20 transition-all font-body" placeholder="Quick search inventory..." type="text"/>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-on-surface-variant font-medium">Welcome Pharmacist</span>
          <div className="h-4 w-[1px] bg-outline-variant/20 mx-2"></div>
        </div>
        <div className="relative cursor-pointer hover:text-white transition-opacity">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-error rounded-full ring-2 ring-background"></span>
        </div>
        <div className="flex items-center gap-3 ml-4 bg-surface-container-low px-3 py-1.5 rounded-full border border-outline-variant/10">
          <span className="text-[11px] font-bold tracking-wider text-primary">EN</span>
          <span className="text-[11px] font-medium text-outline">AR</span>
        </div>
      </div>
    </header>
  );
}
