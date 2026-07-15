"use client";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect } from 'react';
import { Star, Sparkles, ChevronDown, Award, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  darkMode: boolean;
  onContactClick: () => void;
  onExploreMenuClick: () => void;
}

export default function Hero({ darkMode, onContactClick, onExploreMenuClick }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current || !plateRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      // Plate parallax scrolling, spinning and scaling (moves more on scroll)
      gsap.set(plateRef.current, { xPercent: -50, x: 0 });
      gsap.to(plateRef.current, {
        xPercent: -50,
        y: -340,
        rotation: 160,
        scale: 1.15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Content parallax scrolling and fading
      gsap.to(contentRef.current, {
        y: 80,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-dvh w-full flex flex-col items-center justify-start overflow-hidden pt-[120px] md:pt-[150px]">
      {/* Background Video with elegant poster overlay */}
      <div className="absolute inset-0 z-0 w-full h-full overflow-hidden bg-luxury-teal">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-120 origin-center"
          src="/restaurant-promo-video.mp4"
        />
        {/* Color gradients over background video */}
        <div className={`absolute inset-0 transition-colors duration-700 z-1 ${darkMode
            ? 'bg-linear-to-b from-luxury-teal/90 via-luxury-teal/80 to-luxury-teal'
            : 'bg-linear-to-b from-white/90 via-white/75 to-luxury-cream'
          }`} />
      </div>

      <div ref={contentRef} className="max-w-4xl mx-auto px-6 z-10 w-full relative text-center">
        <div className="flex flex-col items-center space-y-6 md:space-y-8 text-center w-full">

          {/* Main Headline */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className={`font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.2] tracking-tight text-center ${darkMode ? 'text-luxury-cream' : 'text-luxury-teal'
                }`}
            >
              Dine in the Quiet <br />
              <span className="italic font-light text-luxury-gold font-serif">of an Evening</span>
            </motion.h1>
          </div>

          {/* Brief high-end narrative */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`max-w-2xl mx-auto font-serif text-sm sm:text-md md:text-lg leading-relaxed font-light text-center opacity-90 ${darkMode ? 'text-luxury-cream/80' : 'text-luxury-teal/80'
              }`}
          >
            Where South Indian heritage meets modern luxury. Experience refined coastal delicacies, legendary biriyani, and traditional recipes crafted with absolute consistency.
          </motion.p>

          {/* High-end CTA button - Single centered luxury button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center justify-center pt-2"
          >
            <button
              onClick={onExploreMenuClick}
              className="relative px-10 py-4 overflow-hidden font-display text-[10px] uppercase tracking-[0.3em] font-semibold transition-all duration-300 shadow-xl group cursor-pointer bg-luxury-gold text-luxury-teal hover:bg-luxury-gold-bright"
            >
              <span className="relative z-10">Explore Menu</span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-white/10 transition-transform duration-500" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Parallax Floating Gourmet Food Plate */}
      <div
        ref={plateRef}
        className="absolute bottom-[-200px] sm:bottom-[-280px] md:bottom-[-360px] lg:bottom-[-440px] left-1/2 -translate-x-1/2 w-[320px] sm:w-[440px] md:w-[560px] lg:w-[680px] aspect-square z-20 pointer-events-none select-none filter drop-shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
      >
        <motion.img
          initial={{ scale: 0.6, rotate: -60, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          src="/gourmet-plate.png"
          alt="Gourmet Food Plate Parallax"
          className="w-full h-full object-cover rounded-full"
        />
      </div>

      {/* Floating Scroll Down Arrow */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-1 opacity-70">
        <span className={`font-display text-[8px] uppercase tracking-[0.3em] ${darkMode ? 'text-luxury-gold' : 'text-luxury-teal'
          }`}>
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown className={`w-4 h-4 ${darkMode ? 'text-luxury-gold' : 'text-luxury-teal'}`} />
        </motion.div>
      </div>
    </section>
  );
}
