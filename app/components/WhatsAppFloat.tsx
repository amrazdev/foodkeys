"use client";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X } from 'lucide-react';

interface WhatsAppFloatProps {
  darkMode: boolean;
}

export default function WhatsAppFloat({ darkMode }: WhatsAppFloatProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const phoneNumber = "15551398764";
  const message = "Hello Foodkeys! I'd like to chat with your AI dining butler to explore the menu and reserve a table.";
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  // Automatically show the tooltip briefly after mount to draw attention elegantly
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-2 pointer-events-none">
      {/* Premium Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className={`pointer-events-auto flex items-center space-x-3 px-4 py-2.5 rounded-sm border shadow-2xl max-w-[260px] ${
              darkMode 
                ? 'bg-luxury-teal text-luxury-cream border-luxury-gold/30' 
                : 'bg-white text-luxury-teal border-luxury-teal/15'
            }`}
          >
            <div className="grow text-left">
              <p className="text-[10px] font-display uppercase tracking-widest font-bold text-luxury-gold">
                AI Butler
              </p>
              <p className="text-[11px] font-serif font-light leading-snug mt-0.5">
                Need recommendations? Ask our AI Butler on WhatsApp!
              </p>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
              className="opacity-60 hover:opacity-100 transition-opacity p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <div className="relative pointer-events-auto">
        {/* Pulsing ring indicator */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/20 dark:bg-luxury-gold/20 animate-ping pointer-events-none" />

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setShowTooltip(false)}
          className={`flex items-center justify-center w-14 h-14 rounded-full shadow-2xl transition-all duration-500 hover:scale-110 hover:-rotate-12 group border ${
            darkMode 
              ? 'bg-luxury-teal border-luxury-gold/45 text-luxury-cream hover:bg-[#25D366] hover:border-[#25D366] hover:text-white' 
              : 'bg-white border-luxury-teal/20 text-luxury-teal hover:bg-[#25D366] hover:border-[#25D366] hover:text-white'
          }`}
          aria-label="Chat with AI Butler on WhatsApp"
        >
          {/* Official WhatsApp SVG Logo inside group transition */}
          <svg 
            viewBox="0 0 448 512" 
            className="w-6 h-6 fill-current transition-transform duration-300 group-hover:scale-105"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
          </svg>
        </a>
      </div>
    </div>
  );
}
