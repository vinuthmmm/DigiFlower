'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import confetti from 'canvas-confetti';
import html2canvas from 'html2canvas';
import { 
  Heart, 
  Share2, 
  Copy, 
  Download, 
  FileText, 
  ArrowLeft, 
  Sparkles,
  Volume2,
  VolumeX
} from 'lucide-react';
import ThemeBackground from '../../../components/ThemeBackground';
import LiveBouquetVisualizer from '../../../components/LiveBouquetVisualizer';
import { mockDb, SavedBouquet } from '../../../lib/mockDb';
import { CARD_STYLES } from '../../../lib/seedData';

export default function BouquetReveal() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [bouquet, setBouquet] = useState<SavedBouquet | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false); // Envelope state
  const [copied, setCopied] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (id) {
      const b = mockDb.getById(id);
      if (b) {
        setBouquet(b);
        // Increment view count securely on load
        mockDb.incrementViews(id);
      }
      setLoading(false);
    }
  }, [id]);

  // Wax seal tap trigger
  const handleOpenEnvelope = () => {
    setIsOpen(true);
    
    // Play celebratory confetti particles
    confetti({
      particleCount: 100,
      spread: 60,
      origin: { y: 0.5 },
      colors: ['#f43f5e', '#ec4899', '#fbcfe8', '#ddd6fe']
    });

    // Attempt to trigger gentle ambient synth chords or harp audio
    try {
      if (!audioRef.current) {
        audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-84.wav');
        audioRef.current.volume = 0.3;
      }
      audioRef.current.play().catch(() => {});
      setMusicPlaying(true);
    } catch {
      // Audio autoplay restrictions ignored
    }
  };

  // Copy sharing link
  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}/bouquet/${id}`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Capture Card and Download as high-res PNG image
  const handleDownloadImage = async () => {
    if (cardRef.current) {
      try {
        const canvas = await html2canvas(cardRef.current, {
          scale: 2,
          useCORS: true,
          backgroundColor: null
        });
        const imgData = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = `bouquet-card-${id.slice(0, 5)}.png`;
        link.href = imgData;
        link.click();
      } catch (e) {
        alert('Image download is not supported on this browser context.');
      }
    }
  };

  // Download/Print as PDF
  const handleDownloadPDF = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-rose-50/10 justify-center">
        <div className="flex-1 flex flex-col items-center justify-center space-y-4">
          <div className="w-10 h-10 rounded-full border-4 border-rose-300 border-t-rose-600 animate-spin" />
          <p className="text-sm font-serif italic text-rose-500">Unpacking your floral gift...</p>
        </div>
      </div>
    );
  }

  if (!bouquet) {
    return (
      <div className="flex flex-col min-h-screen bg-rose-50/10 justify-center">
        <div className="flex-1 flex flex-col items-center justify-center space-y-6 text-center px-6">
          <span className="text-8xl">🥀</span>
          <h2 className="text-2xl font-serif font-bold text-slate-800">Floral Bouquet Not Found</h2>
          <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
            This gift card might have been deleted, or the secure sharing link was typed incorrectly. Please check and try again!
          </p>
          <button 
            onClick={() => router.push('/builder')}
            className="py-3 px-6 bg-rose-600 text-white rounded-xl text-xs font-semibold shadow-md hover:bg-rose-700 transition-colors"
          >
            Create Your Own Bouquet
          </button>
        </div>
      </div>
    );
  }

  const currentCardStyle = CARD_STYLES.find(c => c.id === bouquet.card_style) || CARD_STYLES[0];

  return (
    <div className="flex flex-col min-h-screen bg-rose-50/10">

      {/* Theme backdrop wrapper with active theme styles */}
      <ThemeBackground themeId={bouquet.theme_id} className="py-8 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center items-center min-h-[70vh]">

          {/* MUSIC TOGGLE CONTROLLER */}
          {isOpen && (
            <button 
              onClick={() => {
                if (audioRef.current) {
                  if (musicPlaying) {
                    audioRef.current.pause();
                  } else {
                    audioRef.current.play().catch(() => {});
                  }
                  setMusicPlaying(!musicPlaying);
                }
              }}
              className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-white/80 backdrop-blur border border-pink-100 shadow-lg text-rose-500 hover:bg-rose-50 active:scale-95 transition-all"
            >
              {musicPlaying ? <Volume2 className="w-5 h-5 animate-pulse" /> : <VolumeX className="w-5 h-5" />}
            </button>
          )}

          {/* CASE 1: ENVELOPE SEALED STATE (Click wax seal to reveal) */}
          {!isOpen ? (
            <div className="w-full max-w-lg p-8 sm:p-12 bg-white/75 backdrop-blur-xl border border-white rounded-[32px] shadow-2xl flex flex-col items-center space-y-8 animate-in zoom-in duration-300 relative text-center">
              
              <div className="absolute top-0 right-0 w-24 h-24 bg-rose-100/40 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-2">
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-rose-50 border border-rose-100 rounded-full text-[10px] font-semibold text-rose-600 uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5" />
                  Everlasting Floral Kept Card
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-800 pt-2">
                  A Virtual Gift Awaits You
                </h2>
                <p className="text-xs text-slate-400 font-sans tracking-widest uppercase">
                  Carefully handcrafted by {bouquet.sender_name}
                </p>
              </div>

              {/* Envelope Wax Seal Vector Trigger */}
              <div className="relative group cursor-pointer" onClick={handleOpenEnvelope}>
                
                {/* Glowing ring effects around the wax seal */}
                <div className="absolute inset-0 bg-rose-500/10 rounded-full blur-xl scale-120 group-hover:scale-130 transition-transform animate-pulse-gentle pointer-events-none" />
                
                {/* Physical wax seal representation */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-rose-700 to-rose-500 border border-rose-800 shadow-xl flex items-center justify-center font-bold text-white relative active:scale-95 transition-transform duration-300 ring-4 ring-rose-200/50">
                  <span className="text-4xl animate-sway">⚜️</span>
                  <div className="absolute inset-2 border border-dashed border-rose-300/40 rounded-full" />
                </div>

                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-rose-500 uppercase tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
                  Tap to Unseal
                </span>
              </div>

              <p className="text-[10px] text-slate-400 font-sans leading-relaxed pt-4 max-w-xs">
                *Clicking the wax seal plays custom bloom chords and releases an animated flower petal shower inside your browser.
              </p>

            </div>
          ) : (
            
            // CASE 2: REVEALED ACTIVE BOUQUET & CARD STATE
            <div className="w-full space-y-8 animate-in fade-in zoom-in-95 duration-500 relative">
              
              {/* Back to builder command */}
              <div className="flex justify-between items-center">
                <button
                  onClick={() => router.push('/builder')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-rose-600 transition-colors bg-white/70 py-1.5 px-4 border border-rose-100/30 rounded-xl shadow-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Make Your Own
                </button>
                <div className="text-[10px] font-bold text-rose-500/80 bg-white/70 py-1 px-3 border border-rose-100/30 rounded-full shadow-sm flex items-center gap-1">
                  <span>Views: {bouquet.views_count}</span>
                  <span>•</span>
                  <span>Likes: {bouquet.likes_count}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                
                {/* Left Side: Visual Floral bouquet arrangement */}
                <div className="flex justify-center p-4 bg-white/40 border border-white/60 rounded-[32px] shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-pink-100 rounded-full blur-3xl opacity-30 pointer-events-none" />
                  <LiveBouquetVisualizer
                    selectedFlowers={bouquet.flowers}
                    selectedGreenery={bouquet.greenery}
                    themeId={bouquet.theme_id}
                    cardStyleId={bouquet.card_style}
                  />
                </div>

                {/* Right Side: Handcrafted Stylized Greeting Card */}
                <div 
                  ref={cardRef}
                  className={`relative p-8 sm:p-10 rounded-[32px] shadow-2xl flex flex-col justify-between min-h-[420px] font-serif border border-white transition-all`}
                  style={{
                    fontFamily: currentCardStyle.fontFamily,
                    borderColor: currentCardStyle.borderColor,
                    backgroundColor: currentCardStyle.bgColor,
                    color: currentCardStyle.textColor
                  }}
                >
                  
                  {/* Decorative embossed border */}
                  <div className={`absolute inset-3 border rounded-[24px] pointer-events-none opacity-40`} style={{ borderColor: currentCardStyle.borderColor }} />

                  {/* Header salutation */}
                  <div className="space-y-1 relative z-10">
                    <span className="text-[10px] uppercase tracking-widest font-sans font-bold opacity-60">Handcrafted Message</span>
                    <h3 className="text-xl font-bold mt-2">
                      Dearest {bouquet.recipient_name},
                    </h3>
                  </div>

                  {/* Rich text body card copy */}
                  <p className="text-sm sm:text-base leading-relaxed my-6 font-serif italic relative z-10 whitespace-pre-line">
                    {bouquet.message}
                  </p>

                  {/* Bottom signature */}
                  <div className="text-right relative z-10">
                    <span className="text-[10px] uppercase tracking-widest font-sans font-bold opacity-60">With Deepest Affection</span>
                    <h4 className="text-lg font-bold mt-1 text-right italic">
                      {bouquet.sender_name}
                    </h4>
                  </div>

                </div>

              </div>

              {/* Action controller panels (Download, Copy Link, Share to social) */}
              <div className="p-6 rounded-3xl glass-panel border border-white/60 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
                
                <div className="space-y-1 text-center sm:text-left">
                  <h4 className="text-xs font-bold text-slate-800">Everlasting Digital Keepsake</h4>
                  <p className="text-[10px] text-slate-500">Copy link to share, or download the card as a high-resolution print keepsake.</p>
                </div>

                {/* Grid controls */}
                <div className="flex gap-3 flex-wrap justify-center">
                  <button
                    onClick={handleCopyLink}
                    className="py-2.5 px-4 bg-white border border-rose-100 hover:bg-rose-50 text-rose-600 rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 active:scale-95"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copied ? 'Copied URL!' : 'Copy Gift URL'}
                  </button>

                  <button
                    onClick={handleDownloadImage}
                    className="py-2.5 px-4 bg-white border border-rose-100 hover:bg-rose-50 text-rose-600 rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Keepsake Image
                  </button>

                  <button
                    onClick={handleDownloadPDF}
                    className="py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold shadow-md transition-colors flex items-center gap-1.5 active:scale-95"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Print / PDF
                  </button>
                </div>

              </div>

            </div>
          )}

        </div>
      </ThemeBackground>



    </div>
  );
}
