"use client";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    // Hide custom cursor on touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
      return;
    }

    setHidden(false);

    // Initial position states
    const mouse = { x: 0, y: 0 };
    
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Animate inner dot instantly or with minimal delay
      if (dotRef.current) {
        gsap.to(dotRef.current, {
          x: mouse.x,
          y: mouse.y,
          duration: 0.05,
          ease: 'power2.out',
        });
      }

      // Animate outer ring with elegant lag/spring delay
      if (ringRef.current) {
        gsap.to(ringRef.current, {
          x: mouse.x,
          y: mouse.y,
          duration: 0.3,
          ease: 'power3.out',
        });
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    const onMouseEnterLink = () => setIsHovered(true);
    const onMouseLeaveLink = () => setIsHovered(false);

    // Bind events
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    // Find and observe interactive elements for custom hover states
    const addHoverListeners = () => {
      const interactiveElements = document.querySelectorAll(
        'a, button, [role="button"], input, select, textarea, .clickable-card'
      );
      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnterLink);
        el.addEventListener('mouseleave', onMouseLeaveLink);
      });
    };

    addHoverListeners();

    // Create a MutationObserver to watch for dynamically added elements (like steps, modal changes)
    const observer = new MutationObserver(() => {
      addHoverListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      observer.disconnect();
      
      const interactiveElements = document.querySelectorAll(
        'a, button, [role="button"], input, select, textarea, .clickable-card'
      );
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterLink);
        el.removeEventListener('mouseleave', onMouseLeaveLink);
      });
    };
  }, []);

  if (hidden) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] select-none mix-blend-difference hidden md:block">
      {/* Inner fine dot */}
      <div
        ref={dotRef}
        className="fixed w-2 h-2 rounded-full bg-luxury-cream -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-150"
        style={{
          transform: 'translate(-50%, -50%)',
        }}
      />
      {/* Outer elegant ring */}
      <div
        ref={ringRef}
        className={`fixed rounded-full border border-luxury-gold/80 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center transition-all duration-300 ${
          isHovered 
            ? 'w-12 h-12 bg-luxury-gold/15 border-luxury-gold-bright scale-110' 
            : isClicking 
              ? 'w-6 h-6 bg-luxury-gold/30 border-luxury-gold scale-90' 
              : 'w-8 h-8'
        }`}
        style={{
          transform: 'translate(-50%, -50%)',
        }}
      >
        {isHovered && (
          <div className="w-1.5 h-1.5 rounded-full bg-luxury-gold-bright animate-ping" />
        )}
      </div>
    </div>
  );
}
