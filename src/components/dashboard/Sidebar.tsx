import React from 'react';
import Image from 'next/image';

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-slate-900/80 dark:bg-[#0b1326]/80 backdrop-blur-xl shadow-2xl shadow-black/40 flex flex-col py-8 px-4 z-50 font-['Inter'] antialiased">
      <div className="mb-12 px-2 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-container to-primary flex items-center justify-center">
          <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>medical_services</span>
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white leading-none">LocatMed</h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-outline mt-1">Clinical Curator</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1">
        <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 dark:text-[#c3c6d7] hover:bg-slate-800/40 dark:hover:bg-[#222a3d]/50 transition-colors cursor-pointer active:scale-95 duration-200" href="/dashboard">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-sm font-medium">Dashboard</span>
        </a>
        <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-blue-400 dark:text-[#b4c5ff] font-semibold border-r-2 border-[#2563EB] bg-slate-800/40 dark:hover:bg-[#222a3d]/50 transition-colors cursor-pointer active:scale-95 duration-200" href="/dashboard">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>inventory_2</span>
          <span className="text-sm font-medium">Inventory</span>
        </a>
        <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 dark:text-[#c3c6d7] hover:bg-slate-800/40 dark:hover:bg-[#222a3d]/50 transition-colors cursor-pointer active:scale-95 duration-200" href="#">
          <span className="material-symbols-outlined">payments</span>
          <span className="text-sm font-medium">Sales</span>
        </a>
        <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 dark:text-[#c3c6d7] hover:bg-slate-800/40 dark:hover:bg-[#222a3d]/50 transition-colors cursor-pointer active:scale-95 duration-200" href="#">
          <span className="material-symbols-outlined">history_toggle_off</span>
          <span className="text-sm font-medium">Expiry Tracking</span>
        </a>
        <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 dark:text-[#c3c6d7] hover:bg-slate-800/40 dark:hover:bg-[#222a3d]/50 transition-colors cursor-pointer active:scale-95 duration-200" href="#">
          <span className="material-symbols-outlined">settings</span>
          <span className="text-sm font-medium">Settings</span>
        </a>
      </nav>
      <div className="mt-auto pt-8 border-t border-outline-variant/10">
        <div className="bg-surface-container-high rounded-xl p-4 flex items-center gap-3">
          <Image 
            alt="Pharmacist" 
            className="w-10 h-10 rounded-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXBqmsrSGA640spNAIvMW3phgf2CGHKC0AS4hFJax74w9mAwG6d76s1BkUzFDvyYhqHxTbVkpdfVZqGrwlyFzv0q1oXFBA9NOGS5R5b_hfff-ScERV6tnjgvJQWp_RgitQdCHloNVbfMxT0IvPbdpEP_7HRHdNW7KbEXC1ZO2vA2guaxvyuOfjhM_BlC38cnzUkVmBiYj7TyTifFTS-P6fJEskOO0O4dGCmsVFEYdfAO6qaYVTixNVQ988TQuTljhVLCZjOwCjlCw" 
            width={40}
            height={40}
            unoptimized
          />
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-white truncate">Dr. Sarah Mansour</p>
            <p className="text-[10px] text-outline truncate">Chief Pharmacist</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
