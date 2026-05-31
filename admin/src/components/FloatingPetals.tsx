'use client';

import React, { useEffect, useState } from 'react';

interface FloatingPetalsProps {
  petalColors?: string[];
  particleCount?: number;
  themeId?: string;
}

interface Petal {
  id: number;
  left: number; // percentage
  size: number; // pixels
  delay: number; // seconds
  duration: number; // seconds
  color: string;
  borderRadius: string;
  blur: string;
  opacity: number;
}

export default function FloatingPetals({
  petalColors = ['#FFC0CB', '#FFB6C1', '#FFD1DC', '#FFF0F5'],
  particleCount = 20,
  themeId = 'blush'
}: FloatingPetalsProps) {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    // Generate petals only on client-side to prevent SSR layout mismatch
    const generated: Petal[] = [];
    const count = particleCount;

    for (let i = 0; i < count; i++) {
      const size = Math.floor(Math.random() * 14) + 8; // 8px to 22px
      const delay = Math.random() * 12; // 0s to 12s delay
      const duration = Math.floor(Math.random() * 10) + 12; // 12s to 22s float time
      const left = Math.random() * 100; // 0% to 100% horizontal position
      const color = petalColors[Math.floor(Math.random() * petalColors.length)];
      const opacity = Math.random() * 0.4 + 0.3; // 0.3 to 0.7 opacity

      // Determine border radius shape based on theme/category
      let borderRadius = '50% 0 50% 0'; // standard leaf/petal
      let blur = 'none';

      if (themeId === 'golden') {
        // glowing pollen dust circles
        borderRadius = '50%';
        blur = '1px';
      } else if (themeId === 'lavender') {
        // thin lavenders
        borderRadius = '70% 30% 70% 30%';
      } else if (themeId === 'midnight') {
        // sparkling neon stars or petals
        borderRadius = Math.random() > 0.5 ? '50%' : '50% 0 50% 0';
        blur = Math.random() > 0.5 ? '2px' : 'none';
      }

      generated.push({
        id: i,
        left,
        size,
        delay,
        duration,
        color,
        borderRadius,
        blur,
        opacity
      });
    }

    setPetals(generated);
  }, [petalColors, particleCount, themeId]);

  if (petals.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="petal-particle absolute"
          style={{
            left: `${petal.left}%`,
            width: `${petal.size}px`,
            height: `${petal.size * 1.3}px`,
            backgroundColor: petal.color,
            borderRadius: petal.borderRadius,
            opacity: petal.opacity,
            filter: petal.blur !== 'none' ? `blur(${petal.blur})` : undefined,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
            top: '-5%',
            boxShadow: themeId === 'golden' ? `0 0 8px ${petal.color}` : 'none'
          }}
        />
      ))}
    </div>
  );
}
