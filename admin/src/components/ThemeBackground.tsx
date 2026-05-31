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
      } ${className} ${isFullHeight ? 'min-h-screen' : ''}`}
    >
      {/* Decorative ambient glowing circles */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-pink-200/20 blur-3xl pointer-events-none animate-pulse-gentle" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-violet-200/20 blur-3xl pointer-events-none animate-pulse-gentle" style={{ animationDelay: '2s' }} />

      {/* Floating Petal particle network */}
      <FloatingPetals
        petalColors={currentTheme.petalColors}
        particleCount={currentTheme.particleCount}
        themeId={currentTheme.id}
      />

      {/* Actual foreground layout content */}
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
}
