'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Flower, Menu, X, Sparkles, FolderLock } from 'lucide-react';

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Build Bouquet', href: '/builder' },
    { name: 'Public Gallery', href: '/gallery' },
    { name: 'About Story', href: '/about' }
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-rose-100/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo Branding */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-1.5 bg-gradient-to-tr from-rose-400 to-pink-500 rounded-xl text-white group-hover:scale-105 transition-transform duration-300">
              <Flower className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse-gentle" />
            </div>
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-slate-800 bg-gradient-to-r from-slate-900 to-rose-950 bg-clip-text">
              Digi<span className="italic font-normal text-rose-500 text-2xl sm:text-3xl">Bouquet</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-all duration-300 relative py-1.5 ${
                  isActive(link.href)
                    ? 'text-rose-600 font-semibold'
                    : 'text-slate-500 hover:text-rose-500'
                }`}
              >
                {link.name}
                {isActive(link.href) && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full" />
                )}
              </Link>
            ))}
            
            <Link
              href="/builder"
              className="py-2.5 px-5 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-xl text-xs font-semibold shadow-md transition-all flex items-center gap-1.5 hover:shadow-rose-200 hover:shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Gift Now
            </Link>
          </nav>

          {/* Mobile menu toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50/50 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-rose-100 bg-white/95 py-4 px-6 space-y-3 shadow-lg animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2.5 text-sm font-medium border-b border-rose-50/50 transition-all ${
                isActive(link.href)
                  ? 'text-rose-600 font-semibold px-2 bg-rose-50/50 rounded-lg'
                  : 'text-slate-600 hover:text-rose-600 px-2'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              href="/builder"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold shadow-md text-center flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              Gift Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
