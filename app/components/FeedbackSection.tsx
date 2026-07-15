"use client";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { REVIEWS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface FeedbackSectionProps {
  darkMode: boolean;
}

export default function FeedbackSection({ darkMode }: FeedbackSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  // Autoplay slider interval
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection('right');
      setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setDirection('left');
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection('right');
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const currentReview = REVIEWS[currentIndex];

  return (
    <section id="testimonials" className={`py-24 transition-colors duration-700 relative overflow-hidden ${
      darkMode ? 'bg-luxury-teal-light' : 'bg-white'
    }`}>
      {/* Decorative quotes watermark */}
      <div className={`absolute left-1/2 -translate-x-1/2 top-10 font-serif text-[180px] leading-none opacity-5 tracking-widest select-none pointer-events-none ${
        darkMode ? 'text-white' : 'text-luxury-teal'
      }`}>
        “
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center space-y-10">
        
        {/* Section Title */}
        <div className="space-y-3">
          <span className="font-display text-xs uppercase tracking-[0.3em] text-luxury-gold font-semibold block">
            GUEST EXPERIENCES & FEEDBACK
          </span>
          <h2 className={`font-serif text-4xl sm:text-5xl font-normal tracking-tight ${
            darkMode ? 'text-luxury-cream' : 'text-luxury-teal'
          }`}>
            Users Feedback <br />
            <span className="italic font-light text-luxury-gold">unrivaled dining brilliance</span>
          </h2>
        </div>

        {/* Dynamic Carousel Container */}
        <div className="relative min-h-[250px] flex items-center justify-center py-6">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: direction === 'right' ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction === 'right' ? -40 : 40 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="space-y-6 max-w-2xl mx-auto"
            >
              {/* Star rating */}
              <div className="flex justify-center text-amber-500 space-x-1">
                {[...Array(currentReview.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current stroke-none" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className={`font-serif text-lg sm:text-xl font-light italic leading-relaxed ${
                darkMode ? 'text-luxury-cream/90' : 'text-luxury-teal/90'
              }`}>
                "{currentReview.text}"
              </blockquote>

              {/* Author Info */}
              <div className="flex flex-col items-center justify-center pt-4 space-y-1">
                <div className="text-center">
                  <h4 className={`font-display text-xs font-semibold uppercase tracking-[0.25em] ${
                    darkMode ? 'text-luxury-cream' : 'text-luxury-teal'
                  }`}>
                    {currentReview.author}
                  </h4>
                  <p className="text-[10px] font-serif text-luxury-gold italic tracking-wide mt-1">
                    {currentReview.role} · verified customer
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel controls & indexes */}
        <div className="flex items-center justify-center space-x-8 pt-4">
          <button
            onClick={handlePrev}
            className={`p-3 rounded-full border transition-all duration-300 hover:scale-105 cursor-pointer ${
              darkMode 
                ? 'border-luxury-gold/20 text-luxury-gold hover:bg-luxury-teal' 
                : 'border-luxury-teal/15 text-luxury-teal hover:bg-luxury-cream'
            }`}
            aria-label="Previous review"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Dots indexes indicator */}
          <div className="flex items-center space-x-2.5">
            {REVIEWS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 'right' : 'left');
                  setCurrentIndex(idx);
                }}
                className={`h-1.5 transition-all duration-500 rounded-full cursor-pointer ${
                  currentIndex === idx 
                    ? 'w-6 bg-luxury-gold' 
                    : 'w-1.5 bg-luxury-gold/30 hover:bg-luxury-gold/65'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className={`p-3 rounded-full border transition-all duration-300 hover:scale-105 cursor-pointer ${
              darkMode 
                ? 'border-luxury-gold/20 text-luxury-gold hover:bg-luxury-teal' 
                : 'border-luxury-teal/15 text-luxury-teal hover:bg-luxury-cream'
            }`}
            aria-label="Next review"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
