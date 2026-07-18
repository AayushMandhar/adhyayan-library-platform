'use client';

import React from 'react';
import Image from 'next/image';
import { 
  VolumeX, ShieldCheck, Sparkles, Layout, Wifi, Tv, 
  Lightbulb, Wind, Flame, Coffee, CheckCircle, Clock 
} from 'lucide-react';

export default function Facilities() {
  const facilityItems = [
    {
      title: "Silent Environment",
      description: "Strict silence guidelines are maintained in the study hall. Heavy sound insulation cuts down outside market noise.",
      icon: VolumeX,
      color: "from-blue-600 to-cyan-500",
      badge: "Strict Discipline"
    },
    {
      title: "Comfortable Seating",
      description: "Ergonomic high-back cushioned chairs designed specifically to protect posture during long 10-12 hour study shifts.",
      icon: Sparkles,
      color: "from-cyan-500 to-blue-500",
      badge: "Premium Quality"
    },
    {
      title: "Separate Study Area",
      description: "Dedicated study zones with partition dividers for privacy, preventing distractions from fellow readers.",
      icon: Layout,
      color: "from-blue-600 to-blue-800",
      badge: "Individual Cabins"
    },
    {
      title: "Eye-Friendly Lighting",
      description: "Individual LED reading lights in each study cabin. Anti-glare overhead light placement avoids eye strain.",
      icon: Lightbulb,
      color: "from-yellow-500 to-amber-600",
      badge: "Eye Protection"
    },
    {
      title: "Proper Ventilation",
      description: "Full air-conditioned chambers combined with exhaust systems to keep indoor air fresh and temperatures stable.",
      icon: Wind,
      color: "from-cyan-400 to-blue-500",
      badge: "Full A/C Cabins"
    },
    {
      title: "Power Backup",
      description: "Heavy-duty automatic dual power generator backup setup ensures lighting and Wi-Fi stay active during cuts.",
      icon: Flame,
      color: "from-orange-500 to-red-600",
      badge: "24/7 Power"
    },
    {
      title: "RO Drinking Water",
      description: "Purified cold RO mineral water dispenser available round the clock with regular filter maintenance.",
      icon: Coffee,
      color: "from-blue-400 to-cyan-500",
      badge: "Hygienic RO"
    },
    {
      title: "Clean Washrooms",
      description: "Separated, dry, and clean toilets for male and female students, sanitized multiple times daily.",
      icon: CheckCircle,
      color: "from-green-500 to-emerald-600",
      badge: "Cleanliness First"
    },
    {
      title: "Vehicle Parking",
      description: "Safe, off-street dedicated front parking space for student two-wheelers and bicycles.",
      icon: Clock,
      color: "from-zinc-600 to-zinc-700",
      badge: "On-site Parking"
    },
    {
      title: "CCTV Security",
      description: "Multiple high-definition cameras guarding the entrance, lockers, and reading halls for safety.",
      icon: ShieldCheck,
      color: "from-blue-600 to-red-500",
      badge: "24x7 Surveillance"
    },
    {
      title: "High-Speed Wi-Fi",
      description: "Dual broadband fiber connections providing backup lines and unlimited high speed downloads for video lectures.",
      icon: Wifi,
      color: "from-blue-500 to-indigo-600",
      badge: "Unlimited Fiber"
    },
    {
      title: "24-Hour Access",
      description: "Study whenever you want. Fully operational facility through weekends and holidays with security guard support.",
      icon: Clock,
      color: "from-purple-600 to-pink-600",
      badge: "Continuous Access"
    }
  ];

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white py-16 px-4 sm:px-6 lg:px-8 grid-bg">
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-blue-400 font-bold">Standard Features</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
            Premium Study Facilities
          </h1>
          <p className="text-sm text-zinc-400 max-w-2xl mx-auto">
            Adhyayan Library offers state-of-the-art facilities crafted specifically to eliminate every possible friction point in a student's preparation roadmap.
          </p>
        </div>

        {/* Facilities Banner Image */}
        <div className="relative aspect-[21/9] w-full rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl">
          <Image 
            src="/images/students.png" 
            alt="Students Studying in Cabins" 
            fill 
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-5 left-5 right-5 text-left p-4 rounded-2xl glass-card border border-zinc-800/40">
            <span className="text-[10px] uppercase tracking-wider text-blue-400 font-bold">Main Reading Hall</span>
            <p className="text-xs text-zinc-300 mt-0.5">Ergonomic partitions designed for zero distractions and peak learning speed.</p>
          </div>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilityItems.map((facility, index) => {
            const Icon = facility.icon;
            return (
              <div 
                key={index} 
                className="glass-card rounded-2xl border border-zinc-850 p-6 text-left space-y-4 hover:border-zinc-700/60 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${facility.color} text-white shadow-lg`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-zinc-900 border border-zinc-800 px-2.5 py-0.5 text-[10px] text-zinc-400 font-semibold uppercase tracking-wider">
                      {facility.badge}
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-white tracking-tight">{facility.title}</h3>
                    <p className="text-xs leading-relaxed text-zinc-400">{facility.description}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-900 flex items-center justify-between text-[10px] text-zinc-500">
                  <span>Adhyayan Standard</span>
                  <span className="text-blue-500 font-semibold">Verified</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="glass-card rounded-3xl p-8 border border-zinc-800 text-center max-w-4xl mx-auto space-y-4">
          <h3 className="text-lg font-bold text-white">Experience the Difference Firsthand</h3>
          <p className="text-xs text-zinc-400 max-w-lg mx-auto">
            Take a 1-day free trial at Adhyayan Library. Visit us near the Bus Stand in Harpal to select your cabin and check our internet speeds.
          </p>
          <div className="flex justify-center gap-3">
            <a 
              href="tel:+919761658000" 
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 transition-all cursor-pointer"
            >
              Call to Book Cabin
            </a>
            <a 
              href="https://wa.me/919761658000" 
              target="_blank" 
              className="rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
