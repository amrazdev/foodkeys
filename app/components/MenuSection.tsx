"use client";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { Search, Flame, CircleDot, Star, Eye, X, ArrowUpRight, Check } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface MenuSectionProps {
  darkMode: boolean;
  onInquireClick: () => void;
}

export default function MenuSection({ darkMode, onInquireClick }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'signatures' | 'south-indian' | 'kerala-specials' | 'drinks'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [showAllMobile, setShowAllMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Reset showAllMobile on category or search change
  useEffect(() => {
    setShowAllMobile(false);
  }, [activeCategory, searchQuery]);

  const categories = [
    { label: 'All Dishes', id: 'all' },
    { label: 'Royal Signatures', id: 'signatures' },
    { label: 'South Indian Crepes', id: 'south-indian' },
    { label: 'Kerala Slow-Roasts', id: 'kerala-specials' },
    { label: 'Desserts & Drinks', id: 'drinks' },
  ];

  // Filter and search logic
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const displayedItems = useMemo(() => {
    if (isMobile && !showAllMobile) {
      return filteredItems.slice(0, 6);
    }
    return filteredItems;
  }, [filteredItems, isMobile, showAllMobile]);

  return (
    <section id="menu" className={`py-24 transition-colors duration-700 relative overflow-hidden ${
      darkMode ? 'bg-luxury-teal-light' : 'bg-white'
    }`}>
      {/* Absolute Decorative elements */}
      <div className="absolute left-0 top-1/4 w-72 h-72 bg-luxury-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute right-0 bottom-1/4 w-72 h-72 bg-luxury-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Block */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <span className="font-display text-xs uppercase tracking-[0.3em] text-luxury-gold font-semibold block">
            CULINARY COMPOSITIONS
          </span>
          <h2 className={`font-serif text-4xl sm:text-5xl font-normal leading-tight tracking-tight ${
            darkMode ? 'text-luxury-cream' : 'text-luxury-teal'
          }`}>
            A Menu Written <br />
            <span className="italic font-light text-luxury-gold font-serif">by the seasons</span> and spices.
          </h2>
          <div className={`w-16 h-[1.5px] mx-auto my-3 ${darkMode ? 'bg-luxury-gold/50' : 'bg-luxury-gold'}`} />
          <p className="text-sm font-serif font-light leading-relaxed opacity-75">
            Discover delicate coastal seafood, aromatic heritage biriyanis, and flaky griddled flatbreads, 
            each made with surgical hygiene and masterfully proportioned spices.
          </p>
        </div>

        {/* Filter & Search Bar Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 pb-6 border-b border-luxury-gold/15">
          {/* Category Filters */}
          <div className="flex flex-nowrap items-center gap-2 w-full md:w-auto overflow-x-auto no-scrollbar scroll-smooth pb-3 -mb-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`shrink-0 px-5 py-2.5 font-display text-[11px] uppercase tracking-wider font-semibold transition-all duration-300 rounded-sm cursor-pointer border ${
                  activeCategory === cat.id
                    ? darkMode
                      ? 'bg-luxury-gold text-luxury-teal border-luxury-gold shadow-lg shadow-luxury-gold/10'
                      : 'bg-luxury-teal text-luxury-cream border-luxury-teal shadow-lg shadow-luxury-teal/10'
                    : darkMode
                      ? 'border-luxury-gold/15 text-luxury-cream/80 hover:border-luxury-gold/50 hover:text-luxury-gold'
                      : 'border-luxury-teal/10 text-luxury-teal/80 hover:border-luxury-teal/50 hover:text-luxury-teal'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Inputs */}
          <div className="relative w-full md:max-w-xs">
            <input
              type="text"
              placeholder="Search dishes, ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full py-2.5 pl-10 pr-4 rounded-sm font-display text-xs tracking-wider outline-none border transition-all duration-300 ${
                darkMode 
                  ? 'bg-luxury-teal text-luxury-cream border-luxury-gold/20 focus:border-luxury-gold/60 placeholder-luxury-cream/40' 
                  : 'bg-luxury-cream text-luxury-teal border-luxury-teal/15 focus:border-luxury-teal/60 placeholder-luxury-teal/40'
              }`}
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 opacity-50 text-luxury-gold" />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs opacity-50 hover:opacity-100"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 space-y-3">
            <p className="font-serif text-lg italic opacity-75">No culinary creations match your query.</p>
            <button 
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="text-xs font-display text-luxury-gold hover:underline uppercase tracking-widest"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className={`group flex flex-col justify-between border rounded-sm overflow-hidden transition-all duration-500 hover:shadow-2xl ${
                darkMode 
                  ? 'bg-luxury-teal border-luxury-gold/10 hover:border-luxury-gold/30 hover:shadow-black/40' 
                  : 'bg-luxury-cream border-luxury-gold/20 hover:border-luxury-gold/40 hover:shadow-luxury-gold/5'
              }`}
            >
              <div className="relative overflow-hidden aspect-4/3">
                {/* Product image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.92] contrast-[1.03]"
                  referrerPolicy="no-referrer"
                />

                {/* Badges Overlay */}
                <div className="absolute top-4 inset-x-4 flex justify-between items-center z-10 pointer-events-none">
                  <div className="flex gap-1.5">
                    {item.isSpicy && (
                      <span className="bg-red-500/90 text-white px-2 py-0.5 rounded-full text-[9px] font-display uppercase tracking-wider font-semibold flex items-center space-x-0.5">
                        <Flame className="w-2.5 h-2.5 fill-current" />
                        <span>Spicy</span>
                      </span>
                    )}
                    {item.isVeg && (
                      <span className="bg-emerald-600/90 text-white px-2 py-0.5 rounded-full text-[9px] font-display uppercase tracking-wider font-semibold flex items-center space-x-1">
                        <CircleDot className="w-2.5 h-2.5" />
                        <span>Veg</span>
                      </span>
                    )}
                  </div>
                  <span className="bg-black/75 backdrop-blur-sm text-luxury-gold px-2.5 py-1 rounded-sm text-[10px] font-display uppercase tracking-widest font-semibold flex items-center space-x-1">
                    <Star className="w-3 h-3 fill-current stroke-none text-amber-400" />
                    <span>{item.rating}</span>
                  </span>
                </div>

                {/* Hover Reveal Details Overlay */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={() => setSelectedDish(item)}
                    className="bg-luxury-gold text-luxury-teal font-display text-xs font-semibold uppercase tracking-widest px-5 py-3 rounded-sm hover:bg-luxury-gold-bright transition-colors shadow-lg flex items-center space-x-2 cursor-pointer"
                  >
                    <span>View Ingredients & Specs</span>
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Text Card content */}
              <div className="p-6 text-left grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-3">
                    <h3 className={`font-serif text-xl font-normal tracking-wide group-hover:text-luxury-gold transition-colors duration-300 ${
                      darkMode ? 'text-luxury-cream' : 'text-luxury-teal'
                    }`}>
                      {item.name}
                    </h3>
                    <span className="font-display text-lg font-bold text-luxury-gold">
                      ₹{item.price}
                    </span>
                  </div>
                  <p className={`font-serif text-sm font-light leading-relaxed line-clamp-3 ${
                    darkMode ? 'text-luxury-cream/70' : 'text-luxury-teal/75'
                  }`}>
                    {item.description}
                  </p>
                </div>

                {/* Bottom line detail */}
                <div className="flex justify-between items-center border-t border-luxury-gold/15 pt-4">
                  <div className="flex flex-wrap gap-1">
                    {item.tags.slice(0, 2).map((tag, idx) => (
                      <span key={idx} className="text-[9px] font-display tracking-widest uppercase opacity-60">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => setSelectedDish(item)}
                    className="text-[10px] font-display text-luxury-gold uppercase tracking-widest font-semibold flex items-center space-x-1 hover:text-luxury-gold-bright transition-colors cursor-pointer"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Collapsible/Expandable Trigger for Mobile viewports */}
        {isMobile && filteredItems.length > 6 && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setShowAllMobile(!showAllMobile)}
              className={`px-8 py-3.5 border font-display text-[10px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 rounded-sm cursor-pointer ${
                darkMode
                  ? 'border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-teal'
                  : 'border-luxury-teal text-luxury-teal hover:bg-luxury-teal hover:text-luxury-cream'
              }`}
            >
              {showAllMobile ? 'Show Less Creations' : `View All Creations (${filteredItems.length})`}
            </button>
          </div>
        )}
      </div>

      {/* Luxury Interactive Dish Spec Modal */}
      <AnimatePresence>
        {selectedDish && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop blurring effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDish(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className={`relative w-full max-w-3xl rounded-sm border overflow-hidden max-h-[90vh] flex flex-col md:flex-row text-left shadow-2xl ${
                darkMode 
                  ? 'bg-luxury-teal border-luxury-gold/35 text-luxury-cream' 
                  : 'bg-white border-luxury-teal/20 text-luxury-teal'
              }`}
            >
              {/* Image Column */}
              <div className="md:w-1/2 relative min-h-[250px] md:min-h-full">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  className="absolute inset-0 w-full h-full object-cover filter brightness-[0.88] contrast-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t md:bg-linear-to-r from-black/80 md:from-black/40 via-transparent to-transparent" />
                
                {/* Floating Tag */}
                <div className="absolute bottom-6 left-6 flex flex-col space-y-2">
                  <div className="flex gap-2">
                    {selectedDish.isSpicy && (
                      <span className="bg-red-500 text-white text-[10px] font-display font-semibold uppercase px-2 py-0.5 rounded-full flex items-center space-x-0.5">
                        <Flame className="w-3 h-3 fill-current" />
                        <span>Highly Spicy</span>
                      </span>
                    )}
                    {selectedDish.isVeg && (
                      <span className="bg-emerald-600 text-white text-[10px] font-display font-semibold uppercase px-2 py-0.5 rounded-full flex items-center space-x-1">
                        <CircleDot className="w-3 h-3" />
                        <span>Vegetarian</span>
                      </span>
                    )}
                  </div>
                  <span className="text-white font-serif text-3xl font-semibold">
                    ₹{selectedDish.price}
                  </span>
                </div>
              </div>

              {/* Text Specs Column */}
              <div className="md:w-1/2 p-8 overflow-y-auto max-h-[60vh] md:max-h-[90vh] flex flex-col justify-between space-y-6">
                {/* Close Button */}
                <button
                  onClick={() => setSelectedDish(null)}
                  className={`absolute right-4 top-4 p-2 rounded-full border transition-all duration-300 hover:scale-105 cursor-pointer ${
                    darkMode 
                      ? 'border-luxury-gold/25 text-luxury-gold hover:bg-luxury-teal-light' 
                      : 'border-luxury-teal/15 text-luxury-teal hover:bg-luxury-cream-dark/40'
                  }`}
                >
                  <X className="w-4.5 h-4.5" />
                </button>

                {/* Content */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-display uppercase tracking-[0.2em] text-luxury-gold font-bold">
                      {selectedDish.category.replace('-', ' ')}
                    </span>
                    <span className="opacity-40">•</span>
                    <div className="flex items-center space-x-1 text-amber-500 text-xs">
                      <Star className="w-3 h-3 fill-current stroke-none" />
                      <span className="font-semibold">{selectedDish.rating} Score</span>
                    </div>
                  </div>

                  <h3 className="font-serif text-3xl font-normal tracking-wide">
                    {selectedDish.name}
                  </h3>

                  <div className={`w-12 h-px ${darkMode ? 'bg-luxury-gold/40' : 'bg-luxury-teal/40'}`} />

                  <p className={`font-serif text-sm font-light leading-relaxed ${
                    darkMode ? 'text-luxury-cream/85' : 'text-luxury-teal/85'
                  }`}>
                    {selectedDish.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-3 pt-2">
                    <h5 className="font-display text-[10px] font-bold uppercase tracking-wider text-luxury-gold">
                      Premium Quality Specs
                    </h5>
                    <ul className="grid grid-cols-1 gap-2 text-xs font-serif font-light opacity-90">
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Surgically clean, hot-oven sanitized serving plates</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>100% authentic heirloom spices sourced from direct Kerala farms</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Freshly crushed vegetable extracts, no synthetic preserves</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Meticulously prepared in small-batch family kitchens</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Footer CTAs inside Modal */}
                <div className="pt-6 border-t border-luxury-gold/15 flex flex-col gap-3">
                  <button
                    onClick={() => {
                      setSelectedDish(null);
                      onInquireClick();
                    }}
                    className={`w-full py-3.5 font-display text-[11px] uppercase tracking-widest font-semibold text-center transition-all duration-300 rounded-sm cursor-pointer border ${
                      darkMode 
                        ? 'bg-luxury-gold text-luxury-teal border-luxury-gold hover:bg-transparent hover:text-luxury-gold' 
                        : 'bg-luxury-teal text-luxury-cream border-luxury-teal hover:bg-transparent hover:text-luxury-teal'
                    }`}
                  >
                    Inquire / Order Now
                  </button>
                  <p className="text-[10px] text-center opacity-50 font-display uppercase tracking-widest">
                    Available for dine-in, takeaway & party orders
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
