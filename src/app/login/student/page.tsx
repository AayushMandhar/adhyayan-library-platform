'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Mail, Lock, Sparkles, ArrowRight, Smartphone } from 'lucide-react';
import Link from 'next/link';

export default function StudentLogin() {
  const router = useRouter();
  const [tab, setTab] = useState<'password' | 'otp'>('password');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState('');

  const handlePasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    
    // Default student login
    localStorage.setItem('role', 'student');
    // Save active student ID for dashboard lookup
    if (email.includes('priya')) {
      localStorage.setItem('student_id', 'AD-2026-003');
      localStorage.setItem('user_name', 'Priya Sharma');
    } else {
      localStorage.setItem('student_id', 'AD-2026-001');
      localStorage.setItem('user_name', 'Abhishek Yadav');
    }
    router.push('/dashboard/student');
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length !== 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    setOtpSent(true);
    setError('');
  };

  const handleOtpLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) {
      setError('Please enter the verification OTP.');
      return;
    }
    localStorage.setItem('role', 'student');
    localStorage.setItem('student_id', 'AD-2026-001');
    localStorage.setItem('user_name', 'Abhishek Yadav');
    router.push('/dashboard/student');
  };

  const handleQuickLogin = (demoStudent: 'abhishek' | 'priya') => {
    localStorage.setItem('role', 'student');
    if (demoStudent === 'priya') {
      localStorage.setItem('student_id', 'AD-2026-003');
      localStorage.setItem('user_name', 'Priya Sharma');
    } else {
      localStorage.setItem('student_id', 'AD-2026-001');
      localStorage.setItem('user_name', 'Abhishek Yadav');
    }
    router.push('/dashboard/student');
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 grid-bg">
      <div className="absolute top-[20%] left-[-10%] h-[450px] w-[450px] rounded-full bg-blue-600/5 blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md space-y-8">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/10 text-blue-500 border border-blue-500/20 mb-2">
            <ShieldCheck className="h-6 w-6" />
          </Link>
          <h2 className="text-2xl font-black tracking-tight text-white">Student Portal Login</h2>
          <p className="text-xs text-zinc-400">Access your seat details, fee status, and attendance ledger.</p>
        </div>

        {/* Login Card */}
        <div className="glass-card rounded-3xl border border-zinc-800 p-6 md:p-8 space-y-6 shadow-2xl">
          
          {/* Tabs */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-zinc-900 border border-zinc-800">
            <button
              onClick={() => { setTab('password'); setError(''); }}
              className={`rounded-lg py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                tab === 'password' ? 'bg-blue-600 text-white shadow-lg' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Password
            </button>
            <button
              onClick={() => { setTab('otp'); setError(''); }}
              className={`rounded-lg py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                tab === 'otp' ? 'bg-blue-600 text-white shadow-lg' : 'text-zinc-400 hover:text-white'
              }`}
            >
              OTP Login
            </button>
          </div>

          {error && (
            <div className="rounded-xl bg-red-950/40 border border-red-900/40 p-3 text-center text-xs text-red-400">
              {error}
            </div>
          )}

          {tab === 'password' ? (
            <form onSubmit={handlePasswordLogin} className="space-y-4 text-left">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                  <input
                    type="email"
                    required
                    placeholder="student@adhyayan.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 pl-11 pr-4 py-3.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Password</label>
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

              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 text-xs text-zinc-400 cursor-pointer">
                  <input type="checkbox" className="rounded bg-zinc-900 border-zinc-800 text-blue-500 focus:ring-0 focus:ring-offset-0" />
                  Remember me
                </label>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-3.5 text-xs font-bold text-white shadow-lg hover:bg-blue-500 cursor-pointer"
              >
                Log In
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <div className="space-y-4 text-left">
              {!otpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Registered Mobile Number</label>
                    <div className="relative">
                      <Smartphone className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        placeholder="e.g. 9876543210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 pl-11 pr-4 py-3.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-3.5 text-xs font-bold text-white shadow-lg hover:bg-blue-500 cursor-pointer"
                  >
                    Send One-Time OTP
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleOtpLogin} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Enter 6-Digit OTP</label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      placeholder="e.g. 123456"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="w-full text-center rounded-xl border border-zinc-800 bg-zinc-900/50 py-3.5 text-sm tracking-widest text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    />
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-zinc-500">
                    <span>Sent code to +91 {phone}</span>
                    <button type="button" onClick={() => setOtpSent(false)} className="text-blue-400 hover:underline">Change Number</button>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-3.5 text-xs font-bold text-white shadow-lg hover:bg-blue-500 cursor-pointer"
                  >
                    Verify & Log In
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-x-0 h-px bg-zinc-800" />
            <span className="relative px-3 text-[10px] text-zinc-500 bg-[#161618] uppercase tracking-wider font-bold">Or Demo Fast Access</span>
          </div>

          {/* Quick Demo Logins */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleQuickLogin('abhishek')}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 text-[10px] font-bold py-3 px-2 text-zinc-300"
            >
              Demo: Abhishek
            </button>
            <button
              onClick={() => handleQuickLogin('priya')}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 text-[10px] font-bold py-3 px-2 text-zinc-300"
            >
              Demo: Priya (Late)
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
