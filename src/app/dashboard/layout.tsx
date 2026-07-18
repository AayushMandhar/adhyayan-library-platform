'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  BookOpen, LayoutDashboard, Calendar, Users, 
  Settings, LogOut, ArrowLeft, Menu, X, DollarSign, Armchair
} from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [role, setRole] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userRole = localStorage.getItem('role');
    const name = localStorage.getItem('user_name');
    
    if (!userRole) {
      router.push('/');
      return;
    }

    setRole(userRole);
    setUserName(name);
    setLoading(false);
  }, [pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem('role');
    localStorage.removeItem('user_name');
    localStorage.removeItem('student_id');
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-400">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
          <span className="text-xs font-semibold">Loading Portal...</span>
        </div>
      </div>
    );
  }

  // Layout for student (simplified top-header layout)
  if (role === 'student') {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col">
        {/* Student Dashboard Header */}
        <header className="border-b border-zinc-800 bg-zinc-900/40 backdrop-blur-md sticky top-0 z-40 px-4 py-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                <BookOpen className="h-4.5 w-4.5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold tracking-tight text-white">ADHYAYAN</span>
                <span className="text-[9px] text-zinc-400 -mt-1 font-medium tracking-widest">PORTAL</span>
              </div>
            </Link>

            <div className="flex items-center gap-3">
              <span className="text-xs text-zinc-400 hidden sm:inline">Logged in as: <strong className="text-white">{userName}</strong></span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded-lg bg-red-950/30 border border-red-900/30 px-3 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-950/60 transition-all cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-grow">{children}</main>
      </div>
    );
  }

  // Layout for owner (sidebar layout)
  const ownerLinks = [
    { name: 'Overview', path: '/dashboard/owner', icon: LayoutDashboard },
    { name: 'Seat Map', path: '/dashboard/owner/seats', icon: Armchair },
    { name: 'Fee Ledger', path: '/dashboard/owner/fees', icon: DollarSign },
    { name: 'Admissions', path: '/dashboard/owner/admissions', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      {/* Sidebar (Desktop) */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-zinc-800 bg-zinc-900/20 shrink-0">
        {/* Brand */}
        <div className="h-16 flex items-center px-6 border-b border-zinc-850">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500 border border-blue-500/20">
              <BookOpen className="h-4.5 w-4.5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold tracking-tight text-white">ADHYAYAN</span>
              <span className="text-[9px] text-zinc-400 -mt-1 font-medium tracking-widest">CONSOLE</span>
            </div>
          </Link>
        </div>

        {/* Links */}
        <nav className="flex-grow p-4 space-y-1.5 text-left">
          {ownerLinks.map((link) => {
            const Icon = link.icon;
            const isLinkActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  isLinkActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Footer actions */}
        <div className="p-4 border-t border-zinc-850 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs text-zinc-400 hover:text-white hover:bg-zinc-900/50"
          >
            <ArrowLeft className="h-4 w-4 text-blue-500" />
            Back to Website
          </Link>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-xl px-4 py-2.5 text-xs text-red-400 hover:bg-red-950/30"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)}>
          <div 
            className="w-64 h-full bg-zinc-950 border-r border-zinc-850 p-4 space-y-6 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500 border border-blue-500/20">
                    <BookOpen className="h-4.5 w-4.5" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-bold tracking-tight text-white">ADHYAYAN</span>
                    <span className="text-[9px] text-zinc-400 -mt-1 font-medium tracking-widest">CONSOLE</span>
                  </div>
                </Link>
                <button onClick={() => setSidebarOpen(false)} className="text-zinc-400 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="space-y-1.5 text-left">
                {ownerLinks.map((link) => {
                  const Icon = link.icon;
                  const isLinkActive = pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      href={link.path}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-colors ${
                        isLinkActive
                          ? 'bg-blue-600 text-white'
                          : 'text-zinc-400 hover:bg-zinc-900/60'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                      {link.name}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-zinc-850 pt-4 space-y-2">
              <Link
                href="/"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs text-zinc-400 hover:text-white hover:bg-zinc-900"
              >
                <ArrowLeft className="h-4 w-4 text-blue-500" />
                Back to Website
              </Link>
              <button
                onClick={() => { handleLogout(); setSidebarOpen(false); }}
                className="flex w-full items-center gap-2 rounded-xl px-4 py-2.5 text-xs text-red-400 hover:bg-red-950/30"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main content wrapper */}
      <div className="flex-grow flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 flex items-center justify-between px-4 border-b border-zinc-800 bg-zinc-900/40 backdrop-blur-md sticky top-0 z-40">
          <button onClick={() => setSidebarOpen(true)} className="text-zinc-400 hover:text-white">
            <Menu className="h-6 w-6" />
          </button>
          
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500 border border-blue-500/20">
              <BookOpen className="h-4 w-4" />
            </div>
            <span className="text-xs font-bold tracking-wider text-white">ADHYAYAN</span>
          </Link>

          <span className="text-[10px] text-zinc-500 font-bold uppercase">Owner</span>
        </header>

        {/* Page children */}
        <div className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
