'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  Eye, 
  Search, 
  Compass, 
  Sparkles, 
  ArrowRight,
  Filter,
  RefreshCw
} from 'lucide-react';
import ThemeBackground from '../../components/ThemeBackground';
import { mockDb, SavedBouquet } from '../../lib/mockDb';
import { FLOWERS, THEMES } from '../../lib/seedData';

export default function PublicGallery() {
  const [bouquets, setBouquets] = useState<SavedBouquet[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilterTheme, setActiveFilterTheme] = useState('all');
  const [likedBouquets, setLikedBouquets] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Load public bouquets
    loadGallery();
  }, []);

  const loadGallery = () => {
    const pub = mockDb.getPublic();
    setBouquets(pub);

    // Initial check for liked items
    const likedStates: Record<string, boolean> = {};
    pub.forEach(b => {
      likedStates[b.id] = mockDb.isLiked(b.id, 'guest-user');
    });
    setLikedBouquets(likedStates);
  };

  // Toggle like callback
  const handleLike = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const res = mockDb.toggleLike(id, 'guest-user');
    
    // Update local states
    setLikedBouquets(prev => ({ ...prev, [id]: res.liked }));
    setBouquets(prev => 
      prev.map(b => b.id === id ? { ...b, likes_count: res.count } : b)
    );
  };

  // Filtering calculations
  const filteredBouquets = bouquets.filter(b => {
    const matchesSearch = 
      b.sender_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.recipient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.message.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTheme = activeFilterTheme === 'all' || b.theme_id === activeFilterTheme;

    return matchesSearch && matchesTheme;
  });

  return (
    <div className="flex flex-col min-h-screen bg-rose-50/10">
      


      {/* Theme background wrapper */}
      <ThemeBackground themeId="blush" className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 min-h-[75vh]">

          {/* Header Intro Title */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/70 border border-pink-100 rounded-full text-xs font-semibold text-rose-600">
              <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
              <span>Public Gifting Feeds</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-slate-800 tracking-tight">
              Bouquet Inspiration Gallery
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Browse public digital bouquets handcrafted by creators across the world. Tap to view their wax-sealed envelopes, read card details, or draw styling inspiration.
            </p>
          </div>

          {/* Filter & Search Dashboard */}
          <div className="p-5 rounded-2xl glass-panel border border-white/60 shadow-lg flex flex-col md:flex-row items-center gap-4 justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:max-w-sm">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sender, recipient, or message..."
                className="w-full text-xs sm:text-sm pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-rose-200 focus:outline-none transition-all"
              />
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto no-scrollbar py-1">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1 mr-2 flex-shrink-0">
                <Filter className="w-3.5 h-3.5" />
                <span>Theme:</span>
              </div>
              
              <button
                onClick={() => setActiveFilterTheme('all')}
                className={`py-1.5 px-3.5 rounded-lg text-xs font-medium border transition-all flex-shrink-0 ${
                  activeFilterTheme === 'all'
                    ? 'border-rose-500 bg-rose-500 text-white font-bold'
                    : 'border-slate-100 bg-white text-slate-600 hover:border-rose-200'
                }`}
              >
                All Themes
              </button>

              {THEMES.map(theme => (
                <button
                  key={theme.id}
                  onClick={() => setActiveFilterTheme(theme.id)}
                  className={`py-1.5 px-3.5 rounded-lg text-xs font-medium border transition-all flex-shrink-0 ${
                    activeFilterTheme === theme.id
                      ? 'border-rose-500 bg-rose-500 text-white font-bold'
                      : 'border-slate-100 bg-white text-slate-600 hover:border-rose-200'
                  }`}
                >
                  {theme.name}
                </button>
              ))}
            </div>

          </div>

          {/* GALLERY CARDS GRID */}
          <AnimatePresence mode="popLayout">
            {filteredBouquets.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBouquets.map((b) => {
                  const isLiked = !!likedBouquets[b.id];
                  const bouquetTheme = THEMES.find(t => t.id === b.theme_id) || THEMES[0];
                  
                  // Generate list of distinct emojis present in bouquet to preview
                  const flowerEmojis = b.flowers.map(f => {
                    const item = FLOWERS.find(fl => fl.id === f.flowerId);
                    return item ? item.emoji : '';
                  }).filter(Boolean);

                  const greeneryEmojis = b.greenery.map(g => {
                    const item = FLOWERS.find(fl => fl.id === g.greeneryId);
                    return item ? item.emoji : '';
                  }).filter(Boolean);

                  const allEmojis = [...new Set([...flowerEmojis, ...greeneryEmojis])].slice(0, 5);

                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      key={b.id}
                      className="group rounded-3xl glass-panel border border-white/60 shadow-md hover:shadow-xl hover:border-rose-100/50 transition-all duration-300 flex flex-col justify-between overflow-hidden h-96 relative bg-white/70"
                    >
                      {/* Subtle theme background gradient preview inside card header */}
                      <div className={`h-24 bg-gradient-to-tr ${bouquetTheme.gradientCss} opacity-30 flex items-center justify-center border-b border-rose-50/50 relative overflow-hidden`}>
                        <span className="text-4xl transform group-hover:scale-110 duration-500 ease-out select-none">💐</span>
                      </div>

                      {/* Card Content details */}
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        
                        <div className="space-y-2">
                          {/* Salutations header */}
                          <div className="flex justify-between items-start gap-2">
                            <h3 className="text-xs font-bold text-slate-800 font-serif leading-snug">
                              {b.sender_name} <span className="font-sans font-normal text-slate-400">gifted</span> {b.recipient_name}
                            </h3>
                            <span className="text-[9px] font-bold text-rose-500/80 bg-rose-50 px-2 py-0.5 border border-rose-100 rounded-full uppercase tracking-wider flex-shrink-0">
                              {b.card_style}
                            </span>
                          </div>

                          {/* Message snippet */}
                          <p className="text-[11px] text-slate-500 leading-relaxed font-sans line-clamp-3 italic">
                            &quot;{b.message}&quot;
                          </p>
                        </div>

                        {/* List of flower emojis inside */}
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mr-1">Contains:</span>
                          <div className="flex -space-x-1.5 overflow-hidden">
                            {allEmojis.map((em, i) => (
                              <span 
                                key={i} 
                                className="inline-block text-base bg-white border border-slate-50 rounded-full w-6.5 h-6.5 flex items-center justify-center shadow-sm select-none"
                              >
                                {em}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Stats & Actions */}
                        <div className="flex items-center justify-between pt-4 border-t border-rose-50/50 text-[10px] sm:text-xs">
                          <div className="flex items-center gap-3 text-slate-400 font-semibold">
                            {/* View count */}
                            <span className="flex items-center gap-1">
                              <Eye className="w-3.5 h-3.5" />
                              {b.views_count}
                            </span>
                            {/* Like button toggle */}
                            <button
                              onClick={(e) => handleLike(b.id, e)}
                              className={`flex items-center gap-1 transition-colors hover:text-rose-500 ${
                                isLiked ? 'text-rose-500 font-bold' : ''
                              }`}
                            >
                              <Heart className={`w-3.5 h-3.5 transition-transform active:scale-120 ${
                                isLiked ? 'fill-rose-500 text-rose-500 animate-pulse' : ''
                              }`} />
                              {b.likes_count}
                            </button>
                          </div>

                          {/* Card reveal routing */}
                          <Link
                            href={`/bouquet/${b.id}`}
                            className="text-[10px] font-bold text-rose-600 hover:text-rose-700 flex items-center gap-0.5 group/lnk"
                          >
                            Open Gift
                            <ArrowRight className="w-3 h-3 group-hover/lnk:translate-x-0.5 transition-transform" />
                          </Link>
                        </div>

                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              // Empty search/filter results
              <div className="w-full max-w-md mx-auto p-12 bg-white/70 border border-rose-100 rounded-3xl text-center space-y-4 animate-in zoom-in-95 duration-300">
                <span className="text-6xl">🥀</span>
                <h3 className="text-lg font-serif font-bold text-slate-800">No Bouquets Found</h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                  There are no public bouquets matching your search query or theme filters. Try another query or clear filters to refresh.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilterTheme('all');
                  }}
                  className="py-2 px-4 rounded-xl border border-rose-200 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors flex items-center gap-1.5 mx-auto"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reset Filter Search
                </button>
              </div>
            )}
          </AnimatePresence>

        </div>
      </ThemeBackground>



    </div>
  );
}
