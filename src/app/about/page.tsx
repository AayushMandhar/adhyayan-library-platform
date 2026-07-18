'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Target, Eye, Star, Award, Heart } from 'lucide-react';
import { timelineEvents } from '@/utils/mockData';

export default function About() {
  return (
    <div className="relative min-h-screen bg-zinc-950 text-white py-16 px-4 sm:px-6 lg:px-8 grid-bg">
      <div className="absolute top-[20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-5xl space-y-20">
        {/* Page Header */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-blue-400 font-bold">Learn Our Story</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-none">
            About Adhyayan Library
          </h1>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            Founded with the sole purpose of fostering concentration, discipline, and academic excellence for career aspirants in Harpal.
          </p>
        </div>

        {/* Highlight Banner / Inauguration Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 relative aspect-[3/4] rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl">
            <Image 
              src="/images/inauguration_1.png" 
              alt="Adhyayan Library Launch Ceremony" 
              fill 
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-left p-3 rounded-xl glass-card border border-zinc-800/40">
              <span className="text-[9px] uppercase tracking-wider text-blue-400 font-bold">Inauguration Event</span>
              <p className="text-xs text-zinc-300">Guests & local dignitaries celebrating the launch.</p>
            </div>
          </div>
          
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-950/30 px-3.5 py-1 text-xs text-blue-400">
              <Award className="h-3.5 w-3.5" />
              Est. October 2025
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
              Creating the Perfect Ecosystem for Self-Study
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Adhyayan Library was established near the Bus Stand in Harpal, Uttar Pradesh, to solve a major challenge faced by government and board exam aspirants: finding a quiet, highly disciplined space with high-speed internet, power backup, and comfortable cabins.
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              We started with a single focus: <strong>Discipline</strong>. We believe a library is not just a room with tables; it is a sacred space where careers are shaped. By maintaining absolute silence, we ensure that every hour you spend here translates directly into study output.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-900">
              <div className="space-y-1">
                <span className="text-lg font-bold text-white block">24 Hours</span>
                <span className="text-xs text-zinc-500">Unrestricted Cabin Access</span>
              </div>
              <div className="space-y-1">
                <span className="text-lg font-bold text-white block">A/C Rooms</span>
                <span className="text-xs text-zinc-500">Separate Cabins for Comfort</span>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline of Library */}
        <div className="space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-widest text-blue-400 font-bold">Our Milestones</span>
            <h2 className="text-3xl font-bold text-white">Library Timeline & Growth</h2>
          </div>

          <div className="relative border-l border-zinc-800 ml-4 md:ml-32 space-y-10">
            {timelineEvents.map((ev, index) => (
              <div key={index} className="relative pl-6 sm:pl-8">
                {/* Bullet */}
                <div className="absolute -left-[6px] top-1.5 h-3 w-3 rounded-full bg-blue-500 ring-4 ring-zinc-950" />
                
                {/* Year tag for md and above */}
                <div className="md:absolute md:-left-28 md:top-1 md:w-20 md:text-right font-extrabold text-blue-500 text-xs sm:text-sm">
                  {ev.year}
                </div>
                
                {/* Content */}
                <div className="glass-card rounded-2xl p-5 border border-zinc-800 max-w-2xl space-y-1.5 text-left">
                  <span className="text-xs font-bold text-blue-500 md:hidden block mb-1">{ev.year}</span>
                  <h3 className="text-sm font-bold text-white">{ev.title}</h3>
                  <p className="text-xs leading-relaxed text-zinc-400">{ev.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6 border border-zinc-800 text-left space-y-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-400 border border-blue-500/20">
              <Target className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Our Mission</h3>
            <p className="text-xs leading-relaxed text-zinc-400">
              To provide competitive aspirants in small towns like Harpal with top-tier city-level self-study infrastructure, clean water, individual partitions, and uninterrupted electricity, enabling them to focus completely on their study goals.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-zinc-800 text-left space-y-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-600/10 text-cyan-400 border border-cyan-500/20">
              <Eye className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Our Vision</h3>
            <p className="text-xs leading-relaxed text-zinc-400">
              To build a digital-first, highly efficient study network across rural and semi-urban Uttar Pradesh, bridging the infrastructure gap and helping thousands of local talents qualify in UPSC, SSC, banking, medical, and engineering exams.
            </p>
          </div>
        </div>

        {/* Owner's Message Section */}
        <div className="glass-card rounded-3xl p-8 border border-zinc-800 text-left space-y-6">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="relative w-28 h-28 rounded-full overflow-hidden border border-zinc-700 shrink-0 bg-zinc-900 flex items-center justify-center text-zinc-500">
              <Heart className="h-10 w-10 text-blue-500" />
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white">Message from the Owner</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-zinc-400 italic">
                "Welcome to Adhyayan Library. When we started, we had a simple vision: to give local students an environment where they can sit quietly for hours and prepare. In our town, electricity and local disturbances often block serious studies. We created this space so that once you enter the cabins, you forget the outside world and focus entirely on your syllabus. We hope our silent atmosphere, high-speed Wi-Fi, comfortable seating, and support services act as a launching pad for your successful career."
              </p>
              <div>
                <span className="font-extrabold text-white block text-sm">Harpal Singh</span>
                <span className="text-xs text-zinc-500">Founder & Director, Adhyayan Library</span>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Showcase Image */}
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl">
          <Image 
            src="/images/inauguration_2.png" 
            alt="Adhyayan Library Members Outside" 
            fill 
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
          <div className="absolute bottom-5 left-5 text-left p-3 rounded-xl glass-card border border-zinc-800/40">
            <span className="text-[9px] uppercase tracking-wider text-blue-400 font-bold">Outside Gate Area</span>
            <p className="text-xs text-zinc-300">Staff and students gathered outside the library frontage.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
