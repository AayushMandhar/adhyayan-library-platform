'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Eye, Sparkles } from 'lucide-react';

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  description: string;
  category: 'interior' | 'exterior' | 'events' | 'students';
}

const galleryData: GalleryItem[] = [
  {
    id: "g-1",
    src: "/images/entrance.png",
    title: "Front Entrance & Self-Study Board",
    description: "The exterior doorway showing lists of premium facilities and contact details.",
    category: "exterior"
  },
  {
    id: "g-2",
    src: "/images/students.png",
    title: "Quiet Reading Cabins",
    description: "Students studying in highly-insulated individual cabins under quiet conditions.",
    category: "students"
  },
  {
    id: "g-3",
    src: "/images/inauguration_1.png",
    title: "Grand Launch Celebration",
    description: "Local community and prominent leaders marking the inauguration of the library.",
    category: "events"
  },
  {
    id: "g-4",
    src: "/images/inauguration_2.png",
    title: "Community Gathering Outside",
    description: "Staff, owner, and local students gathering outside in front of the main entry.",
    category: "events"
  },
  {
    id: "g-5",
    src: "/images/students.png",
    title: "Silent Learning Environment",
    description: "A wider view of the desks, ceiling fans, and cabins demonstrating clean ventilation.",
    category: "interior"
  },
  {
    id: "g-6",
    src: "/images/entrance.png",
    title: "Signage & Access Banner",
    description: "Detailed facilities banner mapping high-speed internet and security features.",
    category: "exterior"
  }
];

export default function Gallery() {
  const [filter, setFilter] = useState<'all' | 'interior' | 'exterior' | 'events' | 'students'>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = filter === 'all' 
    ? galleryData 
    : galleryData.filter(item => item.category === filter);

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white py-16 px-4 sm:px-6 lg:px-8 grid-bg">
      <div className="absolute top-[20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-600/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-6xl space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-blue-400 font-bold">Visual Tour</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-none">
            Media & Photos Gallery
          </h1>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            Take a look at our library infrastructure, classroom-style cubicles, inauguration events, and daily student life.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2">
          {['all', 'interior', 'exterior', 'events', 'students'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category as any)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                filter === category
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-850 shadow-xl cursor-pointer bg-zinc-900"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-w-7xl) 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left" />
                
                {/* Floating view button */}
                <div className="absolute top-4 right-4 h-8 w-8 items-center justify-center rounded-lg bg-zinc-950/70 border border-zinc-800 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:flex">
                  <ZoomIn className="h-4 w-4 text-zinc-300" />
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-left opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <span className="text-[9px] uppercase tracking-wider text-blue-400 font-bold bg-blue-950/50 px-2 py-0.5 rounded border border-blue-900/30">
                    {item.category}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-2">{item.title}</h3>
                  <p className="text-[10px] text-zinc-400 mt-1 leading-normal">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/95 p-4 md:p-8"
              onClick={() => setSelectedImage(null)}
            >
              <button 
                onClick={() => setSelectedImage(null)} 
                className="absolute top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
              
              <div 
                className="relative max-w-4xl w-full aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  fill
                  className="object-contain bg-zinc-900"
                />
                
                {/* Details Footer */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent p-6 text-left">
                  <span className="text-[9px] uppercase tracking-wider text-blue-400 font-bold bg-blue-950/40 border border-blue-900/30 px-2 py-0.5 rounded">
                    {selectedImage.category}
                  </span>
                  <h2 className="text-base font-extrabold text-white mt-2">{selectedImage.title}</h2>
                  <p className="text-xs text-zinc-400 mt-1">{selectedImage.description}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
