"use client";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Phone } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ darkMode, onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#071315] text-luxury-cream/80 border-t border-luxury-gold/15 pt-36 sm:pt-48 pb-12 overflow-visible">
      
      {/* 3D Overlapping Floating Gourmet Biriyani Plate Centerpiece */}
      <div className="absolute top-[-120px] sm:top-[-180px] md:top-[-220px] left-1/2 -translate-x-1/2 w-[240px] sm:w-[360px] md:w-[440px] aspect-square z-20 pointer-events-none select-none filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
        <img
          src="/footer-biriyani.png"
          alt="Gourmet Biriyani Centerpiece"
          className="w-full h-full object-cover rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center py-8">
          
          {/* Left Block: Serif Quote / Text */}
          <div className="lg:col-span-5 text-left">
            <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-luxury-cream leading-[1.2] tracking-tight">
              Timeless recipes to <br />
              savor & enjoy
            </h3>
          </div>

          {/* Right Block: Address & Contacts */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 text-left text-sm font-serif font-light text-luxury-cream/70">
            
            {/* Address */}
            <div className="flex items-start space-x-3.5 group">
              <div className="p-2.5 rounded-full bg-luxury-teal-light text-luxury-gold border border-luxury-gold/20 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 stroke-[1.5]" />
              </div>
              <div className="space-y-1">
                <span className="font-display text-[9px] uppercase tracking-widest text-luxury-gold font-semibold block">Address</span>
                <a 
                  href="https://maps.google.com/?q=Foodkeys+Restaurant+Koduvally"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-luxury-gold transition-colors duration-300 leading-relaxed text-xs block"
                >
                  9W85+6QW, Palakkutty,<br />
                  Koduvally, Kerala 673572
                </a>
              </div>
            </div>

            {/* Email & Phone */}
            <div className="flex items-start space-x-3.5 group">
              <div className="p-2.5 rounded-full bg-luxury-teal-light text-luxury-gold border border-luxury-gold/20 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 stroke-[1.5]" />
              </div>
              <div className="space-y-1">
                <span className="font-display text-[9px] uppercase tracking-widest text-luxury-gold font-semibold block">Contact us</span>
                <a 
                  href="mailto:info@foodkeys.in" 
                  className="hover:text-luxury-gold transition-colors duration-300 text-xs block"
                >
                  info@foodkeys.in
                </a>
                <a 
                  href="tel:+918113903000" 
                  className="hover:text-luxury-gold transition-colors duration-300 text-xs block font-display tracking-wider font-semibold animate-pulse"
                >
                  +91 (811) 390 3000
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom copyright & navigation links row */}
        <div className="mt-12 pt-8 border-t border-luxury-gold/15 flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Copyright */}
          <div className="text-[10px] font-display uppercase tracking-wider text-luxury-cream/40 order-3 md:order-1 text-center md:text-left">
            © 2026 Foodkeys. All rights reserved.
          </div>

          {/* Logo Center */}
          <div className="order-1 md:order-2 cursor-pointer transition-transform hover:scale-105" onClick={scrollToTop}>
            <img 
              src="/logo.png" 
              alt="Foodkeys Logo" 
              className="h-12 md:h-16 w-auto opacity-90 brightness-110" 
            />
          </div>

          {/* Navigation links */}
          <div className="order-2 md:order-3 flex flex-wrap justify-center gap-6 text-[10px] font-display uppercase tracking-widest text-luxury-cream/60">
            <button onClick={() => onNavigate('home')} className="hover:text-luxury-gold transition-colors cursor-pointer">Home</button>
            <button onClick={() => onNavigate('story')} className="hover:text-luxury-gold transition-colors cursor-pointer">Our Story</button>
            <button onClick={() => onNavigate('menu')} className="hover:text-luxury-gold transition-colors cursor-pointer">Menu</button>
            <button onClick={() => onNavigate('testimonials')} className="hover:text-luxury-gold transition-colors cursor-pointer">FAQ</button>
          </div>

        </div>

      </div>
    </footer>
  );
}
