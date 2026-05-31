import React from 'react';
import Link from 'next/link';
import { Flower, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-50 border-t border-rose-100/50 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core footer layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-12 pb-10 border-b border-rose-100/30">
          
          {/* Brand section */}
          <div className="space-y-4 md:col-span-1.5">
            <Link href="/" className="flex items-center gap-2">
              <div className="p-1 bg-rose-500 rounded-lg text-white">
                <Flower className="w-4 h-4" />
              </div>
              <span className="font-serif text-lg font-semibold tracking-tight text-slate-800">
                Digi<span className="italic font-normal text-rose-500">Bouquet</span>
              </span>
            </Link>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Artfully handcrafted virtual flower bouquet designs. Create emotional, luxury digital greeting cards with customized floral symbolic languages and send instant interactive sharing links across the world.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/builder" className="text-slate-500 hover:text-rose-500 transition-colors">
                  Bouquet Builder
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-slate-500 hover:text-rose-500 transition-colors">
                  Public Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-500 hover:text-rose-500 transition-colors">
                  About Story
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Flower Meanings */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Symbolic Meanings</h4>
            <ul className="space-y-2 text-xs text-slate-500">
              <li>🌹 Red Rose &mdash; <span className="italic font-serif text-rose-600">Deep Passionate Love</span></li>
              <li>⚜️ White Lily &mdash; <span className="italic font-serif text-slate-600">Purity & Devotion</span></li>
              <li>🌻 Sunflower &mdash; <span className="italic font-serif text-amber-600">Adoration & Loyalty</span></li>
              <li>🪻 Lavender &mdash; <span className="italic font-serif text-indigo-500">Peace & Calmness</span></li>
            </ul>
          </div>

          {/* Guidelines / Tech stack */}
          <div className="space-y-3 col-span-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Contact & Support</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Founder: Vinuth Kumar <br />
              Email: <a href="mailto:vinuthkumar625@gmail.com" className="hover:text-rose-500 transition-colors">vinuthkumar625@gmail.com</a> <br />
              Phone: <a href="tel:+916360229741" className="hover:text-rose-500 transition-colors">+91 6360229741</a>
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-400">
          <p>© {new Date().getFullYear()} DigiBouquet. Engineered & Handcrafted by Vinuth Kumar. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-rose-500 fill-rose-500 animate-pulse" /> for premium virtual experiences.
          </p>
        </div>

      </div>
    </footer>
  );
}
