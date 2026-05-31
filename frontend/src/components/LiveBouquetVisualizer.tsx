'use client';

import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FLOWERS, Flower } from '../lib/seedData';

interface LiveBouquetVisualizerProps {
  selectedFlowers: { flowerId: string; quantity: number }[];
  selectedGreenery: { greeneryId: string; quantity: number }[];
  themeId?: string;
  cardStyleId?: string;
}

export default function LiveBouquetVisualizer({
  selectedFlowers,
  selectedGreenery,
  themeId = 'blush',
  cardStyleId = 'classic'
}: LiveBouquetVisualizerProps) {
  
  // Flatten items into single arrays of instances so they can be positioned deterministically
  const greeneryInstances = useMemo(() => {
    const instances: { flower: Flower; key: string }[] = [];
    selectedGreenery.forEach((item) => {
      const flower = FLOWERS.find((f) => f.id === item.greeneryId);
      if (flower) {
        for (let i = 0; i < item.quantity; i++) {
          instances.push({
            flower,
            key: `greenery-${item.greeneryId}-${i}`
          });
        }
      }
    });
    return instances;
  }, [selectedGreenery]);

  const flowerInstances = useMemo(() => {
    const instances: { flower: Flower; key: string }[] = [];
    selectedFlowers.forEach((item) => {
      const flower = FLOWERS.find((f) => f.id === item.flowerId);
      if (flower) {
        for (let i = 0; i < item.quantity; i++) {
          instances.push({
            flower,
            key: `flower-${item.flowerId}-${i}`
          });
        }
      }
    });
    return instances;
  }, [selectedFlowers]);

  const totalItems = greeneryInstances.length + flowerInstances.length;

  // Render specific SVG watercolor-sketch shapes based on floral category
  const renderFlowerSVG = (type: string, color: string) => {
    const inkStroke = "#2B1A10";
    const inkWidth = "1.1";

    switch (type) {
      case 'rose':
        return (
          <g transform="scale(1.15)">
            {/* Green backing sepals */}
            <g filter="url(#watercolor)" opacity="0.8">
              <path d="M-15,8 C-25,12 -28,-5 -18,-15 C-8,-5 0,0 -15,8 Z" fill="#1C4B2E" />
              <path d="M15,8 C25,12 28,-5 18,-15 C8,-5 0,0 15,8 Z" fill="#1C4B2E" />
              <path d="M0,15 C0,28 -12,22 -10,10 C-8,5 0,0 0,15 Z" fill="#1C4B2E" />
            </g>
            <g stroke={inkStroke} strokeWidth={inkWidth} fill="none" opacity="0.8">
              <path d="M-15,8 C-25,12 -28,-5 -18,-15" />
              <path d="M15,8 C25,12 28,-5 18,-15" />
            </g>

            {/* Rich multi-layered Rose petals */}
            <g filter="url(#watercolor)" opacity="0.95">
              {/* Outer Layer */}
              <circle cx="0" cy="0" r="23" fill={color} />
              {/* Overlapping Petals */}
              <path d="M-22,-8 C-28,-22 -8,-28 0,-24 C8,-28 28,-22 22,-8 C28,8 10,24 0,22 C-10,24 -28,8 -22,-8 Z" fill={color} filter="brightness(0.96)" />
              <path d="M-16,-4 C-20,-16 -6,-22 0,-18 C6,-22 20,-16 16,-4 C20,8 8,18 0,16 C-8,18 -20,8 -16,-4 Z" fill={color} filter="brightness(0.88)" />
              {/* Inner buds */}
              <path d="M-10,-2 C-12,-10 -2,-14 0,-10 C2,-14 12,-10 10,-2 C12,6 5,12 0,10 C-5,12 -12,6 -10,-2 Z" fill={color} filter="brightness(0.8)" />
            </g>

            {/* Ink outlines with hand-drawn character */}
            <g stroke={inkStroke} strokeWidth={inkWidth} fill="none">
              <circle cx="0" cy="0" r="23" strokeDasharray="38, 4, 18, 3" />
              <path d="M-22,-8 C-28,-22 -8,-28 0,-24 C8,-28 28,-22 22,-8 C28,8 10,24 0,22 C-10,24 -28,8 -22,-8 Z" strokeDasharray="30, 2, 25, 4" />
              <path d="M-16,-4 C-20,-16 -6,-22 0,-18 C6,-22 20,-16 16,-4 C20,8 8,18 0,16" />
              <path d="M-10,-2 C-12,-10 -2,-14 0,-10 C2,-14 12,-10 10,-2 C12,6 5,12 0,10" />
              {/* Inner core spiral */}
              <path d="M-5,-1 C-3,-6 3,-6 4,-2 C5,1 1,5 -1,4 C-3,3 -3,0 -1,-1" strokeWidth="1.2" />
            </g>
          </g>
        );
      case 'lily':
        return (
          <g transform="scale(1.1)">
            {/* Star Petals watercolor washes */}
            <g filter="url(#watercolor)" opacity="0.9">
              {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                <path
                  key={`lily-wash-${i}`}
                  d="M0,0 C-12,-10 -15,-32 0,-45 C15,-32 12,-10 0,0"
                  fill={color}
                  transform={`rotate(${angle})`}
                />
              ))}
            </g>

            {/* Sketchy ink outline layers with soft center guidelines */}
            <g stroke={inkStroke} strokeWidth={inkWidth} fill="none" opacity="0.95">
              {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                <g key={`lily-ink-${i}`} transform={`rotate(${angle})`}>
                  <path d="M0,0 C-12,-10 -15,-32 0,-45 C15,-32 12,-10 0,0" />
                  {/* Soft vein guideline inside petal */}
                  <path d="M0,-2 Q-2,-18 0,-35" strokeWidth="0.6" strokeDasharray="3,3" opacity="0.4" />
                </g>
              ))}
            </g>

            {/* Realistic Lily stamen filaments and colored anther pollen pads */}
            {[30, 90, 150, 210, 270, 330].map((angle, i) => (
              <g key={`lily-stamen-${i}`} transform={`rotate(${angle})`}>
                <path
                  d="M0,0 Q-1.5,-10 0,-21"
                  fill="none"
                  stroke="#A2D9CE"
                  strokeWidth="0.9"
                />
                {/* Curved pollen anther */}
                <path
                  d="M-3.5,-21 C-3.5,-23 3.5,-23 3.5,-21 Q0,-22.5 -3.5,-21"
                  fill="#7B241C"
                  stroke={inkStroke}
                  strokeWidth="0.5"
                />
              </g>
            ))}
            {/* Glowing yellow stigma core */}
            <circle cx="0" cy="0" r="5" fill="#F4D03F" stroke={inkStroke} strokeWidth="0.8" />
          </g>
        );
      case 'tulip':
        return (
          <g transform="scale(1.2)">
            {/* Deep green supporting leaflets */}
            <g filter="url(#watercolor)" opacity="0.8">
              <path d="M-10,12 Q-26,-8 -4,-26 Q3,-10 -10,12" fill="#1C4B2E" />
              <path d="M10,12 Q26,-8 4,-26 Q-3,-10 10,12" fill="#1C4B2E" />
            </g>
            <g stroke={inkStroke} strokeWidth={inkWidth} fill="none" opacity="0.7">
              <path d="M-10,12 Q-26,-8 -4,-26" />
              <path d="M10,12 Q26,-8 4,-26" />
            </g>

            {/* Overlapping tulip petals wash */}
            <g filter="url(#watercolor)" opacity="0.9">
              {/* Back petals */}
              <path d="M-14,8 C-20,-18 20,-18 14,8 C16,20 -16,20 -14,8" fill={color} filter="brightness(0.85)" />
              {/* Middle petals */}
              <path d="M-12,10 C-18,-15 -2,-22 0,6 C2,-22 18,-15 12,10 C14,18 -14,18 -12,10" fill={color} filter="brightness(0.95)" />
              {/* Foreground petal */}
              <path d="M-8,12 Q0,-20 8,12 Q0,18 -8,12" fill={color} />
            </g>

            {/* Ink outlines */}
            <g stroke={inkStroke} strokeWidth={inkWidth} fill="none">
              <path d="M-14,8 C-20,-18 20,-18 14,8 C16,20 -16,20 -14,8" strokeDasharray="38, 3, 20, 2" />
              <path d="M-12,10 C-18,-15 -2,-22 0,6 C2,-22 18,-15 12,10 C14,18 -14,18 -12,10" />
              <path d="M-8,12 Q0,-20 8,12 Q0,18 -8,12" strokeWidth="1.2" />
              {/* Petal texture line */}
              <path d="M0,10 Q0,-12 0,2" strokeWidth="0.6" strokeDasharray="2,2" opacity="0.5" />
            </g>
          </g>
        );
      case 'orchid':
        return (
          <g transform="scale(1.15)">
            {/* Back Sepals wash + outline */}
            <g filter="url(#watercolor)" opacity="0.85">
              <path d="M0,0 C-15,-8 -25,-26 -5,-36 C5,-36 15,-8 0,0" fill={color} />
              <path d="M0,0 C-25,5 -38,20 -28,32 C-20,38 -5,5 0,0" fill={color} transform="rotate(110)" />
              <path d="M0,0 C-25,5 -38,20 -28,32 C-20,38 -5,5 0,0" fill={color} transform="rotate(-110) scale(1, -1)" />
            </g>

            {/* Outlines */}
            <g stroke={inkStroke} strokeWidth={inkWidth} fill="none">
              <path d="M0,0 C-15,-8 -25,-26 -5,-36 C5,-36 15,-8 0,0" />
              <path d="M0,0 C-25,5 -38,20 -28,32 C-20,38 -5,5 0,0" transform="rotate(110)" />
              <path d="M0,0 C-25,5 -38,20 -28,32 C-20,38 -5,5 0,0" transform="rotate(-110) scale(1, -1)" />
            </g>
            
            {/* Large Front Petals wash + outlines */}
            <g filter="url(#watercolor)" opacity="0.95">
              <ellipse cx="-19" cy="-5" rx="16" ry="12.5" fill={color} transform="rotate(-15 -19 -5)" />
              <ellipse cx="19" cy="-5" rx="16" ry="12.5" fill={color} transform="rotate(15 19 -5)" />
            </g>
            <g stroke={inkStroke} strokeWidth={inkWidth} fill="none">
              <ellipse cx="-19" cy="-5" rx="16" ry="12.5" transform="rotate(-15 -19 -5)" />
              <ellipse cx="19" cy="-5" rx="16" ry="12.5" transform="rotate(15 19 -5)" />
            </g>
            
            {/* Center crimson lip detailing */}
            <g filter="url(#watercolor)" opacity="0.95">
              <path d="M-8,5 C-12,18 12,18 8,5 C10,-2 -10,-2 -8,5" fill="#900C3F" />
            </g>
            <g stroke={inkStroke} strokeWidth={inkWidth} fill="none">
              <path d="M-8,5 C-12,18 12,18 8,5 C10,-2 -10,-2 -8,5" />
              {/* Speckled markings */}
              <circle cx="-3" cy="6" r="0.6" fill="#F4D03F" />
              <circle cx="3" cy="6" r="0.6" fill="#F4D03F" />
              <circle cx="0" cy="9" r="0.8" fill="#F4D03F" />
            </g>
            <circle cx="0" cy="4" r="2.8" fill="#F4D03F" stroke={inkStroke} strokeWidth="0.8" />
          </g>
        );
      case 'sunflower':
        return (
          <g transform="scale(1.2)">
            {/* Dual overlapping layers of golden petals */}
            <g filter="url(#watercolor)" opacity="0.9">
              {/* Outer petal ring (darker gold) */}
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = i * (360 / 16);
                return (
                  <path
                    key={`sf-outer-${i}`}
                    d="M0,0 C-4.5,-10 -6.5,-29 0,-35 C6.5,-29 4.5,-10 0,0"
                    fill="#D97706"
                    transform={`rotate(${angle})`}
                  />
                );
              })}
              {/* Inner petal ring (bright gold) */}
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = i * (360 / 16) + 11.25; // Interspersed offset
                return (
                  <path
                    key={`sf-inner-${i}`}
                    d="M0,0 C-3.5,-8 -5.5,-24 0,-29 C5.5,-24 3.5,-8 0,0"
                    fill={color}
                    transform={`rotate(${angle}) scale(0.95)`}
                  />
                );
              })}
            </g>

            {/* Ink outlines */}
            <g stroke={inkStroke} strokeWidth={inkWidth} fill="none" opacity="0.9">
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = i * (360 / 16);
                return (
                  <path
                    key={`sf-ink-out-${i}`}
                    d="M0,0 C-4.5,-10 -6.5,-29 0,-35 C6.5,-29 4.5,-10 0,0"
                    transform={`rotate(${angle})`}
                  />
                );
              })}
              {/* Inner rings */}
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = i * (360 / 16) + 11.25;
                return (
                  <path
                    key={`sf-ink-in-${i}`}
                    d="M0,0 C-3.5,-8 -5.5,-24 0,-29 C5.5,-24 3.5,-8 0,0"
                    transform={`rotate(${angle}) scale(0.95)`}
                  />
                );
              })}
            </g>

            {/* Rich seed textured center core */}
            <circle cx="0" cy="0" r="14.5" fill="#2E1C0C" filter="url(#watercolor)" opacity="0.95" />
            <circle cx="0" cy="0" r="14.5" fill="none" stroke={inkStroke} strokeWidth={inkWidth} />
            {/* Spiral seeds texture */}
            <circle cx="0" cy="0" r="11" fill="none" stroke="#F59E0B" strokeWidth="0.8" strokeDasharray="1.5,1.5" opacity="0.8" />
            <circle cx="0" cy="0" r="7" fill="none" stroke="#E67E22" strokeWidth="0.8" strokeDasharray="1,1.5" opacity="0.7" />
            <circle cx="0" cy="0" r="4.5" fill="#150A02" />
          </g>
        );
      case 'daisy':
        return (
          <g transform="scale(1.1)">
            {/* Soft background wash */}
            <circle cx="0" cy="0" r="24" fill={color} filter="url(#watercolor)" opacity="0.25" />
            
            {/* Overlapping rounded petals with soft gradient/washes */}
            <g filter="url(#watercolor)" opacity="0.9">
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = i * (360 / 16) + (i % 2 === 0 ? 2.5 : -2.5);
                const length = 23 + (i % 3 === 0 ? 2 : i % 3 === 1 ? -1 : 0);
                return (
                  <path
                    key={`daisy-wash-${i}`}
                    d={`M0,0 C-4.5,-6 -5.5,-${length - 4} 0,-${length} C5.5,-${length - 4} 4.5,-6 0,0`}
                    fill={color}
                    transform={`rotate(${angle})`}
                  />
                );
              })}
            </g>

            {/* Sketchy ink outline layers */}
            <g stroke={inkStroke} strokeWidth={inkWidth} fill="none" opacity="0.95">
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = i * (360 / 16) + (i % 2 === 0 ? 2.5 : -2.5);
                const length = 23 + (i % 3 === 0 ? 2 : i % 3 === 1 ? -1 : 0);
                return (
                  <path
                    key={`daisy-ink-${i}`}
                    d={`M0,0 C-4.5,-6 -5.5,-${length - 4} 0,-${length} C5.5,-${length - 4} 4.5,-6 0,0`}
                    transform={`rotate(${angle})`}
                  />
                );
              })}
            </g>

            {/* Glowing Golden Yellow center with rich detail */}
            <circle cx="0" cy="0" r="8.5" fill="#F4D03F" stroke={inkStroke} strokeWidth={inkWidth} />
            <circle cx="0" cy="0" r="7.5" fill="#E67E22" opacity="0.3" filter="blur(1px)" />
            <circle cx="0" cy="0" r="5" fill="none" stroke="#D35400" strokeWidth="0.8" strokeDasharray="1.5,1.5" />
            <circle cx="0" cy="0" r="2.5" fill="#7E5109" />
          </g>
        );
      case 'peony':
        return (
          <g transform="scale(1.25)">
            {/* Base fluff wash */}
            <circle cx="0" cy="0" r="23" fill={color} filter="url(#watercolor)" opacity="0.75" />
            
            {/* Overlapping layers of heavily ruffled roseate petals */}
            <g filter="url(#watercolor)" opacity="0.9">
              {/* Ring 1 (Outer Ruffles) */}
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = i * 45;
                return (
                  <path
                    key={`peony-out-${i}`}
                    d="M-12,-4 C-19,-20 19,-20 12,-4 C19,8 -19,8 -12,-4"
                    fill={color}
                    transform={`rotate(${angle}) scale(1.05)`}
                  />
                );
              })}
              {/* Ring 2 (Inner Ruffles) */}
              {Array.from({ length: 6 }).map((_, i) => {
                const angle = i * 60 + 22.5;
                return (
                  <path
                    key={`peony-in-${i}`}
                    d="M-9,-3 C-15,-16 15,-16 9,-3 C15,6 -15,6 -9,-3"
                    fill={color}
                    filter="brightness(0.94)"
                    transform={`rotate(${angle}) scale(0.85)`}
                  />
                );
              })}
            </g>

            {/* Ink outlines */}
            <g stroke={inkStroke} strokeWidth={inkWidth} fill="none">
              {/* Outer ruffles */}
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = i * 45;
                return (
                  <path
                    key={`peony-ink-out-${i}`}
                    d="M-12,-4 C-19,-20 19,-20 12,-4 C19,8 -19,8 -12,-4"
                    transform={`rotate(${angle}) scale(1.05)`}
                  />
                );
              })}
              {/* Inner ruffles */}
              {Array.from({ length: 6 }).map((_, i) => {
                const angle = i * 60 + 22.5;
                return (
                  <path
                    key={`peony-ink-in-${i}`}
                    d="M-9,-3 C-15,-16 15,-16 9,-3 C15,6 -15,6 -9,-3"
                    transform={`rotate(${angle}) scale(0.85)`}
                  />
                );
              })}
            </g>

            {/* Cozy ruffled inner core */}
            <circle cx="0" cy="0" r="9" fill="none" stroke={inkStroke} strokeWidth="0.9" />
            <path d="M-4.5,-1 Q0,-6 4.5,-1 Q6.5,2 0,2 C-6.5,2 -4.5,-1 -4.5,-1" fill="none" stroke={inkStroke} strokeWidth="1.1" />
            <circle cx="0" cy="0" r="3" fill="#F4D03F" opacity="0.3" />
          </g>
        );
      case 'lavender':
        return (
          <g transform="scale(1.25) rotate(5)">
            {/* Stem */}
            <line x1="0" y1="30" x2="0" y2="-30" stroke="#1E4620" strokeWidth="1.8" />
            
            {/* Lavender buds wash + ink outlines */}
            {[-26, -19, -12, -5, 2, 9, 16].map((y, i) => (
              <g key={i} transform={`translate(0, ${y})`}>
                {/* Paint wash */}
                <g filter="url(#watercolor)" opacity="0.8">
                  <ellipse cx="-5" cy="0" rx="4.5" ry="2.8" fill={color} transform="rotate(-20 -5 0)" />
                  <ellipse cx="5" cy="0" rx="4.5" ry="2.8" fill={color} transform="rotate(20 5 0)" />
                  <ellipse cx="-2" cy="-3.5" rx="3.5" ry="2.2" fill={color} />
                  <ellipse cx="2" cy="-3.5" rx="3.5" ry="2.2" fill={color} />
                </g>

                {/* Ink outlines */}
                <ellipse cx="-5" cy="0" rx="4.5" ry="2.8" fill="none" stroke={inkStroke} strokeWidth={inkWidth} transform="rotate(-20 -5 0)" />
                <ellipse cx="5" cy="0" rx="4.5" ry="2.8" fill="none" stroke={inkStroke} strokeWidth={inkWidth} transform="rotate(20 5 0)" />
                <ellipse cx="-2" cy="-3.5" rx="3.5" ry="2.2" fill="none" stroke={inkStroke} strokeWidth={inkWidth} />
                <ellipse cx="2" cy="-3.5" rx="3.5" ry="2.2" fill="none" stroke={inkStroke} strokeWidth={inkWidth} />
                <circle cx="0" cy="-1.5" r="1.2" fill="#F4ECF7" />
              </g>
            ))}
          </g>
        );
      // GREENERY
      case 'eucalyptus':
        return (
          <g transform="scale(1.15)">
            {/* Stem */}
            <path d="M0,45 Q-4,0 0,-45" fill="none" stroke={inkStroke} strokeWidth="1.5" />
            
            {/* Leaves wash */}
            <g filter="url(#watercolor)" opacity="0.8">
              {[-35, -20, -5, 10, 25].map((y, i) => {
                const scale = 1 - i * 0.08;
                return (
                  <g key={i} transform={`translate(0, ${y}) scale(${scale})`}>
                    <circle cx="-16" cy="0" r="12" fill={color} />
                    <circle cx="16" cy="0" r="12" fill={color} />
                  </g>
                );
              })}
            </g>

            {/* Leaves outlines */}
            {[-35, -20, -5, 10, 25].map((y, i) => {
              const scale = 1 - i * 0.08;
              return (
                <g key={i} transform={`translate(0, ${y}) scale(${scale})`}>
                  <circle cx="-16" cy="0" r="12" fill="none" stroke={inkStroke} strokeWidth={inkWidth} />
                  <circle cx="16" cy="0" r="12" fill="none" stroke={inkStroke} strokeWidth={inkWidth} />
                  <line x1="-16" y1="0" x2="16" y2="0" stroke={inkStroke} strokeWidth="0.8" />
                </g>
              );
            })}
          </g>
        );
      case 'fern':
        return (
          <g transform="scale(1.25) rotate(-10)">
            {/* Stem */}
            <path d="M0,50 Q-6,0 0,-50" fill="none" stroke={inkStroke} strokeWidth="1.6" />
            
            {/* Feathery Leaflets wash */}
            <g filter="url(#watercolor)" opacity="0.8">
              {Array.from({ length: 11 }).map((_, i) => {
                const y = -42 + i * 8.5;
                const scale = 1.05 - (i * 0.07);
                return (
                  <g key={i} transform={`translate(0, ${y}) scale(${scale})`}>
                    <path d="M0,0 Q-17,-6 -28,-2 Q-15,4 0,0" fill={color} />
                    <path d="M0,0 Q17,-6 28,-2 Q15,4 0,0" fill={color} />
                  </g>
                );
              })}
            </g>

            {/* Leaflets outlines */}
            {Array.from({ length: 11 }).map((_, i) => {
              const y = -42 + i * 8.5;
              const scale = 1.05 - (i * 0.07);
              return (
                <g key={i} transform={`translate(0, ${y}) scale(${scale})`}>
                  <path d="M0,0 Q-17,-6 -28,-2 Q-15,4 0,0" fill="none" stroke={inkStroke} strokeWidth={inkWidth} />
                  <path d="M0,0 Q17,-6 28,-2 Q15,4 0,0" fill="none" stroke={inkStroke} strokeWidth={inkWidth} />
                </g>
              );
            })}
          </g>
        );
      case 'willow':
        return (
          <g transform="scale(1.2) rotate(2)">
            {/* Main organic golden stem */}
            <path d="M0,55 Q-3,5 0,-60" fill="none" stroke="#C5A059" strokeWidth="1.8" />
            
            {/* Watercolor backing highlight */}
            <g filter="url(#watercolor)" opacity="0.85">
              <path d="M0,45 Q-14,5 0,-55 Q14,5 0,45" fill="#EAD8A8" opacity="0.4" />
            </g>
            
            {/* Detailed fanning golden bristles/plumes */}
            <g filter="url(#watercolor)">
              {Array.from({ length: 18 }).map((_, i) => {
                const factor = i / 18;
                const yPos = 40 - i * 5.2;
                const width = 17 * (1 - factor * 0.7) * Math.sin(factor * Math.PI);
                const angle = -12 + factor * 8;
                return (
                  <g key={`bristle-${i}`} transform={`translate(0, ${yPos}) rotate(${angle})`}>
                    {/* Left bristle feathers */}
                    <path d={`M0,0 Q -${width}, -3.5 -${width * 1.25}, -9`} fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.9" />
                    <path d={`M0,0 Q -${width * 0.8}, -1 -${width * 1.1}, -5.5`} fill="none" stroke="#F5DEB3" strokeWidth="0.6" opacity="0.75" />
                    <path d={`M0,-1.5 Q -${width * 0.5}, -4 -${width * 0.7}, -7.5`} fill="none" stroke="#DEB887" strokeWidth="0.5" opacity="0.7" />
                    
                    {/* Right bristle feathers */}
                    <path d={`M0,0 Q ${width}, -3.5 ${width * 1.25}, -9`} fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.9" />
                    <path d={`M0,0 Q ${width * 0.8}, -1 ${width * 1.1}, -5.5`} fill="none" stroke="#F5DEB3" strokeWidth="0.6" opacity="0.75" />
                    <path d={`M0,-1.5 Q ${width * 0.5}, -4 ${width * 0.7}, -7.5`} fill="none" stroke="#DEB887" strokeWidth="0.5" opacity="0.7" />
                  </g>
                );
              })}
            </g>

            {/* Sharp elegant tip details */}
            <path d="M0,-50 Q-2,-58 0,-65 Q2,-58 0,-50" fill="#EAD8A8" stroke="#D4AF37" strokeWidth="0.7" />
          </g>
        );
      case 'leafy':
        return (
          <g transform="scale(1.15)">
            {/* Twig */}
            <path d="M0,45 Q8,5 -5,-45" fill="none" stroke={inkStroke} strokeWidth="1.2" />
            
            {/* Leaves wash */}
            <g filter="url(#watercolor)" opacity="0.8">
              {[-35, -18, 0, 18, 35].map((y, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <path
                    key={i}
                    d="M0,0 Q16,-10 26,0 Q13,10 0,0"
                    fill={color}
                    transform={`translate(${isLeft ? -4 : 4}, ${y}) rotate(${isLeft ? -45 : 45})`}
                  />
                );
              })}
            </g>

            {/* Leaves outlines */}
            {[-35, -18, 0, 18, 35].map((y, i) => {
              const isLeft = i % 2 === 0;
              return (
                <path
                  key={i}
                  d="M0,0 Q16,-10 26,0 Q13,10 0,0"
                  fill="none"
                  stroke={inkStroke}
                  strokeWidth={inkWidth}
                  transform={`translate(${isLeft ? -4 : 4}, ${y}) rotate(${isLeft ? -45 : 45})`}
                />
              );
            })}
          </g>
        );
      default:
        return <circle cx="0" cy="0" r="10" fill={color} />;
    }
  };

  // Strict hand-crafted coordinate table to guarantee a perfectly packed, dense dome of flowers
  const FLOWER_PRESETS = [
    { x: 200, y: 195, scale: 1.25, rotation: 10 },
    { x: 168, y: 202, scale: 1.22, rotation: -20 },
    { x: 232, y: 202, scale: 1.22, rotation: 35 },
    { x: 200, y: 228, scale: 1.2, rotation: -45 },
    { x: 165, y: 172, scale: 1.2, rotation: 15 },
    { x: 235, y: 172, scale: 1.2, rotation: -15 },
    { x: 200, y: 145, scale: 1.18, rotation: 50 },
    { x: 132, y: 192, scale: 1.15, rotation: -30 },
    { x: 268, y: 192, scale: 1.15, rotation: 40 },
    { x: 162, y: 242, scale: 1.15, rotation: -60 },
    { x: 238, y: 242, scale: 1.15, rotation: 60 },
    { x: 135, y: 152, scale: 1.12, rotation: 25 },
    { x: 265, y: 152, scale: 1.12, rotation: -25 },
    { x: 200, y: 110, scale: 1.1, rotation: 70 },
    { x: 168, y: 125, scale: 1.1, rotation: -40 },
    { x: 232, y: 125, scale: 1.1, rotation: 45 },
    { x: 102, y: 178, scale: 1.08, rotation: -10 },
    { x: 298, y: 178, scale: 1.08, rotation: 10 },
    { x: 130, y: 222, scale: 1.08, rotation: -45 },
    { x: 270, y: 222, scale: 1.08, rotation: 45 },
    { x: 108, y: 212, scale: 1.05, rotation: -80 },
    { x: 292, y: 212, scale: 1.05, rotation: 80 },
    { x: 148, y: 112, scale: 1.05, rotation: 15 },
    { x: 252, y: 112, scale: 1.05, rotation: -15 },
    { x: 98, y: 148, scale: 1.02, rotation: -50 },
    { x: 302, y: 148, scale: 1.02, rotation: 50 },
    { x: 180, y: 92, scale: 1.0, rotation: 5 },
    { x: 220, y: 92, scale: 1.0, rotation: -5 },
    { x: 118, y: 102, scale: 0.98, rotation: -30 },
    { x: 282, y: 102, scale: 0.98, rotation: 30 },
    { x: 78, y: 162, scale: 0.95, rotation: -15 },
    { x: 322, y: 162, scale: 0.95, rotation: 15 },
    { x: 88, y: 192, scale: 0.95, rotation: -60 },
    { x: 312, y: 192, scale: 0.95, rotation: 60 },
    { x: 142, y: 88, scale: 0.95, rotation: 20 },
    { x: 258, y: 88, scale: 0.95, rotation: -20 },
    { x: 162, y: 78, scale: 0.92, rotation: 40 },
    { x: 238, y: 78, scale: 0.92, rotation: -40 },
    { x: 200, y: 78, scale: 0.92, rotation: 0 },
    { x: 108, y: 122, scale: 0.9, rotation: -45 }
  ];

  const FOLIAGE_PRESETS = [
    { x: 200, y: 120, scale: 1.3, rotation: 0 },
    { x: 150, y: 125, scale: 1.25, rotation: -25 },
    { x: 250, y: 125, scale: 1.25, rotation: 25 },
    { x: 110, y: 145, scale: 1.2, rotation: -50 },
    { x: 290, y: 145, scale: 1.2, rotation: 50 },
    { x: 75, y: 180, scale: 1.15, rotation: -75 },
    { x: 325, y: 180, scale: 1.15, rotation: 75 },
    { x: 160, y: 165, scale: 1.1, rotation: -15 },
    { x: 240, y: 165, scale: 1.1, rotation: 15 },
    { x: 120, y: 190, scale: 1.05, rotation: -40 },
    { x: 280, y: 190, scale: 1.05, rotation: 40 },
    { x: 180, y: 220, scale: 1.0, rotation: -10 },
    { x: 220, y: 220, scale: 1.0, rotation: 10 },
    { x: 200, y: 85, scale: 1.25, rotation: 0 },
    { x: 165, y: 95, scale: 1.2, rotation: -20 },
    { x: 235, y: 95, scale: 1.2, rotation: 20 },
    { x: 130, y: 105, scale: 1.15, rotation: -40 },
    { x: 270, y: 105, scale: 1.15, rotation: 40 },
    { x: 95, y: 130, scale: 1.1, rotation: -60 },
    { x: 305, y: 130, scale: 1.1, rotation: 60 },
    { x: 100, y: 230, scale: 1.0, rotation: -70 },
    { x: 300, y: 230, scale: 1.0, rotation: 70 },
    { x: 145, y: 255, scale: 0.95, rotation: -45 },
    { x: 255, y: 255, scale: 0.95, rotation: 45 }
  ];

  const getFoliageCoordinates = (index: number, total: number) => {
    if (index < FOLIAGE_PRESETS.length) {
      return FOLIAGE_PRESETS[index];
    }
    const angle = 160 + ((index - FOLIAGE_PRESETS.length) * 25);
    const radius = 95 + (index % 2 === 0 ? 12 : -6);
    const x = 200 + Math.cos(angle * Math.PI / 180) * radius;
    const y = 160 + Math.sin(angle * Math.PI / 180) * radius * 0.65;
    return { x, y, scale: 1.0, rotation: angle + 90 };
  };

  const getFlowerCoordinates = (index: number, total: number) => {
    if (index < FLOWER_PRESETS.length) {
      return FLOWER_PRESETS[index];
    }
    const angle = index * 137.5;
    const radius = 35 + Math.sqrt(index) * 16;
    const x = 200 + Math.cos(angle * Math.PI / 180) * radius;
    const y = 195 + Math.sin(angle * Math.PI / 180) * radius * 0.7;
    return { x, y, scale: 0.9, rotation: angle % 360 };
  };

  return (
    <div className="relative w-full aspect-square max-w-[420px] mx-auto filter drop-shadow-xl select-none">
      
      {/* Background radial soft light halo */}
      <div className="absolute inset-0 bg-white/10 rounded-full blur-2xl pointer-events-none scale-90" />

      {/* SVG Canvas Renderer */}
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full object-contain overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        
        {/* SVG Gradient & Filter definitions for watercolor effect */}
        <defs>
          {/* Fractal Noise Turbulence Watercolor Warp Filter */}
          <filter id="watercolor" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="5.5" xChannelSelector="R" yChannelSelector="G" />
          </filter>

          <linearGradient id="paperPink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0F2" />
            <stop offset="60%" stopColor="#FBCFE8" />
            <stop offset="100%" stopColor="#EC4899" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="paperKraft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5EBE0" />
            <stop offset="70%" stopColor="#D5C3B2" />
            <stop offset="100%" stopColor="#A88C74" />
          </linearGradient>
          <linearGradient id="paperMidnight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="50%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
          {/* SAGE GREEN LUXURY PAPER WRAPPING GRADIENTS */}
          <linearGradient id="paperSage" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D2DEC5" />
            <stop offset="50%" stopColor="#AABFA0" />
            <stop offset="100%" stopColor="#7E9673" />
          </linearGradient>
          <linearGradient id="paperSageDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#96AB8C" />
            <stop offset="100%" stopColor="#637859" />
          </linearGradient>
          <linearGradient id="kraftEnv" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E2D4C9" />
            <stop offset="100%" stopColor="#CBB9AC" />
          </linearGradient>
          <linearGradient id="ribbonGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="ribbonPink" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFF1F2" />
            <stop offset="50%" stopColor="#FDA4AF" />
            <stop offset="100%" stopColor="#F43F5E" />
          </linearGradient>
          <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" floodOpacity="0.12" floodColor="#000" />
          </filter>
          <filter id="flowerShadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodOpacity="0.14" floodColor="#27272a" />
          </filter>
        </defs>

        {/* 1. GREETING CARD WHITE FRAME BACKING */}
        {totalItems > 0 && (
          <g filter="url(#shadow)">
            <rect x="15" y="15" width="370" height="370" rx="20" fill="#FAF9F5" stroke="#E6E3D8" strokeWidth="1" />
            <rect x="23" y="23" width="354" height="354" rx="14" fill="none" stroke="#ECE8DB" strokeWidth="0.8" />
          </g>
        )}

        {/* 2. FLOWER STEMS LAYER (inserted inside the envelope opening at 200,310) */}
        {totalItems > 0 && (
          <g opacity="0.8" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" filter="url(#shadow)">
            {/* Greenery stems going into the envelope mouth */}
            {greeneryInstances.map((item, idx) => {
              const coords = getFoliageCoordinates(idx, greeneryInstances.length);
              return (
                <line
                  key={`stem-greenery-${idx}`}
                  x1={coords.x}
                  y1={coords.y + 15}
                  x2={200}
                  y2={310}
                  stroke="#225425"
                  strokeWidth="1.8"
                />
              );
            })}
            {/* Flower stems going into the envelope mouth */}
            {flowerInstances.map((item, idx) => {
              const coords = getFlowerCoordinates(idx, flowerInstances.length);
              return (
                <line
                  key={`stem-flower-${idx}`}
                  x1={coords.x}
                  y1={coords.y + 15}
                  x2={200}
                  y2={310}
                  stroke="#225425"
                  strokeWidth="2"
                />
              );
            })}
          </g>
        )}

        {/* 3. SAGE GREEN PLEATED WRAPPING BACKDROP SHEET */}
        {totalItems > 0 && (
          <g filter="url(#shadow)">
            {/* Left Far Pleat */}
            <path
              d="M 200,310 L 65,185 C 80,145 125,160 135,178 Z"
              fill="url(#paperSageDark)"
              stroke="#D2DEC5"
              strokeWidth="0.6"
              filter="url(#watercolor)"
            />
            {/* Right Far Pleat */}
            <path
              d="M 200,310 L 335,185 C 320,145 275,160 265,178 Z"
              fill="url(#paperSageDark)"
              stroke="#D2DEC5"
              strokeWidth="0.6"
              filter="url(#watercolor)"
            />
            {/* Left Mid Pleat */}
            <path
              d="M 200,310 L 115,130 C 135,95 180,110 185,132 Z"
              fill="url(#paperSage)"
              stroke="#E3ECD5"
              strokeWidth="0.7"
              filter="url(#watercolor)"
            />
            {/* Right Mid Pleat */}
            <path
              d="M 200,310 L 285,130 C 265,95 220,110 215,132 Z"
              fill="url(#paperSage)"
              stroke="#E3ECD5"
              strokeWidth="0.7"
              filter="url(#watercolor)"
            />
            {/* Center Pleat */}
            <path
              d="M 200,310 L 165,105 C 185,75 215,75 235,105 Z"
              fill="url(#paperSage)"
              stroke="#E3ECD5"
              strokeWidth="0.8"
              filter="url(#watercolor)"
            />
          </g>
        )}

        {/* 4. BACKGROUND GREENERY LAYER */}
        <g id="greenery-layer" className="animate-sway">
          <AnimatePresence>
            {greeneryInstances.map((item, idx) => {
              const coords = getFoliageCoordinates(idx, greeneryInstances.length);
              return (
                <motion.g
                  key={item.key}
                  initial={{ scale: 0, opacity: 0, x: 200, y: 310 }}
                  animate={{
                    scale: coords.scale,
                    opacity: 1,
                    x: coords.x,
                    y: coords.y,
                    rotate: coords.rotation
                  }}
                  exit={{ scale: 0, opacity: 0, x: 200, y: 310 }}
                  transition={{ type: 'spring', damping: 18, stiffness: 80, delay: idx * 0.05 }}
                  style={{ originX: '0px', originY: '25px' }}
                  filter="url(#flowerShadow)"
                >
                  {renderFlowerSVG(item.flower.svgType, item.flower.colorHex)}
                </motion.g>
              );
            })}
          </AnimatePresence>
        </g>

        {/* 5. FOREGROUND FLOWERS LAYER */}
        <g id="flowers-layer">
          <AnimatePresence>
            {flowerInstances.map((item, idx) => {
              const coords = getFlowerCoordinates(idx, flowerInstances.length);
              return (
                <motion.g
                  key={item.key}
                  initial={{ scale: 0, opacity: 0, x: 200, y: 310 }}
                  animate={{
                    scale: coords.scale,
                    opacity: 1,
                    x: coords.x,
                    y: coords.y,
                    rotate: coords.rotation
                  }}
                  exit={{ scale: 0, opacity: 0, x: 200, y: 310 }}
                  transition={{ type: 'spring', damping: 15, stiffness: 90, delay: idx * 0.03 }}
                  style={{ originX: '0px', originY: '0px' }}
                  className="cursor-pointer hover:brightness-110 active:scale-95 transition-all"
                  filter="url(#flowerShadow)"
                >
                  {renderFlowerSVG(item.flower.svgType, item.flower.colorHex)}
                </motion.g>
              );
            })}
          </AnimatePresence>
        </g>

        {/* 6. WRAPPING PAPER FOREGROUND SLEEVE COLLARS */}
        {totalItems > 0 && (
          <g filter="url(#shadow)">
            {/* Left folding leaf collar */}
            <path
              d="M 100,225 C 135,245 170,270 200,310 L 125,280 Z"
              fill="url(#paperSageDark)"
              stroke="#E3ECD5"
              strokeWidth="0.5"
            />
            {/* Right folding leaf collar */}
            <path
              d="M 300,225 C 265,245 230,270 200,310 L 275,280 Z"
              fill="url(#paperSageDark)"
              stroke="#E3ECD5"
              strokeWidth="0.5"
            />
            {/* Overlapping pleated wrap fold leaf */}
            <path
              d="M 125,260 C 170,275 185,290 200,310 L 140,290 Z"
              fill="url(#paperSage)"
              stroke="#D2DEC5"
              strokeWidth="0.6"
              opacity="0.95"
            />
            <path
              d="M 275,260 C 230,275 215,290 200,310 L 260,290 Z"
              fill="url(#paperSage)"
              stroke="#D2DEC5"
              strokeWidth="0.6"
              opacity="0.95"
            />
          </g>
        )}

        {/* 7. KRAFT ENVELOPE BASE */}
        {totalItems > 0 && (
          <g filter="url(#shadow)">
            {/* Envelope Back/Main Body */}
            <rect x="110" y="310" width="180" height="70" rx="3" fill="url(#kraftEnv)" stroke="#A59487" strokeWidth="0.9" />
            
            {/* Envelope flap pointing down (front side of envelope, sealed) */}
            <path
              d="M 110,310 L 200,352 L 290,310 Z"
              fill="url(#kraftEnv)"
              stroke="#998779"
              strokeWidth="0.8"
              filter="brightness(0.96)"
            />

            {/* Hand-drawn delicate watercolor illustration markings on the envelope flap */}
            {/* Left Leaf branch sketch */}
            <path d="M 125,316 Q 145,322 165,333" fill="none" stroke="#5F7D62" strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />
            <path d="M 135,319 Q 133,314 138,315" fill="#5F7D62" opacity="0.8" />
            <path d="M 148,323 Q 147,317 152,319" fill="#5F7D62" opacity="0.8" />
            <path d="M 158,327 Q 159,321 164,323" fill="#5F7D62" opacity="0.8" />
            
            {/* Right Leaf branch sketch */}
            <path d="M 275,316 Q 255,322 235,333" fill="none" stroke="#5F7D62" strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />
            <path d="M 265,319 Q 267,314 262,315" fill="#5F7D62" opacity="0.8" />
            <path d="M 252,323 Q 253,317 248,319" fill="#5F7D62" opacity="0.8" />
            <path d="M 242,327 Q 241,321 236,323" fill="#5F7D62" opacity="0.8" />

            {/* Miniature floral blossom sketches along the lines */}
            <circle cx="140" cy="326" r="2.5" fill="#FFFFFF" stroke="#998779" strokeWidth="0.4" />
            <circle cx="140" cy="326" r="0.8" fill="#F5C042" />

            <circle cx="260" cy="326" r="2.5" fill="#FFFFFF" stroke="#998779" strokeWidth="0.4" />
            <circle cx="260" cy="326" r="0.8" fill="#F5C042" />

            <circle cx="152" cy="331" r="2" fill="#E8A7B2" stroke="#998779" strokeWidth="0.4" />
            <circle cx="248" cy="331" r="2" fill="#E8A7B2" stroke="#998779" strokeWidth="0.4" />

            {/* 8. GLOSSY RED HEART WAX SEAL (Centered at envelope flap tip) */}
            <g filter="url(#shadow)">
              {/* Irregular organic wax puddle */}
              <path
                d="M 184,352 C 183,342 195,338 204,339 C 215,340 217,352 215,358 C 213,366 203,368 195,366 C 188,364 185,358 184,352 Z"
                fill="#A62232"
                opacity="0.98"
              />
              <circle cx="200" cy="352" r="12" fill="#C52A3B" />
              {/* Inner raised circle */}
              <circle cx="200" cy="352" r="10.5" fill="none" stroke="#D85867" strokeWidth="0.5" opacity="0.5" />
              
              {/* Embossed raised heart shape */}
              <path
                d="M 200,348 C 200,348 196.2,344.2 194,346.8 C 192,349.5 196.5,354.2 200,356.5 C 203.5,354.2 208,349.5 206,346.8 C 203.8,344.2 200,348 200,348 Z"
                fill="#E83D50"
              />
              {/* Seal 3D dome highlight shine */}
              <ellipse cx="196" cy="347.5" rx="1.8" ry="0.9" fill="#FFFFFF" opacity="0.55" transform="rotate(-30 196 347.5)" />
            </g>
          </g>
        )}

        {/* 9. SATIN GOLDEN BOW RIBBON (Tied perfectly at envelope neck 200,310) */}
        {totalItems > 0 && (
          <g filter="url(#shadow)">
            {/* Ribbon Tails flowing down onto the envelope flap */}
            <path
              d="M 194,310 C 178,328 165,340 152,344 C 163,338 180,328 196,315 Z"
              fill="url(#ribbonGold)"
              stroke="#CD7F32"
              strokeWidth="0.5"
            />
            <path
              d="M 206,310 C 222,328 235,340 248,344 C 237,338 220,328 204,315 Z"
              fill="url(#ribbonGold)"
              stroke="#CD7F32"
              strokeWidth="0.5"
            />
            
            {/* Bow loops (left and right) */}
            <path
              d="M 200,310 C 168,278 135,302 182,312 Z"
              fill="url(#ribbonGold)"
              stroke="#CD7F32"
              strokeWidth="0.6"
            />
            <path
              d="M 200,310 C 232,278 265,302 218,312 Z"
              fill="url(#ribbonGold)"
              stroke="#CD7F32"
              strokeWidth="0.6"
            />
            
            {/* Ribbon loops inner folds shadow highlights */}
            <path d="M 188,300 Q 170,296 182,310" fill="none" stroke="#FFF7C2" strokeWidth="0.5" opacity="0.6" />
            <path d="M 212,300 Q 230,296 218,310" fill="none" stroke="#FFF7C2" strokeWidth="0.5" opacity="0.6" />

            {/* Ribbon Center Knot */}
            <rect
              x="192.5"
              y="304.5"
              width="15"
              height="10.5"
              rx="4"
              fill="url(#ribbonGold)"
              stroke="#B26C1C"
              strokeWidth="0.8"
            />
          </g>
        )}

        {/* Empty State visualizer */}
        {totalItems === 0 && (
          <g>
            <circle cx="200" cy="180" r="70" fill="none" stroke="#F43F5E" strokeWidth="1.5" strokeDasharray="6,4" opacity="0.3" />
            <path
              d="M200,140 C190,120 160,120 160,150 C160,180 200,210 200,210 C200,210 240,180 240,150 C240,120 210,120 200,140 Z"
              fill="#F3E8FF"
              stroke="#D8B4FE"
              strokeWidth="2"
              opacity="0.8"
            />
            <text
              x="200"
              y="250"
              textAnchor="middle"
              className="text-xs font-serif italic fill-rose-400"
            >
              Select flowers to begin your creation
            </text>
          </g>
        )}

      </svg>
    </div>
  );
}
