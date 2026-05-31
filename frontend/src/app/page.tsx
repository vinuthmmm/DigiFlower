'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Heart, Compass, CheckCircle2, Star, HelpCircle } from 'lucide-react';
import ThemeBackground from '../components/ThemeBackground';
import { FLOWERS } from '../lib/seedData';

export default function LandingPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Take first 4 flowers to showcase in mini-gallery on landing page
  const featuredFlowers = FLOWERS.slice(0, 4);

  const steps = [
    {
      num: '01',
      title: 'Select Your Blooms',
      desc: 'Pick from premium roses, sweet daisies, or French lavender. Read their historical language meanings to design a deeply symbolic arrangement.'
    },
    {
      num: '02',
      title: 'Stylize & Write',
      desc: 'Select watercolor, vintage, or classic gold templates. Let our AI Assistant draft an emotional greeting, then seal it in a luxury virtual card.'
    },
    {
      num: '03',
      title: 'Share the Reveal',
      desc: 'Generate a unique secure link. Your recipient receives a premium envelope that cracks open with floating petals and blooming animations!'
    }
  ];

  const features = [
    { title: 'AI Copywriter', desc: 'Generate romantic anniversary messages or caring recover wishes in seconds.' },
    { title: 'Interactive Opening', desc: 'Wax-sealed custom envelope that slides the card out gracefully on tap.' },
    { title: 'Language of Flowers', desc: 'Every bloom is cataloged with its traditional historical symbolism.' },
    { title: 'Image & PDF Exports', desc: 'Download creations as beautiful high-resolution prints for keepsake.' },
    { title: 'Zero Pollution', desc: 'An everlasting gesture of love, devotion, and healing with zero carbon footprint.' },
    { title: 'Fully Responsive', desc: 'Meticulously crafted for mobile devices for high-fidelity views on-the-go.' }
  ];

  const testimonials = [
    {
      quote: "My partner was away on our anniversary. Sending this digital bouquet with the Midnight theme felt incredibly intimate. She cried when she tapped the wax seal!",
      author: "Evelyn R.",
      role: "Sent a 'Midnight Garden' Rose Mix"
    },
    {
      quote: "When I was in the hospital, my best friend sent me a daisy and lavender mix. Opening the envelope with floating purple lavender buds felt like a breath of fresh air.",
      author: "Julian K.",
      role: "Received a 'Lavender Dream' Healing Bouquet"
    },
    {
      quote: "Better than physical flowers! They do not wither, and the combination of the flower dictionary and the personalized card made it a truly bespoke keepsake.",
      author: "Marcus T.",
      role: "Sent a 'Golden Hour' Birthday Sunflower Bouquet"
    }
  ];

  const faqs = [
    {
      q: "How does the recipient receive and open the bouquet?",
      a: "You generate a unique URL link (e.g. /bouquet/{id}) and send it to them via message, email, or social media. When they open it, they are greeted by a luxury wax-sealed envelope. Tapping the seal triggers an elegant animation: the seal cracks, the envelope slides open, a shower of petals floats across the screen, and your custom bouquet blooms into view beside your greeting card!"
    },
    {
      q: "Is it completely free to build and share?",
      a: "Yes! Creating, customizing, and sharing digital bouquets is completely free. Guests can build bouquets instantly without any registration. Registered users get the added benefit of saving their creations in their history and showcasing them in the public gallery."
    },
    {
      q: "Can the recipient download or print the card?",
      a: "Absolutely! The reveal page includes built-in download controls. They can download the card as a high-resolution PNG image or a premium PDF document to keep forever or print out as a physical card."
    },
    {
      q: "What is the 'Language of Flowers'?",
      a: "Known historically as floriography, it is a Victorian-era dictionary where different flowers express coded, deeply emotional messages. Red Roses symbolize passionate romance, white lilies represent devotion, and sweet daisies symbolize cheerful innocence. DigiBouquet integrates this directly, displaying the meaning as you build."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-rose-50/10">
      
      {/* Hero Section with Soft Blush theme background */}
      <ThemeBackground themeId="blush" className="py-20 sm:py-32 relative overflow-hidden">
        
        {/* Floating Ambient Luxury Orbs */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-rose-200/40 rounded-full blur-3xl animate-float-orb pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl animate-float-orb pointer-events-none" style={{ animationDelay: '2s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
            
            {/* Left Hero Callouts */}
            <div className="lg:col-span-7 space-y-8 sm:space-y-10 text-center lg:text-left">
              
              {/* Premium Floating Sparkle Tag */}
              <div className="inline-flex items-center gap-2 px-4 py-2 glass-panel rounded-full text-xs font-bold text-rose-600 animate-pulse-gentle shadow-sm">
                <Sparkles className="w-4 h-4" />
                <span className="tracking-widest uppercase text-[10px]">The Modern Luxury Gift Platform</span>
              </div>

              {/* Title Header */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-semibold tracking-tight text-slate-900 leading-[1.05]">
                Design a Beautiful <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 italic font-normal">
                  Digital Flower Bouquet
                </span>
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans font-light">
                Instead of physical flowers that fade in days, handcraft an everlasting, premium digital bouquet. Combine selected blooms with traditional meanings, customize luxury gold or watercolor greetings, and watch them bloom in an interactive petal shower.
              </p>

              {/* Hero CTA Controls */}
              <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start pt-2">
                <Link
                  href="/builder"
                  className="py-4 px-10 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white rounded-2xl text-sm font-bold shadow-2xl hover:shadow-rose-300 transition-all flex items-center justify-center gap-2 group animate-glow-pulse hover-lift"
                >
                  Create Custom Bouquet
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
                
                <Link
                  href="/gallery"
                  className="py-4 px-10 glass-panel hover:bg-white text-slate-700 hover:text-rose-600 rounded-2xl text-sm font-bold transition-all shadow-lg flex items-center justify-center gap-2 hover-lift"
                >
                  <Compass className="w-4 h-4" />
                  Browse Gallery Examples
                </Link>
              </div>

              {/* Interactive micro metric tags */}
              <div className="flex items-center justify-center lg:justify-start gap-8 pt-6 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Free Guest Creation</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Share Instantly</span>
                </div>
              </div>

            </div>

            {/* Right Hero Graphic Mockup */}
            <div className="lg:col-span-5 flex justify-center perspective-1000">
              <div className="relative w-full max-w-[340px] sm:max-w-[420px] p-6 rounded-[2.5rem] glass-panel shadow-2xl relative overflow-hidden group hover-lift border border-white/80">
                
                {/* Visual flower mockup elements */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-pink-200 to-rose-200 rounded-full blur-2xl opacity-60 animate-pulse-gentle" />
                
                {/* Decorative border vector */}
                <div className="border border-solid border-rose-100/60 rounded-[1.5rem] p-4 sm:p-6 bg-white/50 space-y-5 shadow-inner">
                  <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-white to-pink-50/50 flex items-center justify-center border border-white shadow-sm relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]" />
                    <span className="text-8xl sm:text-9xl animate-sway relative z-10 filter drop-shadow-xl">💐</span>
                    <div className="absolute inset-0 bg-gradient-to-t from-pink-100/90 via-transparent to-transparent flex items-end justify-center p-4 z-20">
                      <span className="font-serif text-xs italic text-rose-800 font-bold bg-white/95 px-4 py-1.5 rounded-full shadow-md border border-rose-100/50">
                        Seraphina&apos;s Anniversary Mix
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 text-center font-serif pt-2">
                    <h3 className="text-sm font-bold text-rose-600 uppercase tracking-widest">Happy Anniversary</h3>
                    <p className="text-[12px] text-slate-600 leading-relaxed font-sans font-light italic px-2">
                      &quot;Every single day with you feels like walking through a garden in full bloom...&quot;
                    </p>
                  </div>
                </div>

                {/* Micro hover indicator */}
                <div className="absolute inset-0 bg-gradient-to-t from-rose-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[2.5rem]" />
              </div>
            </div>

          </div>
        </div>
      </ThemeBackground>

      {/* 2. HOW IT WORKS SECTION */}
      <section className="py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-6 mb-20">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-slate-900">
              How to Handcraft a Gifting Experience
            </h2>
            <p className="text-sm sm:text-base text-slate-500 font-light">
              Build a custom emotional gift in three beautiful steps. No floral skills required.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            {steps.map((step, idx) => (
              <div key={idx} className="relative p-10 rounded-3xl border border-slate-100 bg-slate-50/50 hover-lift hover:bg-white hover:border-rose-100 transition-all space-y-6 group shadow-sm">
                <span className="font-serif text-5xl sm:text-6xl font-black text-rose-50 group-hover:text-rose-100 transition-colors">
                  {step.num}
                </span>
                <h3 className="text-xl font-bold text-slate-900 font-serif">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-light">{step.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. FLOWER DICTIONARY DIALOGUE (Interactive Preview Grid) */}
      <section className="py-28 bg-gradient-to-b from-white via-rose-50/30 to-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-100/40 rounded-full blur-[100px] animate-float-orb pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16 sm:mb-20">
            <div className="space-y-4 text-center md:text-left max-w-2xl">
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-slate-900">
                Explore the Language of Flowers
              </h2>
              <p className="text-sm sm:text-base text-slate-500 font-light">
                Every single flower expresses a silent, beautiful emotion. Discover their deep historical symbolism.
              </p>
            </div>
            <Link
              href="/builder"
              className="text-sm font-bold text-rose-600 hover:text-rose-700 flex items-center gap-2 transition-colors group pb-2"
            >
              Start Building with Meanings
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          {/* Flowers showcase */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredFlowers.map((f) => (
              <div 
                key={f.id}
                className="p-8 rounded-3xl glass-panel border border-white hover:border-rose-200/50 hover:shadow-2xl hover-lift transition-all duration-500 space-y-6 group text-center bg-white/60"
              >
                <div 
                  className="w-20 h-20 rounded-full mx-auto flex items-center justify-center text-4xl transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110 shadow-sm"
                  style={{ backgroundColor: `${f.colorHex}15` }}
                >
                  {f.emoji}
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-slate-900 font-serif">{f.name}</h4>
                  <div className="text-xs font-serif text-rose-500 font-bold italic tracking-wide">{f.meaning}</div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-sans font-light px-2">
                  {f.symbolism}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. FEATURES GRID */}
      <section className="py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-6 mb-20">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-slate-900">
              Crafted with Meticulous Luxury
            </h2>
            <p className="text-sm sm:text-base text-slate-500 font-light">
              A premium, emotional gifting platform loaded with sophisticated utilities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((feat, idx) => (
              <div key={idx} className="flex gap-5 items-start p-8 rounded-3xl hover:bg-slate-50 hover-lift transition-all border border-transparent hover:border-slate-100 shadow-sm hover:shadow-md">
                <div className="p-3 bg-rose-50 text-rose-500 rounded-2xl shadow-sm">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-base font-bold text-slate-900">{feat.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-light">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION */}
      <section className="py-32 bg-rose-50/20 border-t border-rose-100/30 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-6 mb-20">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-slate-900">
              Emotional Gifting Connections
            </h2>
            <p className="text-sm sm:text-base text-slate-500 font-light">
              Hear from people who have sent and received our digital floral creations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testimonials.map((test, idx) => (
              <div key={idx} className="p-10 rounded-[2rem] glass-panel border border-white hover:border-rose-100 shadow-lg hover:shadow-2xl hover-lift transition-all duration-500 flex flex-col justify-between space-y-8 bg-white/50">
                
                {/* Five Stars */}
                <div className="flex gap-1.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400" />)}
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-serif italic flex-1">
                  &quot;{test.quote}&quot;
                </p>

                <div className="space-y-1">
                  <div className="text-sm font-bold text-slate-900">{test.author}</div>
                  <div className="text-xs text-rose-500 font-bold tracking-wide">{test.role}</div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. FAQ SECTION (Accordion) */}
      <section className="py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-slate-900 flex items-center justify-center gap-3">
              <HelpCircle className="w-10 h-10 text-rose-300" />
              Answers & Guidance
            </h2>
            <p className="text-sm sm:text-base text-slate-500 font-light">
              Everything you need to know about crafting and sharing your digital gift.
            </p>
          </div>

          <div className="space-y-5">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx} 
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen ? 'border-rose-200 bg-rose-50/20 shadow-md' : 'border-slate-100 bg-slate-50 hover:bg-white hover:border-rose-100 hover:shadow-sm'
                  }`}
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left p-6 flex justify-between items-center gap-4 focus:outline-none"
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-800">{faq.q}</span>
                    <span className={`text-2xl font-light transition-transform duration-300 ${isOpen ? 'rotate-45 text-rose-500' : 'text-slate-400'}`}>
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300 font-light">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Elegant Closing CTA Banner */}
      <section className="py-24 sm:py-32 bg-gradient-to-r from-rose-600 to-pink-600 text-white text-center space-y-8 relative overflow-hidden">
        
        {/* Ambient shapes inside CTA banner */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent pointer-events-none scale-150" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight leading-tight">
            Ready to Send an Everlasting Floral Gift?
          </h2>
          <p className="text-sm sm:text-base text-rose-100 max-w-2xl mx-auto leading-relaxed font-light">
            Construct a custom arrangement of roses, lavender, and peonies, pair it with an embossed wax-sealed greeting card, and create a beautiful core memory today.
          </p>
          <div className="pt-4">
            <Link
              href="/builder"
              className="inline-flex items-center gap-3 py-5 px-12 bg-white text-rose-600 hover:bg-rose-50 font-bold rounded-full text-sm shadow-2xl hover:shadow-white/20 hover-lift transition-all"
            >
              <Heart className="w-5 h-5 fill-rose-600 text-rose-600 animate-pulse-gentle" />
              Build a Bouquet Now
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
