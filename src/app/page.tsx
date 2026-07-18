'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Phone, MessageSquare, ArrowRight, Star, Clock, 
  Users, CheckCircle2, Shield, Calendar, Sparkles, 
  Tv, Zap, BookOpen, Coffee, HelpCircle, Eye
} from 'lucide-react';
import { reviews, faqItems } from '@/utils/mockData';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'all' | 'interior' | 'exterior' | 'students' | 'events'>('all');
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    phone: '',
    shift: '12 Hours (Daily)',
  });

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiryForm.name || !enquiryForm.phone) return;
    
    // Simulating enquiry storage
    const existing = localStorage.getItem('adhyayan_admissions');
    const admissions = existing ? JSON.parse(existing) : [];
    const newRequest = {
      id: `REQ-${Date.now().toString().slice(-3)}`,
      name: enquiryForm.name,
      phone: enquiryForm.phone,
      preferredShift: enquiryForm.shift + " - Study Zone",
      status: "Pending",
      requestDate: new Date().toISOString().split('T')[0]
    };
    admissions.push(newRequest);
    localStorage.setItem('adhyayan_admissions', JSON.stringify(admissions));

    setEnquirySubmitted(true);
    setTimeout(() => {
      setEnquiryForm({ name: '', phone: '', shift: '12 Hours (Daily)' });
      setEnquirySubmitted(false);
    }, 4000);
  };

  const features = [
    { title: "24×7 Study", description: "Round-the-clock access so you can study at your own preferred hours.", icon: Clock },
    { title: "Silent Environment", description: "Strict discipline code ensures zero disturbances or chatter.", icon: Shield },
    { title: "Comfortable Seating", description: "Premium ergonomic chairs and desks designed for long sessions.", icon: Sparkles },
    { title: "Individual Space", description: "Spacious individual partitions with private workspace panels.", icon: BookOpen },
    { title: "High-Speed Wi-Fi", description: "High-speed optical fiber internet covering every corner.", icon: Zap },
    { title: "Charging Points", description: "Personal socket outlets at every single study cabin.", icon: Tv },
    { title: "Power Backup", description: "Heavy-duty inverter ensures uninterrupted study lights and AC.", icon: Zap },
    { title: "RO Drinking Water", description: "Safe, cold, and clean purified mineral water station.", icon: Coffee },
    { title: "Clean Washrooms", description: "Well-maintained, hygienic male and female washrooms.", icon: CheckCircle2 },
    { title: "CCTV Security", description: "24/7 continuous camera surveillance for your safety.", icon: Shield },
    { title: "Dedicated Parking", description: "Secure, off-street parking slots for your two-wheelers.", icon: Clock },
    { title: "Peaceful Ambience", description: "Located away from traffic noises, facilitating deep focus.", icon: Sparkles }
  ];

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white overflow-hidden grid-bg">
      {/* Background Decorative Gradients */}
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] h-[600px] w-[600px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />

      {/* 1. Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-32 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Hero Details */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-950/30 px-3.5 py-1.5 text-xs text-blue-400 font-medium backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-blue-400 animate-pulse" />
                Premium Study Cabin Ecosystem
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
                Adhyayan Library<br />
                <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 bg-clip-text text-transparent glow-text">
                  Where Focus Meets Success
                </span>
              </h1>
              <p className="text-base sm:text-lg text-zinc-400 max-w-xl font-medium leading-relaxed">
                Harpal's high-tech, 24/7 silent self-study hub. Elevate your preparation with dedicated ergonomic cabins, high-speed Wi-Fi, and a distraction-free environment.
              </p>

              {/* Admission Enquiry Card (Above the fold) */}
              <div className="mt-8">
                <form onSubmit={handleEnquirySubmit} className="glass-card max-w-xl rounded-2xl p-5 border border-zinc-800 space-y-3 shadow-2xl">
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <span className="flex h-2.5 w-2.5 rounded-full bg-blue-500 animate-ping" />
                    Book Your Study Cabin Today
                  </h3>
                  {enquirySubmitted ? (
                    <div className="rounded-xl bg-blue-950/40 border border-blue-800/40 p-4 text-center text-xs text-blue-400 font-medium">
                      ✓ Enquiry Sent! The owner will contact you shortly and reserve your desk.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Your Name"
                        required
                        value={enquiryForm.name}
                        onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                        className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                      />
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        required
                        maxLength={10}
                        value={enquiryForm.phone}
                        onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                        className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                      />
                      <button
                        type="submit"
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500 hover:shadow-blue-500/30 transition-all cursor-pointer"
                      >
                        Submit Request
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </form>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+919761658000"
                  className="flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/50 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800/80 transition-all"
                >
                  <Phone className="h-4 w-4 text-blue-500" />
                  Call Owner
                </a>
                <a
                  href="https://wa.me/919761658000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-500 shadow-lg shadow-green-600/10 transition-all"
                >
                  <MessageSquare className="h-4 w-4" />
                  WhatsApp
                </a>
                <Link
                  href="/facilities"
                  className="flex items-center gap-1.5 rounded-xl border border-blue-500/20 bg-blue-950/10 px-5 py-3 text-sm font-semibold text-blue-400 hover:bg-blue-950/30 transition-all"
                >
                  View Facilities
                </Link>
              </div>
            </div>

            {/* Hero Image Block */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-[360px] aspect-[4/6] rounded-3xl overflow-hidden border border-zinc-800/60 shadow-2xl shadow-blue-500/5">
                <Image
                  src="/images/entrance.png"
                  alt="Adhyayan Library Entrance Door"
                  fill
                  priority
                  sizes="(max-w-7xl) 100vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-left p-4 rounded-2xl glass-card border border-zinc-800/50">
                  <span className="text-[9px] uppercase tracking-wider text-blue-400 font-bold">Front Entrance Gate</span>
                  <p className="text-xs text-zinc-300 mt-1">Islamnagar Road, Near Bus Stand, Harpal, UP</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Realistic Statistics Section */}
      <section className="border-y border-zinc-900 bg-zinc-950/50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-blue-500 glow-text">150+</span>
              <p className="text-xs sm:text-sm font-bold text-zinc-400 uppercase tracking-wider">Active Students</p>
            </div>
            <div className="text-center space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-white">80</span>
              <p className="text-xs sm:text-sm font-bold text-zinc-400 uppercase tracking-wider">Premium Cabins</p>
            </div>
            <div className="text-center space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-blue-400 glow-text">24/7</span>
              <p className="text-xs sm:text-sm font-bold text-zinc-400 uppercase tracking-wider">Open Access</p>
            </div>
            <div className="text-center space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-yellow-500 glow-text flex justify-center items-center gap-1">
                4.6 <Star className="h-6 w-6 fill-current text-yellow-500 shrink-0" />
              </span>
              <p className="text-xs sm:text-sm font-bold text-zinc-400 uppercase tracking-wider">Google Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Digital Library Management? (SaaS Section) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-900/10">
        <div className="mx-auto max-w-5xl text-center space-y-12">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest text-blue-400 font-bold">Client-Centric Technology</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Why Choose Digital Library Management?
            </h2>
            <p className="text-sm text-zinc-400 max-w-2xl mx-auto">
              Our custom digital dashboard provides standard administration controls that streamline seat reservations, track fee timelines, and maintain a highly disciplined learning hall.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card rounded-2xl p-6 border border-zinc-800 text-left space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-400 border border-blue-500/20">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="text-md font-bold text-white">Save Time & Records</h3>
              <p className="text-xs leading-relaxed text-zinc-400">
                Eliminate physical registers. Student admissions, contact info, emergency contacts, and history are indexed in a centralized searchable ledger.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 border border-zinc-800 text-left space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-600/10 text-cyan-400 border border-cyan-500/20">
                <Calendar className="h-5 w-5" />
              </div>
              <h3 className="text-md font-bold text-white">Automate Fee Overviews</h3>
              <p className="text-xs leading-relaxed text-zinc-400">
                Monitor pending fees, late statuses, and payment modes (UPI/Cash). Generate digital receipts with a click to keep transparent accounts.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 border border-zinc-800 text-left space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-400 border border-blue-500/20">
                <Tv className="h-5 w-5" />
              </div>
              <h3 className="text-md font-bold text-white">Visual Seat Tracking</h3>
              <p className="text-xs leading-relaxed text-zinc-400">
                Map students to real desk configurations. Keep dynamic count of occupied, available, and reserved cabins to maximize floor occupancy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us (Feature Cards) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs uppercase tracking-widest text-blue-400 font-bold">Uncompromising Quality</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Our Premium Study Amenities</h2>
            <p className="text-sm text-zinc-400 max-w-xl mx-auto">
              Adhyayan Library focuses on creating a comfortable, safe, and motivating atmosphere for serious students.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="glass-card glass-card-hover rounded-2xl p-5 border border-zinc-800 text-left space-y-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold text-white">{feature.title}</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Google Reviews Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-900/20 border-t border-zinc-900">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs uppercase tracking-widest text-yellow-500 font-bold">What Our Students Say</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Google Reviews & Feedback</h2>
            <p className="text-sm text-zinc-400 max-w-xl mx-auto">
              Real reviews left by students prepping for public service, engineering, and medical entrance tests.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((rev) => (
              <div key={rev.id} className="glass-card rounded-2xl p-6 border border-zinc-800 text-left space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4.5 w-4.5 ${i < rev.rating ? 'text-yellow-500 fill-current' : 'text-zinc-700'}`} />
                    ))}
                  </div>
                  <p className="text-xs text-zinc-300 italic leading-relaxed">
                    "{rev.reviewText}"
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-900 flex justify-between items-center text-[10px] text-zinc-500 font-medium">
                  <div>
                    <span className="font-bold text-white block">{rev.name}</span>
                    <span>{rev.location}</span>
                  </div>
                  <span>{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Gallery Preview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div className="text-left space-y-2">
              <span className="text-xs uppercase tracking-widest text-blue-400 font-bold">Virtual Walkthrough</span>
              <h2 className="text-3xl font-black text-white">Gallery Preview</h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 transition-all cursor-pointer self-start sm:self-auto"
            >
              View Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800 shadow-xl group">
              <Image src="/images/students.png" alt="Library Students Space" fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 text-xs font-semibold text-white">Silent Study Zone</div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800 shadow-xl group">
              <Image src="/images/inauguration_1.png" alt="Library Inauguration Guests" fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 text-xs font-semibold text-white">Inauguration Event</div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800 shadow-xl group">
              <Image src="/images/inauguration_2.png" alt="Library Facilities Banner" fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 text-xs font-semibold text-white">Outside Frontage</div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Preview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-900/10 border-t border-zinc-900">
        <div className="mx-auto max-w-4xl text-center space-y-12">
          <div className="space-y-3 text-center">
            <span className="text-xs uppercase tracking-widest text-blue-400 font-bold">Have Questions?</span>
            <h2 className="text-3xl font-black text-white">Frequently Asked Questions</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {faqItems.slice(0, 4).map((faq, idx) => (
              <div key={idx} className="glass-card rounded-xl p-5 border border-zinc-800 space-y-2">
                <h3 className="text-sm font-bold text-white flex items-start gap-2">
                  <HelpCircle className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                  {faq.question}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed pl-6">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/faqs"
              className="text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center gap-1.5"
            >
              See All Frequently Asked Questions
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Sticky Action Widget */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2">
        <a
          href="https://wa.me/919761658000"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white shadow-xl hover:bg-green-500 hover:scale-105 transition-all"
          title="Chat on WhatsApp"
        >
          <MessageSquare className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
