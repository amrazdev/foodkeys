"use client";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface PhilosophyBannerProps {
  darkMode: boolean;
}

export default function PhilosophyBanner({ darkMode }: PhilosophyBannerProps) {
  return (
    <section className={`pt-28 pb-48 sm:pb-52 lg:pb-50 border-t relative overflow-hidden transition-colors duration-500 flex flex-col justify-center items-center text-center ${
      darkMode 
        ? 'bg-[#051e1c] border-luxury-gold/15' 
        : 'bg-luxury-cream border-luxury-gold/25'
    }`}>
      {/* Decorative vertical lines */}

      <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-4">
        <div className="flex justify-center text-luxury-gold mb-1">
          <ShieldCheck className="w-5 h-5 opacity-75" />
        </div>
        <h4 className="font-display text-[9px] uppercase tracking-[0.35em] text-luxury-gold font-semibold">
          THE FOODKEYS COMMITMENT
        </h4>
        <h3 className={`font-serif text-2xl sm:text-3xl font-light tracking-tight leading-relaxed max-w-2xl mx-auto ${
          darkMode ? 'text-luxury-cream' : 'text-luxury-teal'
        }`}>
          "Surgical consistency in spices, wood-fire roasting, and authentic hospitality."
        </h3>
        <p className="font-serif text-xs font-light tracking-wide max-w-lg mx-auto opacity-60 leading-relaxed">
          From sourcing single-origin spices to the slow dum-cooking of our legendary biriyani, we honor Kozhikode's rich culinary timeline without compromise.
        </p>
      </div>
    </section>
  );
}
