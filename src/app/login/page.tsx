"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    await signIn("credentials", {
      email,
      password,
      callbackUrl: "/dashboard",
    });
  };

  const authError = searchParams.get("error");
  const displayError =
    error ||
    (authError ? "Invalid Email or Password. Please try again." : "");

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1326] p-4 text-white font-body">
      <div className="max-w-md w-full bg-[#131b2e] p-8 rounded-[2rem] shadow-2xl border border-white/5">
        
        <div className="flex flex-col items-center justify-center gap-3 mb-8">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-[#2563eb] to-[#b4c5ff] flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-[36px]">local_pharmacy</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white font-headline tracking-tight mt-2">PharmaFind</h2>
          <p className="text-on-surface-variant text-sm font-medium">Pharmacist Dashboard Access</p>
        </div>

        {displayError && (
          <div className="bg-[#690005]/20 border border-[#690005]/50 text-[#ffb4ab] p-4 rounded-xl mb-6 text-sm text-center font-medium animate-in fade-in zoom-in duration-300">
            {displayError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="block text-xs text-outline font-bold tracking-widest uppercase">Email</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-[20px]">mail</span>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="pharmacist@example.com"
                className="w-full bg-[#060e20] border border-[#434655]/50 text-[#dae2fd] rounded-xl pl-12 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#2563eb]/50 transition-all"
                required
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs text-outline font-bold tracking-widest uppercase">Password</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-[20px]">lock</span>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#060e20] border border-[#434655]/50 text-[#dae2fd] rounded-xl pl-12 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#2563eb]/50 transition-all"
                required
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-[#2563eb] text-white font-bold rounded-xl py-4 mt-8 hover:bg-[#0053db] hover:shadow-lg hover:shadow-[#2563eb]/20 active:scale-95 transition-all text-sm flex justify-center items-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
            ) : (
              <span className="material-symbols-outlined text-[18px]">login</span>
            )}
            {isLoading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
