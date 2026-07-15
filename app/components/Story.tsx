"use client";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface StoryProps {
  darkMode: boolean;
}

export default function Story({ darkMode }: StoryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgBackRef = useRef<HTMLDivElement>(null);
  const imgFrontRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Register GSAP ScrollTrigger plugin safely
    gsap.registerPlugin(ScrollTrigger);

    // Safeguard to ensure references are hydrated before starting GSAP
    if (!sectionRef.current || !imgBackRef.current || !imgFrontRef.current || !textRef.current) {
      return;
    }
    
    const ctx = gsap.context(() => {
      // Parallax effect on the background image (moves slower)
      gsap.fromTo(imgBackRef.current,
        { y: -20 },
        {
          y: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          }
        }
      );

      // Parallax effect on the foreground image (moves faster)
      gsap.fromTo(imgFrontRef.current,
        { y: 30 },
        {
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          }
        }
      );

      // Reveal text block elements sequentially on scroll
      gsap.fromTo('.reveal-item',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 85%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="story" 
      ref={sectionRef}
      className={`relative min-h-screen lg:h-dvh w-full flex flex-col justify-center py-16 lg:py-0 transition-colors duration-700 overflow-hidden ${
        darkMode ? 'bg-luxury-teal' : 'bg-luxury-cream'
      }`}
    >
      {/* Editorial Grid Lines */}
      <div className="absolute inset-y-0 left-6 md:left-12 lg:left-24 w-px bg-luxury-gold/10 pointer-events-none z-0" />
      <div className="absolute inset-y-0 right-6 md:right-12 lg:right-24 w-px bg-luxury-gold/10 pointer-events-none z-0" />
      
      {/* Ambient background glows */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text Content Column */}
          <div ref={textRef} className="lg:col-span-5 text-left flex flex-col space-y-6">
            <div className="space-y-2">
              <span className="reveal-item font-display text-[9px] uppercase tracking-[0.35em] text-luxury-gold font-semibold block">
                — THE PHILOSOPHY
              </span>
              <h2 className={`reveal-item font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.2] tracking-tight ${
                darkMode ? 'text-luxury-cream' : 'text-luxury-teal'
              }`}>
                Heritage Meets <br />
                <span className="italic font-light text-luxury-gold font-serif">Gastronomy</span>
              </h2>
            </div>

            <div className={`reveal-item space-y-4 font-serif text-sm sm:text-base leading-relaxed font-light ${
              darkMode ? 'text-luxury-cream/80' : 'text-luxury-teal/80'
            }`}>
              <p>
                Nestled in Palakkutty, Koduvally, <strong>Foodkeys</strong> is a sanctuary of culinary heritage, serving as a gathering point for family banquets and highway travelers seeking authentic taste.
              </p>
              <p>
                From flaky Malabar porotta served golden-brown to crispy ghee roast dosas, sizzle-kissed Alfaham, and our legendary wood-fired beef biriyani, each dish celebrates a legacy of absolute consistency.
              </p>
            </div>

            {/* Quote Element */}
            <div className="reveal-item pl-3 border-l-2 border-luxury-gold py-0.5">
              <p className="font-serif italic text-xs text-luxury-gold leading-relaxed">
                "We do not simplify recipes. We elevate them with patience, surgical consistency, and respect for heritage."
              </p>
            </div>

            {/* Chapters layout (Horizontal Grid) */}
            <div className="reveal-item pt-6 border-t border-luxury-gold/20">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  {
                    num: '01',
                    title: 'The Origin',
                    desc: 'Born on the Kozhikode highway, serving regional flavors.'
                  },
                  {
                    num: '02',
                    title: 'The Craft',
                    desc: 'Handcrafted spices and slow-cooking fine standards.'
                  },
                  {
                    num: '03',
                    title: 'The Service',
                    desc: 'Advanced sanitization and hospitality for 150+ guests.'
                  }
                ].map((chapter, i) => (
                  <div key={i} className="flex flex-col space-y-1.5 group">
                    <div className="flex items-center space-x-2">
                      <span className="font-display text-[9px] uppercase tracking-wider text-luxury-gold font-semibold">
                        {chapter.num}
                      </span>
                      <h4 className={`font-serif text-sm font-semibold tracking-wide transition-colors group-hover:text-luxury-gold ${
                        darkMode ? 'text-luxury-cream' : 'text-luxury-teal'
                      }`}>
                        {chapter.title}
                      </h4>
                    </div>
                    <p className={`text-[11px] leading-relaxed font-light ${
                      darkMode ? 'text-luxury-cream/60' : 'text-luxury-teal/60'
                    }`}>
                      {chapter.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Visual Images Column */}
          <div className="lg:col-span-7 relative flex justify-center items-center w-full h-[45dvh] lg:h-[60dvh] overflow-visible">
            
            {/* Background Parallax Image with fine gold border overlay */}
            <div 
              ref={imgBackRef}
              className="absolute left-0 top-[10%] w-[52%] aspect-3/4 z-0 overflow-hidden border border-luxury-gold/20 shadow-2xl rounded-sm"
            >
              <div className="absolute inset-0 bg-black/20 z-1 pointer-events-none" />
              <img
                src="https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=1000&q=80"
                alt="Flaky Malabar Porotta"
                className="w-full h-full object-cover scale-105"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Foreground Parallax Image with thick gold border and offset frame */}
            <div 
              ref={imgFrontRef}
              className="absolute right-0 bottom-[5%] w-[58%] aspect-square z-10 overflow-hidden border-2 border-luxury-gold shadow-3xl rounded-sm"
            >
              <div className="absolute inset-0 bg-black/10 z-1 pointer-events-none" />
              <img
                src="https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=80"
                alt="Crispy Ghee Roast Dosa"
                className="w-full h-full object-cover scale-105"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Decorative fine gold frame around the layout */}
            <div className="absolute -inset-4 border border-luxury-gold/5 pointer-events-none z-0 m-4 rounded-sm hidden lg:block" />
            
            {/* Watermark Heritage text */}
            <div className={`absolute right-4 bottom-4 font-serif text-7xl md:text-9xl opacity-5 tracking-widest select-none z-0 pointer-events-none ${
              darkMode ? 'text-white' : 'text-luxury-teal'
            }`}>
              HERITAGE
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
