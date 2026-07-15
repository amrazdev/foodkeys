"use client";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import Header from './components/Header';
import Hero from './components/Hero';
import Story from './components/Story';
import MenuSection from './components/MenuSection';
import FeedbackSection from './components/FeedbackSection';
import ContactSection from './components/ContactSection';
import PhilosophyBanner from './components/PhilosophyBanner';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import CustomCursor from './components/CustomCursor';
import CustomScrollbar from './components/CustomScrollbar';
import { Sparkles, Heart, MapPin } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [lenisRef, setLenisRef] = useState<Lenis | null>(null);


  // Apply dark mode theme class to document body
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.style.backgroundColor = '#052321';
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#faf6f0';
    }
  }, [darkMode]);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    setLenisRef(lenis);

    // Update ScrollTrigger calculations when Lenis scrolls
    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    // Synchronize Lenis raf rendering with the GSAP ticker
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateTicker);
    };
  }, []);

  // Force ScrollTrigger and Lenis recalculation once layout mounts to avoid initial height gaps
  useEffect(() => {
    const refreshAll = () => {
      ScrollTrigger.refresh();
      if (lenisRef) {
        lenisRef.resize();
      }
    };
    
    const t1 = setTimeout(refreshAll, 200);
    const t2 = setTimeout(refreshAll, 800);
    
    window.addEventListener('load', refreshAll);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('load', refreshAll);
    };
  }, [lenisRef]);

  // Smooth scroll navigate helper
  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'home') {
      if (lenisRef) {
        lenisRef.scrollTo(0, { duration: 1.5 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      if (lenisRef) {
        lenisRef.scrollTo(element, { duration: 1.5, offset: -80 });
      } else {
        const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 overflow-x-hidden ${
      darkMode ? 'bg-luxury-teal text-luxury-cream' : 'bg-luxury-cream text-luxury-teal'
    }`}>
      {/* Custom Custom Cursor & Custom Scrollbar */}
      {/* <CustomCursor /> */}
      <CustomScrollbar lenis={lenisRef} darkMode={darkMode} />

     
      {/* Main Header / Navigation */}
      <Header 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        onNavigate={handleNavigate} 
      />

      {/* Main Hero Showcase */}
      <main id="home">
        <Hero 
          darkMode={darkMode}
          onContactClick={() => handleNavigate('contact')}
          onExploreMenuClick={() => handleNavigate('menu')}
        />

        <div className={`py-4 overflow-hidden border-y border-luxury-gold/20 select-none whitespace-nowrap z-10 relative uppercase tracking-[0.2em] font-display text-[10px] md:text-xs font-semibold ${
          darkMode ? 'bg-luxury-teal text-luxury-gold-bright/90' : 'bg-luxury-cream-dark/50 text-luxury-teal/90'
        }`}>
          <div className="inline-block animate-marquee-loop">
            <span className="mx-6">★ MALABAR BEEF BIRIYANI</span>
            <span className="mx-6">★ THE FAMOUS GRILLED AYKOORA FISH FRY</span>
            <span className="mx-6">★ TRADITIONAL KERALA SPICY PRAWNS ROAST</span>
            <span className="mx-6">★ FLAKY HAND-BEATEN MALABAR POROTTA</span>
            <span className="mx-6">★ SLOW-ROASTED BEEF ULARTHIYATHU</span>
            <span className="mx-6">★ COCO-SMOKED CHICKEN ALFAHAM</span>
            <span className="mx-6">★ AMBIENT HIGHWAY STOP-OVER</span>
          </div>
          <div className="inline-block animate-marquee-loop-duplicate">
            <span className="mx-6">★ MALABAR BEEF BIRIYANI</span>
            <span className="mx-6">★ THE FAMOUS GRILLED AYKOORA FISH FRY</span>
            <span className="mx-6">★ TRADITIONAL KERALA SPICY PRAWNS ROAST</span>
            <span className="mx-6">★ FLAKY HAND-BEATEN MALABAR POROTTA</span>
            <span className="mx-6">★ SLOW-ROASTED BEEF ULARTHIYATHU</span>
            <span className="mx-6">★ COCO-SMOKED CHICKEN ALFAHAM</span>
            <span className="mx-6">★ AMBIENT HIGHWAY STOP-OVER</span>
          </div>
        </div>

        {/* Narrative Story / Heritage Section */}
        <Story darkMode={darkMode} />

        {/* Interactive Menu preview list with modal detail drawer */}
        <MenuSection 
          darkMode={darkMode} 
          onInquireClick={() => handleNavigate('contact')} 
        />

        {/* Interstitial banner: Highlight family parking convenience */}
        <section className={`py-16 md:py-24 border-y relative overflow-hidden text-center transition-colors duration-500 ${
          darkMode 
            ? 'bg-radial from-luxury-teal-light to-luxury-teal border-luxury-gold/15' 
            : 'bg-white border-luxury-gold/25'
        }`}>
          <div className="absolute inset-0 opacity-5 hidden md:flex items-center justify-center pointer-events-none">
            <span className="font-serif text-[18vw] leading-none uppercase font-extrabold select-none">
              DINE OUT
            </span>
          </div>

          <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-6">
            <div className="flex justify-center text-luxury-gold">
              <Heart className="w-8 h-8 fill-luxury-gold/10" />
            </div>
            <h3 className={`font-serif text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight ${
              darkMode ? 'text-luxury-cream' : 'text-luxury-teal'
            }`}>
              "Undoubtedly one of the best family stops in Koduvally."
            </h3>
            <p className="font-serif text-sm font-light max-w-xl mx-auto leading-relaxed opacity-75">
              With over 45+ dedicated vehicle parking bays, a clean, refreshing prayer lounge, and pristine restrooms, 
              we guarantee absolute peace of mind for you, your family, and long-distance travelers.
            </p>
            <div className="pt-4 flex justify-center">
              <button
                onClick={() => handleNavigate('contact')}
                className={`px-6 py-3 border font-display text-[10px] uppercase tracking-[0.2em] font-semibold flex items-center space-x-2 cursor-pointer ${
                  darkMode 
                    ? 'border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-teal' 
                    : 'border-luxury-teal text-luxury-teal hover:bg-luxury-teal hover:text-luxury-cream'
                }`}
              >
                <MapPin className="w-4 h-4 stroke-[1.5]" />
                <span>Locate Us & Directions</span>
              </button>
            </div>
          </div>
        </section>

        {/* Verified diners Google local guides carousel */}
        <FeedbackSection darkMode={darkMode} />

        {/* Direct coordinate directions and real-time validated form */}
        <ContactSection darkMode={darkMode} />
        
        {/* Transitional brand commitment philosophy banner */}
        <PhilosophyBanner darkMode={darkMode} />
      </main>

      {/* Styled Luxury Footer */}
      <Footer 
        darkMode={darkMode} 
        onNavigate={handleNavigate} 
      />

      {/* Floating WhatsApp butler AI agent */}
      <WhatsAppFloat darkMode={darkMode} />

      {/* Inline styles for custom animations */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee-loop {
          display: inline-block;
          animation: marquee 35s linear infinite;
        }
        .animate-marquee-loop-duplicate {
          display: inline-block;
          animation: marquee 35s linear infinite;
        }
        /* Custom scrollbar hides */
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
