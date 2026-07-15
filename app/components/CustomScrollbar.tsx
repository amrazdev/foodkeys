"use client";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';

interface CustomScrollbarProps {
  lenis: Lenis | null;
  darkMode: boolean;
}

export default function CustomScrollbar({ lenis, darkMode }: CustomScrollbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Calculate the custom scroll progress (0 to 1)
  const updateScrollStats = () => {
    if (typeof window === 'undefined') return;

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight;
    const winHeight = window.innerHeight;
    const scrollableHeight = docHeight - winHeight;

    if (scrollableHeight <= 0) {
      setScrollProgress(0);
      setIsVisible(false);
      return;
    }

    setIsVisible(true);

    // Calculate progress (0 to 1)
    const progress = Math.min(Math.max(scrollTop / scrollableHeight, 0), 1);
    setScrollProgress(progress);
  };

  // Listen to scrolls using Lenis, fallback to window scroll
  useEffect(() => {
    if (lenis) {
      lenis.on('scroll', updateScrollStats);
    } else {
      window.addEventListener('scroll', updateScrollStats);
    }

    window.addEventListener('resize', updateScrollStats);
    updateScrollStats();

    // Trigger update after brief timeout to capture dynamic content hydration
    const timer = setTimeout(updateScrollStats, 800);

    return () => {
      if (lenis) {
        lenis.off('scroll', updateScrollStats);
      } else {
        window.removeEventListener('scroll', updateScrollStats);
      }
      window.removeEventListener('resize', updateScrollStats);
      clearTimeout(timer);
    };
  }, [lenis]);

  if (!isVisible) return null;

  return (
    <div
      className="fixed right-2.5 top-6 bottom-6 w-0.5 z-40 select-none pointer-events-none"
    >
      {/* Background Track Rail */}
      <div className={`absolute inset-0 w-full h-full rounded-full transition-colors duration-300 ${
        darkMode 
          ? 'bg-luxury-gold/15' 
          : 'bg-luxury-teal/10'
      }`} />

      {/* Progress Fill Indicator */}
      <div
        className={`absolute top-0 left-0 w-full rounded-full origin-top transition-transform duration-75 ${
          darkMode
            ? 'bg-luxury-gold shadow-[0_0_8px_rgba(212,175,55,0.4)]'
            : 'bg-luxury-teal shadow-[0_0_8px_rgba(5,35,33,0.2)]'
        }`}
        style={{
          height: '100%',
          transform: `scaleY(${scrollProgress})`,
        }}
      />
    </div>
  );
}
