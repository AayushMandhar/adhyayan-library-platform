'use client';

import React from 'react';
import Image from 'next/image';
import { Calendar, MapPin, Users, Award, Bell } from 'lucide-react';
import { events } from '@/utils/mockData';

export default function Events() {
  const upcomingEvents = [
    {
      title: "UPSC Civil Services Prelims Strategy Session",
      date: "August 10, 2026",
      time: "11:00 AM - 01:00 PM",
      speaker: "Alok Kumar (IAS Aspirant Mentor / Expert Faculty)",
      description: "Interactive session detailing syllabus micro-mapping, standard text resources, and monthly revision timelines.",
      location: "Adhyayan Library Hall"
    },
    {
      title: "Mental Wellness & Exam Anxiety Seminar",
      date: "September 05, 2026",
      time: "02:00 PM - 03:30 PM",
      speaker: "Dr. R. P. Tripathy (Consultant Counselor)",
      description: "An expert-led counseling assembly helping students optimize their long-hour study schedules and manage stress levels.",
      location: "Adhyayan Library Cabin Area"
    }
  ];

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white py-16 px-4 sm:px-6 lg:px-8 grid-bg">
      <div className="absolute top-[10%] left-[-10%] h-[550px] w-[550px] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-5xl space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-blue-400 font-bold">Activity Hub</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-none">
            Seminars & Library Events
          </h1>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            Stay updated with our strategy session seminars, motivational guidance hours, and local student achievement celebrations.
          </p>
        </div>

        {/* Upcoming Events Box */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Bell className="h-5 w-5 text-blue-500 animate-bounce" />
            Upcoming Strategy Sessions & Seminars
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingEvents.map((ev, index) => (
              <div key={index} className="glass-card rounded-2xl p-6 border border-zinc-800 space-y-4 text-left flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2 text-[10px] text-zinc-500 font-semibold">
                    <span className="flex items-center gap-1 rounded bg-blue-950/40 border border-blue-900/35 px-2 py-0.5 text-blue-400">
                      <Calendar className="h-3 w-3" />
                      {ev.date}
                    </span>
                    <span className="rounded bg-zinc-900 border border-zinc-800 px-2 py-0.5">
                      {ev.time}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white leading-tight">{ev.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{ev.description}</p>
                </div>

                <div className="pt-4 border-t border-zinc-900 text-xs space-y-2">
                  <div className="flex items-center gap-1.5 text-zinc-500">
                    <Users className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                    <span>Speaker: <strong className="text-zinc-300">{ev.speaker}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-zinc-500">
                    <MapPin className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                    <span>Location: <strong className="text-zinc-300">{ev.location}</strong></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Past Events Grid */}
        <div className="space-y-8 pt-8 border-t border-zinc-900">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Award className="h-5 w-5 text-blue-500" />
            Past Events & Highlights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((ev) => (
              <div key={ev.id} className="glass-card rounded-2xl border border-zinc-850 overflow-hidden text-left hover:border-zinc-800 transition-all duration-300">
                <div className="relative aspect-video w-full">
                  <Image 
                    src={ev.image} 
                    alt={ev.title} 
                    fill 
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 rounded bg-zinc-950/70 border border-zinc-800/80 px-2 py-0.5 text-[9px] font-bold text-blue-400 uppercase">
                    {ev.category}
                  </div>
                </div>
                <div className="p-5 space-y-3">
                  <span className="text-[10px] text-zinc-500 font-semibold block">{ev.date}</span>
                  <h3 className="text-xs font-bold text-white leading-snug">{ev.title}</h3>
                  <p className="text-[11px] leading-relaxed text-zinc-400">{ev.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
