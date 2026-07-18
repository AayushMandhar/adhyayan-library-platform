'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, Menu, X, LogOut, LayoutDashboard, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);

  // Read login state on load and path changes
  useEffect(() => {
    const role = localStorage.getItem('role');
    const name = localStorage.getItem('user_name');
    setUserRole(role);
    setUserName(name);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem('role');
    localStorage.removeItem('user_name');
    setUserRole(null);
    setUserName(null);
    router.push('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Events', path: '/events' },
    { name: 'FAQs', path: '/faqs' },
    { name: 'Contact', path: '/contact' },
    { name: 'Roadmap', path: '/future-features' },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800/80 bg-zinc-950/70 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-500 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                <BookOpen className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-md font-bold tracking-tight text-white glow-text">ADHYAYAN</span>
                <span className="text-[10px] text-zinc-400 -mt-1 font-medium tracking-widest">LIBRARY</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-sm font-medium transition-colors hover:text-blue-400 ${
                  isActive(link.path) ? 'text-blue-500 font-semibold' : 'text-zinc-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Action Buttons (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            {userRole ? (
              <div className="flex items-center gap-3">
                <Link
                  href={userRole === 'owner' ? '/dashboard/owner' : '/dashboard/student'}
                  className="flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-zinc-800 hover:border-zinc-600"
                >
                  <LayoutDashboard className="h-4 w-4 text-blue-500" />
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 rounded-xl bg-red-950/30 border border-red-900/30 px-3 py-2 text-sm font-medium text-red-400 transition-all hover:bg-red-950/60"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login/student"
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-2 text-sm font-medium text-zinc-300 transition-all hover:bg-zinc-800 hover:text-white"
                >
                  Student Login
                </Link>
                <Link
                  href="/login/owner"
                  className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-500 hover:shadow-blue-500/30"
                >
                  Owner Portal
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-zinc-400 hover:bg-zinc-900 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-zinc-800/80 bg-zinc-950 px-4 pt-2 pb-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={() => setIsOpen(false)}
              className={`block rounded-lg px-3 py-2 text-base font-medium ${
                isActive(link.path)
                  ? 'bg-zinc-900 text-blue-500'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-zinc-800/50 mt-4 space-y-2">
            {userRole ? (
              <div className="space-y-2">
                <Link
                  href={userRole === 'owner' ? '/dashboard/owner' : '/dashboard/student'}
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white"
                >
                  <LayoutDashboard className="h-4 w-4 text-blue-500" />
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-950/40 border border-red-900/50 px-4 py-2.5 text-sm font-medium text-red-400"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login/student"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/50 px-3 py-2.5 text-xs font-medium text-zinc-300"
                >
                  Student Login
                </Link>
                <Link
                  href="/login/owner"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center rounded-xl bg-blue-600 px-3 py-2.5 text-xs font-medium text-white shadow-lg"
                >
                  Owner Portal
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
