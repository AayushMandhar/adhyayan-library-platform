'use client';

import React, { useState } from 'react';
import { 
  Phone, MessageSquare, MapPin, Clock, 
  Send, HelpCircle, Shield, Award 
} from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    shift: '12 Hours (Daily) - Study Zone',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;

    // Simulate syncing with client-side localStorage admissions list
    const existing = localStorage.getItem('adhyayan_admissions');
    const admissions = existing ? JSON.parse(existing) : [];
    const newRequest = {
      id: `REQ-${Date.now().toString().slice(-3)}`,
      name: form.name,
      phone: form.phone,
      preferredShift: form.shift,
      status: "Pending",
      requestDate: new Date().toISOString().split('T')[0]
    };
    
    admissions.push(newRequest);
    localStorage.setItem('adhyayan_admissions', JSON.stringify(admissions));

    setSubmitted(true);
    setTimeout(() => {
      setForm({ name: '', phone: '', shift: '12 Hours (Daily) - Study Zone', message: '' });
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white py-16 px-4 sm:px-6 lg:px-8 grid-bg">
      <div className="absolute top-[20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-6xl space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-blue-400 font-bold">Connect With Us</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-none">
            Contact & Admission Desk
          </h1>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            Have questions about seat vacancies or membership plans? Fill out the admission form or get in touch directly.
          </p>
        </div>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Info cards (Left) */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xl font-extrabold text-white text-left">Our Library Location</h2>
            
            <div className="glass-card rounded-2xl p-5 border border-zinc-800 space-y-4 text-left">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-500 border border-blue-500/20 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Physical Address</span>
                  <p className="text-xs text-white leading-relaxed font-semibold mt-1">
                    Islamnagar Road, Near Bus Stand,<br />
                    Harpal, Uttar Pradesh
                  </p>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-zinc-900">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-600/10 text-cyan-500 border border-cyan-500/20 shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Working Hours</span>
                  <p className="text-xs text-white font-semibold mt-1">
                    Open 24 Hours (Daily)<br />
                    <span className="text-zinc-500 text-[10px] font-normal">Closed only on major national holidays</span>
                  </p>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-zinc-900">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-500 border border-blue-500/20 shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Contact Numbers</span>
                  <p className="text-xs text-white font-semibold mt-1 space-y-1">
                    <span className="block">+91 9761658000</span>
                    <span className="block">+91 9758460403</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:+919761658000"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3.5 text-xs font-bold text-white hover:bg-zinc-800 transition-colors"
              >
                <Phone className="h-4 w-4 text-blue-500" />
                Call Desk
              </a>
              <a
                href="https://wa.me/919761658000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl bg-green-950/30 border border-green-800/40 px-4 py-3.5 text-xs font-bold text-green-400 hover:bg-green-950/60 transition-colors"
              >
                <MessageSquare className="h-4 w-4" />
                WhatsApp Chat
              </a>
            </div>

            {/* Interactive styled Map Box */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-zinc-800 shadow-xl bg-zinc-900 flex items-center justify-center">
              {/* Map simulation */}
              <div className="absolute inset-0 bg-zinc-950 opacity-40 z-10" />
              <div className="absolute inset-0 flex flex-col items-center justify-center z-20 p-4 text-center space-y-2">
                <MapPin className="h-8 w-8 text-blue-500 animate-bounce" />
                <span className="text-xs font-bold text-white">Google Maps Location</span>
                <p className="text-[10px] text-zinc-400 max-w-[200px]">Near Bus Stand, Harpal, Uttar Pradesh</p>
                <a
                  href="https://maps.google.com/?q=Adhyayan+Library+Harpal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-blue-600 px-3 py-1.5 text-[10px] font-semibold text-white hover:bg-blue-500"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Admission Enquiry Form (Right) */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xl font-extrabold text-white text-left">Online Admission Enquiry</h2>
            
            <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 md:p-8 border border-zinc-800 space-y-6 text-left shadow-2xl">
              {submitted ? (
                <div className="rounded-2xl bg-blue-950/40 border border-blue-900/35 p-6 text-center space-y-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600/10 text-blue-400 border border-blue-500/20 mx-auto text-lg font-bold">✓</span>
                  <h3 className="text-sm font-bold text-white">Enquiry Submitted Successfully</h3>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                    Your request has been forwarded. The owner will contact you on your registered phone number to assign a seat.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Full Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Saurabh Mishra"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        maxLength={10}
                        placeholder="e.g. 9876543210"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Preferred Shift / Plan</label>
                    <select
                      value={form.shift}
                      onChange={(e) => setForm({ ...form, shift: e.target.value })}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="6 Hours (Daily) - Study Zone">6 Hours (Daily) - Study Zone (₹600/mo)</option>
                      <option value="12 Hours (Daily) - Study Zone">12 Hours (Daily) - Study Zone (₹1,000/mo)</option>
                      <option value="12 Hours (Daily) - AC Cabin">12 Hours (Daily) - AC Cabin (₹1,200/mo)</option>
                      <option value="24 Hours (Daily) - AC Cabin">24 Hours (Daily) - AC Cabin (₹1,800/mo)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Message or Special Request (Optional)</label>
                    <textarea 
                      rows={4}
                      placeholder="Ask about specific seat numbers or cabin preferences..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-xs font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Submit Admission Request
                  </button>
                </>
              )}
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
