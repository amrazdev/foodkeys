"use client";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Sun, Moon, Calendar, Menu as MenuIcon, X, Clock, MapPin, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onNavigate: (sectionId: string) => void;
}

export default function Header({ darkMode, setDarkMode, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);

  const lastScrollY = useRef(0);

  // Track scroll position for smart hide/reveal and glassmorphism effect
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 20) {
        setVisible(true);
        setScrolled(false);
      } else {
        setScrolled(true);

        // Hide when scrolling down, show when scrolling up (only if mobile drawer is closed)
        if (currentScrollY > lastScrollY.current && !mobileMenuOpen) {
          setVisible(false);
        } else {
          setVisible(true);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  // Simple dynamic opening status checker
  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const hours = now.getHours();
      // Open between 11 AM and 11:30 PM (23.5)
      const currentDecimal = hours + now.getMinutes() / 60;
      if (currentDecimal >= 11 && currentDecimal < 23.5) {
        setIsOpenNow(true);
      } else {
        setIsOpenNow(false);
      }
    };
    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Our Story', id: 'story' },
    { name: 'Fine Menu', id: 'menu' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Contact Us', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Main Navbar */}
      <header className={`${scrolled ? 'fixed py-2 shadow-lg border-b' : 'absolute py-5 border-b border-transparent'} top-0 left-0 w-full z-50 transition-all duration-500 ${
        visible ? 'translate-y-0' : '-translate-y-full'
      } ${
        scrolled 
          ? darkMode 
            ? 'bg-luxury-teal/95 backdrop-blur-md border-luxury-gold/15' 
            : 'bg-luxury-cream/95 backdrop-blur-md border-luxury-gold/25'
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo Brand matching references */}
          <div 
            onClick={() => handleLinkClick('home')}
            className="cursor-pointer group flex items-center py-1"
          >
            <img 
              src="/foodkeys.png" 
              alt="Foodkeys Logo" 
              className="h-10 md:h-18 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`font-display text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 relative py-2 group cursor-pointer ${
                  darkMode ? 'text-luxury-cream/90 hover:text-luxury-gold' : 'text-luxury-teal hover:text-luxury-gold'
                }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 w-0 h-[1.5px] transition-all duration-300 group-hover:w-full ${
                  darkMode ? 'bg-luxury-gold' : 'bg-luxury-gold'
                }`} />
              </button>
            ))}
          </nav>

          {/* Right side controls */}
          <div className="flex items-center space-x-4">


            {/* Contact Us Button (Desktop) */}
            <button
              onClick={() => handleLinkClick('contact')}
              className={`hidden md:flex items-center space-x-2 border font-display text-xs uppercase tracking-[0.2em] font-medium px-5 py-2.5 transition-all duration-300 group cursor-pointer ${
                darkMode 
                  ? 'bg-luxury-gold text-luxury-teal border-luxury-gold hover:bg-transparent hover:text-luxury-gold' 
                  : 'bg-luxury-teal text-luxury-cream border-luxury-teal hover:bg-transparent hover:text-luxury-teal'
              }`}
            >
              <Phone className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>Contact Us</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 rounded-md transition-all duration-300 cursor-pointer ${
                darkMode ? 'text-luxury-gold' : 'text-luxury-teal'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className={`fixed inset-0 z-1000 flex flex-col p-6 lg:hidden h-screen w-screen overflow-y-auto ${
              darkMode 
                ? 'bg-luxury-teal text-luxury-cream' 
                : 'bg-luxury-cream text-luxury-teal'
            }`}
          >
            {/* Overlay Top bar with brand logo & close button */}
            <div className="flex justify-between items-center pb-6 border-b border-luxury-gold/15">
              <div className="flex flex-col text-left">
                <span className={`font-display text-base font-bold tracking-[0.2em] ${
                  darkMode ? 'text-luxury-gold' : 'text-luxury-teal'
                }`}>
                  FOODKEYS
                </span>
                <span className={`text-[8px] font-display uppercase tracking-[0.3em] font-semibold ${
                  darkMode ? 'text-luxury-gold-bright' : 'text-luxury-teal/75'
                }`}>
                  THE RESTAURANT
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className={`p-2 rounded-full border transition-all duration-300 cursor-pointer ${
                  darkMode ? 'border-luxury-gold/25 text-luxury-gold hover:bg-luxury-teal-light' : 'border-luxury-teal/15 text-luxury-teal hover:bg-luxury-cream-dark/50'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Status indicator inside drawer */}
            <div className={`p-4 mt-6 mb-6 rounded flex items-center justify-between text-xs font-display tracking-wider ${
              darkMode ? 'bg-luxury-teal-light' : 'bg-luxury-cream-dark/50'
            }`}>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 stroke-[1.5] text-luxury-gold" />
                <span>Today: 11:00 AM – 11:30 PM</span>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-semibold ${
                isOpenNow ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
              }`}>
                {isOpenNow ? 'Open Now' : 'Closed'}
              </span>
            </div>

            {/* Links Stack */}
            <div className="flex flex-col space-y-5 grow justify-center my-4">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-left font-serif text-2xl tracking-wide border-b border-dashed pb-2 flex justify-between items-center ${
                    darkMode ? 'border-luxury-gold/10 hover:text-luxury-gold' : 'border-luxury-gold/20 hover:text-luxury-gold'
                  }`}
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-display tracking-[0.2em] opacity-50">0{idx + 1}</span>
                </motion.button>
              ))}
            </div>

            {/* Footer details in Drawer */}
            <div className="mt-auto space-y-4 pt-6 border-t border-luxury-gold/10 text-center">
              <button
                onClick={() => handleLinkClick('contact')}
                className={`w-full py-3.5 flex items-center justify-center space-x-2 border font-display text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 ${
                  darkMode 
                    ? 'bg-luxury-gold text-luxury-teal border-luxury-gold' 
                    : 'bg-luxury-teal text-luxury-cream border-luxury-teal'
                }`}
              >
                <Phone className="w-4 h-4" />
                <span>Contact & Order Now</span>
              </button>
              <p className="text-[10px] font-display uppercase tracking-widest opacity-60">
                081139 03000 · Koduvally, Kerala
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
