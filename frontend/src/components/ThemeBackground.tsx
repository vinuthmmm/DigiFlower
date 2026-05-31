'use client';

import React from 'react';
import { THEMES } from '../lib/seedData';
import FloatingPetals from './FloatingPetals';

interface ThemeBackgroundProps {
  themeId: string;
  children?: React.ReactNode;
  className?: string;
  isFullHeight?: boolean;
}

export default function ThemeBackground({
  themeId,
  children,
  className = '',
  isFullHeight = true
}: ThemeBackgroundProps) {
  const currentTheme = THEMES.find((t) => t.id === themeId) || THEMES[0];

  return (
    <div
      className={`relative w-full transition-all duration-1000 ease-in-out bg-gradient-to-tr ${
        currentTheme.gradientCss
      } ${className} ${isFullHeight ? 'min-h-screen' : ''} overflow-hidden`}
    >
      {/* Dynamic luxury mesh gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-rose-900/5 mix-blend-overlay pointer-events-none" />

      {/* Premium glossy shimmer */}
      <div className="absolute inset-0 shimmer opacity-10 pointer-events-none" />

      {/* Decorative ambient glowing luxury orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-pink-200/30 blur-[80px] pointer-events-none animate-float-orb" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] rounded-full bg-rose-200/20 blur-[100px] pointer-events-none animate-float-orb" style={{ animationDelay: '3s' }} />

      {/* Floating Petal particle network */}
      <div className="absolute inset-0 z-0">
        <FloatingPetals
          petalColors={currentTheme.petalColors}
          particleCount={currentTheme.particleCount}
          themeId={currentTheme.id}
        />
      </div>

      {/* Actual foreground layout content */}
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
}
