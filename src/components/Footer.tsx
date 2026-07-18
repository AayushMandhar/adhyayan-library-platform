import React from 'react';
import Link from 'next/link';
import { BookOpen, MapPin, Phone, MessageSquare, Clock, Star } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500 border border-blue-500/20">
                <BookOpen className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight text-white">ADHYAYAN</span>
                <span className="text-[9px] text-zinc-400 -mt-1 font-medium tracking-widest">LIBRARY</span>
              </div>
            </Link>
            <p className="text-xs leading-relaxed text-zinc-500">
              Harpal's premier self-study destination. A silent environment equipped with premium facilities, designed to support students in qualifying their dream competitive examinations.
            </p>
            <div className="flex items-center gap-2">
              <span className="flex h-5 items-center gap-1 rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-yellow-500 font-semibold border border-zinc-700">
                <Star className="h-3.5 w-3.5 fill-current" /> 4.6★
              </span>
              <span className="text-xs text-zinc-500 font-medium">Google Verified Business</span>
            </div>
          </div>

          {/* Location Col */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Location</h3>
            <ul className="space-y-3 text-xs">
              <li className="flex gap-2">
                <MapPin className="h-4 w-4 text-blue-500 shrink-0" />
                <span className="leading-relaxed">
                  Islamnagar Road, Near Bus Stand,<br />
                  Harpal, Uttar Pradesh
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-blue-500" />
                <span>Open 24 Hours (Daily)</span>
              </li>
            </ul>
          </div>

          {/* Quick Links Col */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-2 text-xs">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-white transition-colors">Facilities</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-white transition-colors">Events</Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-white transition-colors">FAQs</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
              </li>
              <li>
                <Link href="/future-features" className="hover:text-white transition-colors">Roadmap</Link>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Get in Touch</h3>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-500" />
                <span>+91 9761658000</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-500" />
                <span>+91 9758460403</span>
              </li>
              <li>
                <a
                  href="https://wa.me/919761658000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-green-950/40 border border-green-800/40 hover:bg-green-950/80 px-3 py-1.5 text-green-400 font-medium transition-colors"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="mt-12 border-t border-zinc-800/80 pt-6 text-center text-xs text-zinc-600">
          <p>© {new Date().getFullYear()} Adhyayan Library. All rights reserved. | Developed as a Premium SaaS Prototype.</p>
        </div>
      </div>
    </footer>
  );
}
