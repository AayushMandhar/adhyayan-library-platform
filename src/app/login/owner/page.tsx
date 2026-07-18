'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldAlert, Mail, Lock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function OwnerLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all details.');
      return;
    }
    
    // Simulate role writing
    localStorage.setItem('role', 'owner');
    localStorage.setItem('user_name', 'Harpal Singh (Owner)');
    router.push('/dashboard/owner');
  };

  const handleQuickLogin = () => {
    localStorage.setItem('role', 'owner');
    localStorage.setItem('user_name', 'Harpal Singh (Owner)');
    router.push('/dashboard/owner');
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 grid-bg">
      <div className="absolute top-[20%] left-[-10%] h-[450px] w-[450px] rounded-full bg-blue-600/5 blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md space-y-8">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/10 text-blue-500 border border-blue-500/20 mb-2">
            <ShieldAlert className="h-6 w-6" />
          </Link>
          <h2 className="text-2xl font-black tracking-tight text-white">Owner Administration</h2>
          <p className="text-xs text-zinc-400">Log in to check live seats, approve admission requests, and collect fees.</p>
        </div>

        {/* Login Card */}
        <div className="glass-card rounded-3xl border border-zinc-800 p-6 md:p-8 space-y-6 shadow-2xl">
          
          {error && (
            <div className="rounded-xl bg-red-950/40 border border-red-900/40 p-3 text-center text-xs text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Admin Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                <input
                  type="email"
                  required
                  placeholder="owner@adhyayan.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 pl-11 pr-4 py-3.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Admin Password</label>
                <button type="button" className="text-[10px] text-blue-400 hover:underline">Forgot?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 pl-11 pr-4 py-3.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-3.5 text-xs font-bold text-white shadow-lg hover:bg-blue-500 cursor-pointer"
            >
              Access Dashboard
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-x-0 h-px bg-zinc-800" />
            <span className="relative px-3 text-[10px] text-zinc-500 bg-[#161618] uppercase tracking-wider font-bold">Or Demo Fast Access</span>
          </div>

          {/* Quick Demo Login */}
          <button
            onClick={handleQuickLogin}
            className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800/80 text-xs font-bold py-3.5 px-4 text-zinc-300 border border-zinc-800"
          >
            Demo: Log In as Owner (Harpal Singh)
          </button>

        </div>

      </div>
    </div>
  );
}
