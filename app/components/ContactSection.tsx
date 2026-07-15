"use client";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send, AlertCircle, CheckCircle, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactSectionProps {
  darkMode: boolean;
}

export default function ContactSection({ darkMode }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('group');
  const [message, setMessage] = useState('');

  // Validation state
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [submitted, setSubmitted] = useState(false);

  // Real-time contact validator
  useEffect(() => {
    const newErrors: { [key: string]: string } = {};

    if (touched.name && !name.trim()) {
      newErrors.name = 'Please provide your full name';
    }

    if (touched.email) {
      if (!email.trim()) {
        newErrors.email = 'An email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    if (touched.message) {
      if (!message.trim()) {
        newErrors.message = 'Please write a message';
      } else if (message.length < 10) {
        newErrors.message = 'Message must be at least 10 characters';
      }
    }

    setErrors(newErrors);
  }, [name, email, message, touched]);

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });

    const finalErrors: { [key: string]: string } = {};
    if (!name.trim()) finalErrors.name = 'Please provide your full name';
    if (!email.trim()) finalErrors.email = 'An email is required';
    if (!message.trim()) finalErrors.message = 'Please write a message';

    if (Object.keys(finalErrors).length > 0 || Object.keys(errors).length > 0) {
      setErrors({ ...errors, ...finalErrors });
      return;
    }

    // Success Animation Trigger
    setSubmitted(true);
    setTimeout(() => {
      // Clear forms
      setName('');
      setEmail('');
      setMessage('');
      setTouched({});
      setSubmitted(false);
    }, 6000);
  };

  return (
    <section 
      id="contact" 
      className={`relative min-h-screen lg:h-dvh w-full flex flex-col justify-center py-16 lg:py-0 transition-colors duration-700 overflow-hidden ${
        darkMode ? 'bg-luxury-teal' : 'bg-luxury-cream'
      }`}
    >
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center space-y-2 max-w-2xl mx-auto mb-8 lg:mb-10">
          <span className="font-display text-[9px] uppercase tracking-[0.35em] text-luxury-gold font-semibold block">
            GET IN TOUCH & LOCATE US
          </span>
          <h2 className={`font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-tight tracking-tight ${
            darkMode ? 'text-luxury-cream' : 'text-luxury-teal'
          }`}>
            Find Us Anytime Here <br />
            <span className="italic font-light text-luxury-gold">in this dope place</span>
          </h2>
          <div className={`w-16 h-[1.5px] mx-auto my-2 ${darkMode ? 'bg-luxury-gold/50' : 'bg-luxury-gold'}`} />
          <p className="text-xs font-serif font-light leading-relaxed opacity-75 max-w-lg mx-auto">
            Located right on the main Kozhikode state highway. Drop us a note for large scale 
            corporate feasts, wedding tour bounds of 150+ people, or menu customizations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Form Column */}
          <div className={`lg:col-span-7 p-6 md:p-8 border rounded-sm shadow-xl text-left flex flex-col justify-center ${
            darkMode 
              ? 'bg-luxury-teal-light/40 border-luxury-gold/15' 
              : 'bg-white border-luxury-gold/25'
          }`}>
            
            <AnimatePresence mode="wait">
              {submitted ? (
                /* Success screen */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="inline-flex p-3 rounded-full bg-emerald-500/10 text-emerald-400">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  <h3 className="font-serif text-2xl font-normal text-luxury-gold">Message Sent Successfully</h3>
                  <p className="text-sm font-serif max-w-md mx-auto opacity-80">
                    Your luxury dining query has been forwarded directly to our Koduvally hosting coordinators. We will reply to your secure email inbox shortly.
                  </p>
                  <div className="text-[10px] font-display uppercase tracking-widest text-luxury-gold-bright animate-pulse pt-4">
                    Resynchronizing form lines...
                  </div>
                </motion.div>
              ) : (
                /* Interactive Form */
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="flex flex-col space-y-1">
                      <label className="font-display text-[9px] font-bold uppercase tracking-wider">Your Full Name</label>
                      <input
                        type="text"
                        placeholder="Katrothu Minorbabu"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onBlur={() => handleBlur('name')}
                        className={`w-full p-2.5 rounded-sm font-serif text-xs outline-none border transition-all ${
                          errors.name && touched.name
                            ? 'border-red-500 bg-red-500/5'
                            : darkMode 
                              ? 'bg-luxury-teal text-luxury-cream border-luxury-gold/25 focus:border-luxury-gold' 
                              : 'bg-luxury-cream text-luxury-teal border-luxury-teal/20 focus:border-luxury-teal'
                        }`}
                      />
                      {errors.name && touched.name && (
                        <span className="text-[9px] text-red-500 flex items-center space-x-1 font-display">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.name}</span>
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col space-y-1">
                      <label className="font-display text-[9px] font-bold uppercase tracking-wider">Secure Email</label>
                      <input
                        type="email"
                        placeholder="host@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => handleBlur('email')}
                        className={`w-full p-2.5 rounded-sm font-serif text-xs outline-none border transition-all ${
                          errors.email && touched.email
                            ? 'border-red-500 bg-red-500/5'
                            : darkMode 
                              ? 'bg-luxury-teal text-luxury-cream border-luxury-gold/25 focus:border-luxury-gold' 
                              : 'bg-luxury-cream text-luxury-teal border-luxury-teal/20 focus:border-luxury-teal'
                        }`}
                      />
                      {errors.email && touched.email && (
                        <span className="text-[9px] text-red-500 flex items-center space-x-1 font-display">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.email}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subject Dropdown */}
                  <div className="flex flex-col space-y-1">
                    <label className="font-display text-[9px] font-bold uppercase tracking-wider">Inquiry Category</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className={`w-full p-2.5 rounded-sm font-display text-[10px] outline-none border transition-all appearance-none ${
                        darkMode 
                          ? 'bg-luxury-teal text-luxury-cream border-luxury-gold/25 focus:border-luxury-gold' 
                          : 'bg-luxury-cream text-luxury-teal border-luxury-teal/20 focus:border-luxury-teal'
                      }`}
                    >
                      <option value="group">Large Tour Catering Inquiry (150+ people)</option>
                      <option value="modify">Modification / Cancellation of Table booking</option>
                      <option value="feedback">Corporate / Event Partnership Proposals</option>
                      <option value="complaints">Private Dining Suites Inquiry</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col space-y-1">
                    <label className="font-display text-[9px] font-bold uppercase tracking-wider">Your Message</label>
                    <textarea
                      rows={4}
                      placeholder="Specify your wedding catering requirements, menu adjustments, or special arrival alerts..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onBlur={() => handleBlur('message')}
                      className={`w-full p-2.5 rounded-sm font-serif text-xs outline-none border transition-all resize-none ${
                        errors.message && touched.message
                          ? 'border-red-500 bg-red-500/5'
                          : darkMode 
                            ? 'bg-luxury-teal text-luxury-cream border-luxury-gold/25 focus:border-luxury-gold' 
                            : 'bg-luxury-cream text-luxury-teal border-luxury-teal/20 focus:border-luxury-teal'
                      }`}
                    />
                    {errors.message && touched.message && (
                      <span className="text-[9px] text-red-500 flex items-center space-x-1 font-display">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.message}</span>
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-luxury-gold text-luxury-teal font-display text-[10px] uppercase tracking-[0.25em] font-bold hover:bg-luxury-gold-bright transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Send Message Securely</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </AnimatePresence>

          </div>

          {/* Info & Map Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 text-left">
            
            {/* Visual Info Blocks (2x2 Grid) */}
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: <MapPin className="w-4 h-4 text-luxury-gold" />,
                  title: 'Location',
                  line1: 'Palakkutty, Koduvally',
                  line2: 'Kerala 673572, India'
                },
                {
                  icon: <Phone className="w-4 h-4 text-luxury-gold" />,
                  title: 'Hotline',
                  line1: '081139 03000',
                  line2: 'Instant takeout calls'
                },
                {
                  icon: <Mail className="w-4 h-4 text-luxury-gold" />,
                  title: 'Email',
                  line1: 'host@foodkeyskdy.com',
                  line2: 'Secure response lines'
                },
                {
                  icon: <Clock className="w-4 h-4 text-luxury-gold" />,
                  title: 'Hours',
                  line1: '11:00 AM – 11:30 PM',
                  line2: 'Closes promptly'
                }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-2.5">
                  <div className={`p-2 rounded-sm border shrink-0 ${
                    darkMode ? 'bg-luxury-teal-light/50 border-luxury-gold/20' : 'bg-white border-luxury-gold/30'
                  }`}>
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <h4 className={`font-display text-[8.5px] font-bold uppercase tracking-wider ${
                      darkMode ? 'text-luxury-cream' : 'text-luxury-teal'
                    }`}>
                      {item.title}
                    </h4>
                    <p className="font-serif text-xs opacity-85 mt-0.5 truncate">{item.line1}</p>
                    <p className="text-[10px] opacity-60 font-light truncate">{item.line2}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Embedded Live Google Map with real iframe from client */}
            <div className={`p-4 border rounded-sm space-y-4 ${
              darkMode 
                ? 'bg-luxury-teal-light/30 border-luxury-gold/15' 
                : 'bg-white border-luxury-gold/20'
            }`}>
              <div className="relative w-full h-[140px] sm:h-[160px] lg:h-[180px] rounded-sm overflow-hidden border border-luxury-gold/20">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3911.5490317224962!2d75.90962619999999!3d11.367613600000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba669947aa6151d%3A0x36eaa1073f69dac4!2sFOODKEYS%20-%20The%20Restaurant!5e0!3m2!1sen!2sin!4v1784016504401!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true}
                  loading="lazy" 
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              <div className="flex gap-2">
                {/* Action: Real Link to Google Maps directions */}
                <a
                  href="https://maps.google.com/?q=FOODKEYS+-+The+Restaurant"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grow py-2 border border-luxury-gold text-luxury-gold font-display text-[9px] uppercase tracking-widest font-semibold flex items-center justify-center space-x-1 hover:bg-luxury-gold hover:text-luxury-teal transition-all"
                >
                  <Navigation className="w-3 h-3" />
                  <span>Get Directions</span>
                </a>
                
                {/* Action: Trigger phone click */}
                <a
                  href="tel:08113903000"
                  className="grow py-2 bg-luxury-gold text-luxury-teal font-display text-[9px] uppercase tracking-widest font-bold flex items-center justify-center space-x-1 hover:bg-luxury-gold-bright transition-all"
                >
                  <Phone className="w-3 h-3" />
                  <span>Call Direct Line</span>
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
