'use client';

import React from 'react';
import { 
  Sparkles, CheckCircle2, RefreshCw, Layers, Zap, 
  Map, MessageSquare, ShieldAlert, Cpu 
} from 'lucide-react';

export default function FutureFeatures() {
  const phases = [
    {
      number: "01",
      title: "Phase 1: Foundation & Web Presence",
      status: "Released & Live",
      statusColor: "bg-green-500/10 text-green-400 border-green-500/20",
      description: "Establishing standard local branding, visual showcases, and online communication tunnels for new student admissions.",
      items: [
        { name: "Professional Website", desc: "Premium dark design showcasing the library frontage and location." },
        { name: "Amenities & Facilities Grid", desc: "Detailed breakdown of 12 critical learning resources and A/C availability." },
        { name: "Masonry Image Gallery", desc: "Dynamic photography log covering entrance gates and student reading halls." },
        { name: "Admission Request Form", desc: "Live submission form allowing visitors to request seat numbers client-side." }
      ]
    },
    {
      number: "02",
      title: "Phase 2: Management Suite (This Prototype)",
      status: "Interactive Demo",
      statusColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      description: "A centralized digital portal supporting simulated dashboard metrics, visual reading hall seat grids, and billing ledgers.",
      items: [
        { name: "Owner Dashboard Console", desc: "KPI tiles tracking monthly collections, occupied rates, and recent payments." },
        { name: "Visual Seat Grid", desc: "Clickable row-based map for assign, transfer, and release operations." },
        { name: "Fee Management Tables", desc: "Ledgers incorporating status filter buttons, search, and CSV/PDF export simulations." },
        { name: "Student Portal Profile", desc: "Private dashboard covering active seat codes, plans, and complaint submissions." }
      ]
    },
    {
      number: "03",
      title: "Phase 3: Automated Upgrades (Optional Add-ons)",
      status: "Planned Roadmap",
      statusColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      description: "Advanced hardware integration and API endpoints to completely automate administration and fee reminders.",
      items: [
        { name: "UPI Payment Integration", desc: "Direct QR scanning and payment gateway to automate membership renewals." },
        { name: "WhatsApp Fee Reminders", desc: "Twilio API pipelines dispatching text alerts 3 days prior to due dates." },
        { name: "QR / Face Attendance", desc: "Biometric tablets at entrance gates logging check-in/out timestamps." },
        { name: "AI Study Assistant", desc: "ChatGPT-powered tutor module helping students ask doubts in their portals." }
      ]
    }
  ];

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white py-16 px-4 sm:px-6 lg:px-8 grid-bg">
      <div className="absolute top-[20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-5xl space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-blue-400 font-bold">Future Horizon</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-none">
            Platform Development Roadmap
          </h1>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            Discover our three-stage roadmap designed to scale Adhyayan Library from a physical study hall to a fully automated digital ecosystem.
          </p>
        </div>

        {/* Phase Cards Timeline */}
        <div className="space-y-12">
          {phases.map((phase, idx) => (
            <div 
              key={idx}
              className="glass-card rounded-3xl border border-zinc-850 p-6 md:p-8 text-left hover:border-zinc-800 transition-all flex flex-col md:flex-row gap-8 relative overflow-hidden"
            >
              {/* Background watermark */}
              <span className="absolute right-6 top-2 text-8xl font-black text-zinc-900/50 pointer-events-none select-none">
                {phase.number}
              </span>

              {/* Icon & Title Block (Left) */}
              <div className="md:w-1/3 space-y-4">
                <div className="flex items-center gap-3">
                  <span className={`rounded-xl border px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${phase.statusColor}`}>
                    {phase.status}
                  </span>
                </div>
                <h2 className="text-xl font-extrabold text-white leading-tight">
                  {phase.title}
                </h2>
                <p className="text-xs text-zinc-500 leading-relaxed max-w-xs">
                  {phase.description}
                </p>
              </div>

              {/* Items Block (Right) */}
              <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4 z-10">
                {phase.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="rounded-2xl bg-zinc-900/60 border border-zinc-850/80 p-4 space-y-1 hover:border-zinc-800">
                    <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0" />
                      {item.name}
                    </h3>
                    <p className="text-[10px] leading-relaxed text-zinc-500">{item.desc}</p>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* Summary Statement */}
        <div className="text-center text-xs text-zinc-600 max-w-lg mx-auto">
          💡 Phase 1 & Phase 2 represent the current deliverable prototype modules. Phase 3 integrations are optional enhancements that can be connected dynamically with hardware tablets.
        </div>

      </div>
    </div>
  );
}
