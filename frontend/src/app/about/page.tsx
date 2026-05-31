'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Compass, Sparkles, Flower, Gift, ShieldAlert } from 'lucide-react';
import ThemeBackground from '../../components/ThemeBackground';
import { FLOWERS } from '../../lib/seedData';

export default function AboutStoryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-rose-50/10">

      {/* Hero Intro */}
      <ThemeBackground themeId="blush" className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-center">
          
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/70 border border-pink-100 rounded-full text-xs font-semibold text-rose-600 animate-pulse">
              <Flower className="w-3.5 h-3.5" />
              <span>Our Story & Philosophy</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-slate-800 tracking-tight leading-tight">
              An Everlasting Gesture <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 italic font-normal">
                Inspired by Silent Meanings
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Welcome to DigiBouquet, a luxury digital gifting space built to capture the emotional essence of physical flowers in a modern, everlasting digital keepsake.
            </p>
          </div>

          <div className="border-t border-rose-100/50 pt-8" />

          {/* Philosophy Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            
            {/* Floriography Column */}
            <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-white/60 shadow-sm space-y-4 bg-white/40">
              <div className="p-3 bg-pink-100/60 text-rose-500 rounded-2xl w-fit">
                <Sparkles className="w-5 h-5 animate-pulse-gentle" />
              </div>
              <h3 className="text-lg font-bold font-serif text-slate-800">Floriography: The Language of Flowers</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                During the Victorian era, society employed coded floral arrangements to speak silent sentiments. A red rose represented passion, while french lavender expressed calming peace. We integrate this classic floriography dictionary, helping you design bouquets filled with intentional symbolism.
              </p>
            </div>

            {/* Zero carbon Column */}
            <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-white/60 shadow-sm space-y-4 bg-white/40">
              <div className="p-3 bg-emerald-100/60 text-emerald-600 rounded-2xl w-fit">
                <Gift className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-serif text-slate-800">Ecological Care & Sustainability</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Physical flowers travel thousands of miles under heavy refrigeration, releasing heavy carbon outputs only to fade within days. DigiBouquet provides a modern eco-friendly alternative. Your digital flower arrangements remain beautiful forever, serving as a permanent keepsake for the recipient.
              </p>
            </div>

          </div>

          <div className="border-t border-rose-100/50 pt-8" />

          {/* Flower symbolism catalog showcase */}
          <div className="space-y-6 text-left">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-serif font-bold text-slate-800">The Flower Meaning Catalog</h2>
              <p className="text-xs text-slate-500 max-w-lg mx-auto">
                Every single flower species in our builder catalog corresponds to its historical, romantic meanings.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {FLOWERS.map(flower => (
                <div 
                  key={flower.id} 
                  className="p-4 rounded-2xl border border-rose-100/20 bg-white/60 hover:bg-white/80 hover:shadow-md transition-all flex items-start gap-3"
                >
                  <span className="text-3xl select-none pt-1">{flower.emoji}</span>
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-800">{flower.name}</div>
                    <div className="text-[10px] font-serif text-rose-500 font-bold italic">{flower.meaning}</div>
                    <p className="text-[10px] text-slate-500 leading-relaxed mt-1 font-sans">
                      {flower.symbolism}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-rose-100/50 pt-8" />

          {/* Contact & Copyright Info */}
          <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-white/60 shadow-sm max-w-xl mx-auto space-y-4 text-center bg-white/40">
            <h3 className="text-lg font-bold font-serif text-slate-800">Founder & Inquiries</h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              DigiBouquet was completely engineered and handcrafted by <strong>Vinuth Kumar</strong>. For feedback, partnerships, or support, please reach out directly:
            </p>
            <div className="text-xs sm:text-sm text-rose-600 font-semibold space-y-1">
              <div>Email: <a href="mailto:vinuthkumar625@gmail.com" className="hover:underline">vinuthkumar625@gmail.com</a></div>
              <div>Mobile: <a href="tel:+916360229741" className="hover:underline">+91 6360229741</a></div>
            </div>
            <p className="text-[10px] text-slate-400">
              © 2026 DigiBouquet. Engineered & Handcrafted by Vinuth Kumar. All Rights Reserved.
            </p>
          </div>

          <div className="border-t border-rose-100/50 pt-8" />

          {/* Core CTAs */}
          <div className="space-y-6">
            <h3 className="text-xl font-serif font-semibold text-slate-800">
              Ready to Send a Symbolic Gift?
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
              Design a dense arrangement, write a tailored card, seal it with virtual wax, and watch it float with interactive petals today.
            </p>
            <div className="pt-2">
              <Link
                href="/builder"
                className="py-4 px-10 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl text-xs font-bold shadow-md hover:shadow-rose-100 hover:shadow-lg transition-all flex items-center justify-center gap-1.5 mx-auto w-fit"
              >
                <Heart className="w-4 h-4 fill-white" />
                Handcraft a Bouquet
              </Link>
            </div>
          </div>

        </div>
      </ThemeBackground>

    </div>
  );
}
