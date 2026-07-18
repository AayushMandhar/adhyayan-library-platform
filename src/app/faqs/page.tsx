'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, HelpCircle, ArrowRight } from 'lucide-react';
import { faqItems } from '@/utils/mockData';
import Link from 'next/link';

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white py-16 px-4 sm:px-6 lg:px-8 grid-bg">
      <div className="absolute top-[20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-3xl space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest text-blue-400 font-bold">Answers Center</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-none">
            Frequently Asked Questions
          </h1>
          <p className="text-sm text-zinc-400 max-w-lg mx-auto">
            Find answers to common questions about admission shifts, fees, rules, transfers, and policies.
          </p>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-4">
          {faqItems.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="glass-card rounded-2xl border border-zinc-850 overflow-hidden transition-colors hover:border-zinc-800"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="flex w-full items-center justify-between p-5 text-left focus:outline-none"
                >
                  <h3 className="text-sm font-bold text-white flex items-center gap-2.5">
                    <HelpCircle className="h-4.5 w-4.5 text-blue-500 shrink-0" />
                    {faq.question}
                  </h3>
                  <div className="h-6 w-6 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400">
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-xs text-zinc-400 leading-relaxed pl-12 border-t border-zinc-900/55 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="glass-card rounded-3xl p-6 border border-zinc-800 text-center space-y-4 max-w-xl mx-auto">
          <h3 className="text-sm font-bold text-white">Have a Different Question?</h3>
          <p className="text-xs text-zinc-400">
            Our support team is available on WhatsApp and call 24 hours a day to answer any doubts.
          </p>
          <div className="flex justify-center gap-2.5">
            <Link 
              href="/contact" 
              className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-all cursor-pointer"
            >
              Contact Us Page
            </Link>
            <a 
              href="https://wa.me/919761658000" 
              target="_blank" 
              className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
