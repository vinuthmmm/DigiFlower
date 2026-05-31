'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import confetti from 'canvas-confetti';
import { 
  Flower as FlowerIcon, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft, 
  Heart, 
  Edit3, 
  Grid, 
  Palette, 
  HelpCircle, 
  Check, 
  Lock, 
  Globe,
  Trash2
} from 'lucide-react';
import ThemeBackground from '../../components/ThemeBackground';
import LiveBouquetVisualizer from '../../components/LiveBouquetVisualizer';
import AIAssistantModal from '../../components/AIAssistantModal';
import { FLOWERS, CARD_STYLES, THEMES } from '../../lib/seedData';
import { mockDb } from '../../lib/mockDb';

export default function BouquetBuilder() {
  const router = useRouter();

  // Step wizard: 1-Flowers, 2-Greenery, 3-Card Style, 4-Message, 5-Theme/Finish
  const [activeStep, setActiveStep] = useState(1);
  
  // Custom states
  const [selectedFlowers, setSelectedFlowers] = useState<Record<string, number>>({});
  const [selectedGreenery, setSelectedGreenery] = useState<Record<string, number>>({});
  const [cardStyleId, setCardStyleId] = useState('classic');
  const [recipientName, setRecipientName] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [themeId, setThemeId] = useState('blush');
  const [isPublic, setIsPublic] = useState(true);

  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Character limit validation for messages
  const characterLimit = 400;

  // Filter flowers catalog
  const flowersCatalog = FLOWERS.filter(f => f.category === 'flower');
  const greeneryCatalog = FLOWERS.filter(f => f.category === 'greenery');

  const selectedFlowersList = Object.entries(selectedFlowers)
    .filter(([_, qty]) => qty > 0)
    .map(([id, qty]) => ({ flowerId: id, quantity: qty }));

  const selectedGreeneryList = Object.entries(selectedGreenery)
    .filter(([_, qty]) => qty > 0)
    .map(([id, qty]) => ({ greeneryId: id, quantity: qty }));

  const totalItemsCount = selectedFlowersList.reduce((acc, curr) => acc + curr.quantity, 0) +
                          selectedGreeneryList.reduce((acc, curr) => acc + curr.quantity, 0);

  // Helper increment/decrement counters
  const updateFlowerQty = (id: string, delta: number) => {
    setSelectedFlowers(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [id]: next };
    });
  };

  const updateGreeneryQty = (id: string, delta: number) => {
    setSelectedGreenery(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [id]: next };
    });
  };

  // AI Callback bindings
  const handleSelectAiMessage = (msg: string) => {
    setMessage(msg);
  };

  const handleApplyAiFlowers = (flowers: Record<string, number>, greenery: Record<string, number>) => {
    setSelectedFlowers(flowers);
    setSelectedGreenery(greenery);
  };

  // Inject popular emojis
  const injectEmoji = (emoji: string) => {
    if (message.length + emoji.length <= characterLimit) {
      setMessage(prev => prev + emoji);
    }
  };

  // Step validator
  const handleNextStep = () => {
    if (activeStep === 1 && totalItemsCount === 0) {
      setValidationError('Please select at least one flower to build your bouquet!');
      return;
    }
    setValidationError('');
    setActiveStep(prev => Math.min(5, prev + 1));
  };

  const handlePrevStep = () => {
    setValidationError('');
    setActiveStep(prev => Math.max(1, prev - 1));
  };

  // Complete Bouquet Generation
  const handleGenerateBouquet = async () => {
    if (!senderName.trim()) {
      setValidationError("Please fill in the sender's name so they know who gifted it!");
      return;
    }
    if (!recipientName.trim()) {
      setValidationError("Please fill in the recipient's name to personalize the envelope!");
      return;
    }
    if (!message.trim()) {
      setValidationError("Please write a gentle, emotional message inside the card!");
      return;
    }

    setValidationError('');
    setIsSaving(true);

    try {
      // Create local DB record
      const saved = mockDb.create({
        sender_name: senderName.trim(),
        recipient_name: recipientName.trim(),
        message: message.trim(),
        card_style: cardStyleId,
        theme_id: themeId,
        flowers: selectedFlowersList,
        greenery: selectedGreeneryList,
        is_public: isPublic
      });

      // Play exquisite confetti explosion
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#f43f5e', '#ec4899', '#fbcfe8', '#ddd6fe', '#fffbeb']
      });

      // Route redirect after tiny delay
      setTimeout(() => {
        router.push(`/bouquet/${saved.id}`);
      }, 1200);

    } catch (e) {
      setValidationError('Something went wrong saving your bouquet. Please try again.');
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-rose-50/10">
      
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT SIDE: STEP BY STEP SETTINGS (8 Columns on desktop) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Sleek Step indicator breadcrumbs */}
            <div className="pt-2 pb-6 px-2">
              <div className="flex items-center justify-between relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-slate-200/50 -z-10 rounded-full" />
                <div 
                  className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-rose-500 -z-10 rounded-full transition-all duration-500 ease-out" 
                  style={{ width: `${((activeStep - 1) / 4) * 100}%` }}
                />
                {[
                  { num: 1, name: 'Flowers', icon: FlowerIcon },
                  { num: 2, name: 'Foliage', icon: Grid },
                  { num: 3, name: 'Envelope', icon: Palette },
                  { num: 4, name: 'Message', icon: Edit3 },
                  { num: 5, name: 'Theme', icon: Sparkles }
                ].map((s) => {
                  const isDone = activeStep > s.num;
                  const isCurrent = activeStep === s.num;
                  return (
                    <div key={s.num} className="flex flex-col items-center gap-2 relative group">
                      <button
                        onClick={() => s.num < activeStep && setActiveStep(s.num)}
                        disabled={s.num > activeStep}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm ${
                          isDone 
                            ? 'bg-rose-500 text-white hover:bg-rose-600 hover-lift cursor-pointer' 
                            : isCurrent 
                              ? 'bg-white text-rose-600 ring-4 ring-rose-100 font-bold border-2 border-rose-500' 
                              : 'bg-slate-50 text-slate-400 border-2 border-slate-200 cursor-not-allowed'
                        }`}
                      >
                        {isDone ? <Check className="w-5 h-5" /> : <s.icon className={`w-4 h-4 ${isCurrent ? 'animate-pulse-gentle' : ''}`} />}
                      </button>
                      <span className={`text-[10px] sm:text-xs tracking-wider uppercase absolute -bottom-6 whitespace-nowrap transition-colors duration-300 ${
                        isCurrent ? 'text-rose-600 font-bold' : isDone ? 'text-slate-600 font-semibold' : 'text-slate-400 font-medium'
                      }`}>
                        {s.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Form Validation error alert popup */}
            {validationError && (
              <div className="mt-8 p-4 glass-panel border border-rose-200 text-rose-700 rounded-2xl text-sm font-semibold animate-shake shadow-lg flex items-center gap-3">
                <span className="text-xl">⚠️</span> {validationError}
              </div>
            )}

            {/* STEP 1: CHOOSE FLOWERS PANEL */}
            {activeStep === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl sm:text-2xl font-serif font-semibold text-slate-800">
                      Choose Your Primary Flowers
                    </h2>
                    <button
                      onClick={() => setIsAiOpen(true)}
                      className="inline-flex items-center gap-1 py-1.5 px-3.5 bg-rose-50 hover:bg-rose-100 border border-rose-100 rounded-full text-xs font-semibold text-rose-600 transition-colors shadow-sm"
                    >
                      <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                      AI Assistant advice
                    </button>
                  </div>
                  <p className="text-xs text-slate-500">
                    Tap to add luxury blooms and read their traditional symbolism.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {flowersCatalog.map((flower) => {
                    const qty = selectedFlowers[flower.id] || 0;
                    return (
                      <div 
                        key={flower.id}
                        className={`p-4 rounded-2xl glass-panel border hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-4 ${
                          qty > 0 ? 'border-rose-300 ring-1 ring-rose-300/30' : 'border-rose-100/30'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div 
                              className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                              style={{ backgroundColor: `${flower.colorHex}15` }}
                            >
                              {flower.emoji}
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-slate-800">{flower.name}</h4>
                              <div className="text-[10px] font-serif text-rose-500 font-semibold italic mt-0.5">
                                {flower.meaning}
                              </div>
                            </div>
                          </div>
                        </div>

                        <p className="text-[10px] text-slate-500 leading-relaxed min-h-[32px]">
                          {flower.symbolism}
                        </p>

                        <div className="flex justify-between items-center pt-2 border-t border-rose-50/50">
                          <span className="text-xs font-bold text-slate-500">${flower.price.toFixed(2)} / stem</span>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateFlowerQty(flower.id, -1)}
                              disabled={qty === 0}
                              className={`w-6.5 h-6.5 rounded-lg border text-sm font-bold flex items-center justify-center transition-colors ${
                                qty > 0 
                                  ? 'border-rose-200 hover:bg-rose-50 text-rose-600' 
                                  : 'border-slate-100 text-slate-300 cursor-not-allowed'
                              }`}
                            >
                              −
                            </button>
                            <span className="text-xs font-bold text-slate-800 min-w-[14px] text-center">
                              {qty}
                            </span>
                            <button
                              onClick={() => updateFlowerQty(flower.id, 1)}
                              className="w-6.5 h-6.5 rounded-lg border border-rose-500 hover:bg-rose-500 hover:text-white text-rose-600 text-sm font-bold flex items-center justify-center transition-colors shadow-sm"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: CHOOSE GREENERY PANEL */}
            {activeStep === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-3 duration-300">
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-serif font-semibold text-slate-800">
                    Add Textural Green Foliage
                  </h2>
                  <p className="text-xs text-slate-500">
                    Foliage frames the blooms, adding structural complexity and organic balance.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {greeneryCatalog.map((green) => {
                    const qty = selectedGreenery[green.id] || 0;
                    return (
                      <div 
                        key={green.id}
                        className={`p-4 rounded-2xl glass-panel border hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-4 ${
                          qty > 0 ? 'border-rose-300 ring-1 ring-rose-300/30' : 'border-rose-100/30'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                            style={{ backgroundColor: `${green.colorHex}15` }}
                          >
                            {green.emoji}
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-800">{green.name}</h4>
                            <div className="text-[10px] font-serif text-emerald-600 font-semibold italic mt-0.5">
                              {green.meaning}
                            </div>
                          </div>
                        </div>

                        <p className="text-[10px] text-slate-500 leading-relaxed min-h-[32px]">
                          {green.symbolism}
                        </p>

                        <div className="flex justify-between items-center pt-2 border-t border-rose-50/50">
                          <span className="text-xs font-bold text-slate-500">${green.price.toFixed(2)} / stem</span>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateGreeneryQty(green.id, -1)}
                              disabled={qty === 0}
                              className={`w-6.5 h-6.5 rounded-lg border text-sm font-bold flex items-center justify-center transition-colors ${
                                qty > 0 
                                  ? 'border-rose-200 hover:bg-rose-50 text-rose-600' 
                                  : 'border-slate-100 text-slate-300 cursor-not-allowed'
                              }`}
                            >
                              −
                            </button>
                            <span className="text-xs font-bold text-slate-800 min-w-[14px] text-center">
                              {qty}
                            </span>
                            <button
                              onClick={() => updateGreeneryQty(green.id, 1)}
                              className="w-6.5 h-6.5 rounded-lg border border-rose-500 hover:bg-rose-500 hover:text-white text-rose-600 text-sm font-bold flex items-center justify-center transition-colors shadow-sm"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3: CHOOSE CARD STYLE PANEL */}
            {activeStep === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-3 duration-300">
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-serif font-semibold text-slate-800">
                    Select Your Card Style Template
                  </h2>
                  <p className="text-xs text-slate-500">
                    This determines the borders, backgrounds, and fonts inside the reveal envelope.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CARD_STYLES.map((card) => {
                    const isSelected = cardStyleId === card.id;
                    return (
                      <button
                        key={card.id}
                        onClick={() => setCardStyleId(card.id)}
                        className={`text-left p-5 rounded-2xl glass-panel border hover:shadow-md transition-all flex flex-col justify-between h-40 ${
                          isSelected 
                            ? 'border-rose-500 ring-2 ring-rose-500/20' 
                            : 'border-rose-100/30'
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-slate-800">{card.name}</span>
                            {isSelected && (
                              <span className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px]">
                                ✓
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                            {card.description}
                          </p>
                        </div>

                        {/* Visual typography outline preview snippet */}
                        <div 
                          className="w-full text-center py-2.5 rounded-lg border text-[9px] font-bold"
                          style={{
                            fontFamily: card.fontFamily,
                            borderColor: card.borderColor,
                            backgroundColor: card.bgColor,
                            color: card.textColor
                          }}
                        >
                          Elegant Typo & Gold Foil
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 4: WRITE GREETING MESSAGE PANEL */}
            {activeStep === 4 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-3 duration-300">
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <h2 className="text-xl sm:text-2xl font-serif font-semibold text-slate-800">
                      Write an Emotional Card Message
                    </h2>
                    <p className="text-xs text-slate-500">
                      Take your time. A beautiful digital bouquet is best paired with heartfelt words.
                    </p>
                  </div>
                  
                  <button
                    onClick={() => setIsAiOpen(true)}
                    className="inline-flex items-center gap-1 py-1.5 px-3.5 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-xs font-semibold shadow-md transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    AI Writer Helper
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Sender & Recipient names */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-2">Recipient Name</label>
                      <input
                        type="text"
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        placeholder="e.g. Florence"
                        className="w-full text-sm p-4 glass-input focus:ring-0 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-2">Sender Name</label>
                      <input
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="e.g. Arthur"
                        className="w-full text-sm p-4 glass-input focus:ring-0 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Card Message TextArea */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center ml-2 mr-2">
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Personal Message</label>
                      <span className={`text-[10px] font-bold tracking-wider ${
                        message.length > characterLimit * 0.9 ? 'text-rose-600' : 'text-slate-400'
                      }`}>
                        {message.length} / {characterLimit} chars
                      </span>
                    </div>
                    <textarea
                      value={message}
                      onChange={(e) => message.length < characterLimit && setMessage(e.target.value.slice(0, characterLimit))}
                      rows={5}
                      placeholder="Write your beautiful message here... Or tap the AI Writer button in the top right to generate a deeply emotional, bespoke message suited for any romantic, anniversary, or supportive occasion."
                      className="w-full text-sm p-5 glass-input focus:ring-0 focus:outline-none leading-relaxed font-serif"
                    />
                  </div>

                  {/* Emojis list panel */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Quick Emoji Injector</label>
                    <div className="flex gap-2 flex-wrap">
                      {['🌹', '❤️', '✨', '🌸', '🎉', '⚜️', '🌻', '🌼', '🪻', '🍃', '🕊️', '🧸'].map((em) => (
                        <button
                          key={em}
                          type="button"
                          onClick={() => injectEmoji(em)}
                          className="p-2 text-sm bg-white/60 border border-slate-100 hover:bg-rose-50 hover:border-rose-200 rounded-xl transition-all font-sans active:scale-90"
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* STEP 5: THEME SELECTOR & SUBMIT PANEL */}
            {activeStep === 5 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-3 duration-300">
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-serif font-semibold text-slate-800">
                    Ambient Background & Privacy Settings
                  </h2>
                  <p className="text-xs text-slate-500">
                    Choose the backdrop environment and configure public listing permissions.
                  </p>
                </div>

                {/* Themes Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {THEMES.map((theme) => {
                    const isSelected = themeId === theme.id;
                    return (
                      <button
                        key={theme.id}
                        onClick={() => setThemeId(theme.id)}
                        className={`text-left p-4 rounded-2xl glass-panel border hover:shadow-md transition-all flex flex-col justify-between h-32 relative overflow-hidden ${
                          isSelected 
                            ? 'border-rose-500 ring-2 ring-rose-500/20' 
                            : 'border-rose-100/30'
                        }`}
                      >
                        {/* Tiny decorative background preview swatch */}
                        <div className={`absolute inset-0 bg-gradient-to-tr ${theme.gradientCss} opacity-20 pointer-events-none`} />

                        <div className="space-y-1 relative z-10">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-slate-800">{theme.name}</span>
                            {isSelected && (
                              <span className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px]">
                                ✓
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-500 leading-relaxed">
                            {theme.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <hr className="border-rose-100/50" />

                {/* Sharing / Public Gallery Toggle */}
                <div className="p-5 rounded-2xl border border-rose-100/50 bg-rose-50/10 flex items-start gap-4">
                  <input
                    type="checkbox"
                    id="public_toggle"
                    checked={isPublic}
                    onChange={(e) => setIsPublic(e.target.checked)}
                    className="w-5 h-5 mt-0.5 accent-rose-500 cursor-pointer"
                  />
                  <div className="space-y-1">
                    <label htmlFor="public_toggle" className="text-xs font-bold text-slate-800 cursor-pointer flex items-center gap-1">
                      {isPublic ? <Globe className="w-4 h-4 text-emerald-500" /> : <Lock className="w-4 h-4 text-amber-500" />}
                      Publish Bouquet to Public Gallery Feed
                    </label>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      If enabled, other users can browse, like, and draw inspiration from your custom arrangement in the platform public feeds. If disabled, it remains private and openable only by those holding your unique link.
                    </p>
                  </div>
                </div>

              </div>
            )}

            {/* STEP DIRECTION BUTTONS CONTROL */}
            <div className="pt-6 border-t border-rose-100/50 flex justify-between gap-4">
              <button
                onClick={handlePrevStep}
                disabled={activeStep === 1 || isSaving}
                className={`py-3 px-6 border rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  activeStep === 1 || isSaving
                    ? 'border-slate-100 text-slate-300 cursor-not-allowed bg-white/20'
                    : 'border-rose-200 hover:bg-rose-50 text-rose-600 bg-white'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous Step
              </button>

              {activeStep < 5 ? (
                <button
                  onClick={handleNextStep}
                  className="py-3 px-8 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-xl text-xs font-semibold shadow-md transition-all flex items-center gap-1.5 hover:shadow-rose-100"
                >
                  Next Step
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleGenerateBouquet}
                  disabled={isSaving}
                  className="py-3.5 px-10 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-lg transition-all flex items-center gap-1.5 disabled:bg-slate-300 disabled:cursor-not-allowed hover:shadow-rose-200"
                >
                  {isSaving ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Handcrafting Your Gift...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Generate and Seal Bouquet Card
                    </>
                  )}
                </button>
              )}
            </div>

          </div>

          {/* RIGHT SIDE: LIVE STICKY BOUQUET PREVIEW (4 Columns on desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6 perspective-1000">
            
            <div className="p-8 rounded-[2.5rem] glass-panel shadow-2xl relative overflow-hidden flex flex-col items-center border border-white/80 hover-lift">
              
              <div className="absolute top-0 right-0 w-40 h-40 bg-rose-200 rounded-full blur-3xl opacity-30 animate-pulse-gentle pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-300 rounded-full blur-3xl opacity-20 animate-float-orb pointer-events-none" />

              {/* Title preview badge */}
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-white/70 backdrop-blur-sm border border-rose-100/50 rounded-full text-[10px] font-bold text-rose-600 uppercase tracking-widest mb-6 shadow-sm">
                <FlowerIcon className="w-3.5 h-3.5" />
                <span>Live Designer Workspace</span>
              </div>

              {/* Live Canvas Stacking engine */}
              <div className="w-full aspect-square bg-white/40 backdrop-blur-md rounded-2xl border border-white shadow-inner overflow-hidden flex items-center justify-center p-2 relative">
                <LiveBouquetVisualizer 
                  selectedFlowers={selectedFlowersList} 
                  selectedGreenery={selectedGreeneryList} 
                  themeId={themeId} 
                  cardStyleId={cardStyleId}
                />
              </div>

              {/* Live Card overlay brief view snippet */}
              <div className="w-full mt-5 border-t border-rose-50/50 pt-4 text-center font-serif text-slate-800">
                <h3 className="text-sm font-bold truncate">
                  {recipientName ? `To: ${recipientName}` : 'To: Recipient Name'}
                </h3>
                <p className="text-[10px] text-slate-400 font-sans tracking-wide mt-0.5 uppercase">
                  {senderName ? `From: ${senderName}` : 'From: Sender Name'}
                </p>
                {message && (
                  <p className="text-[11px] text-slate-600 leading-relaxed font-sans max-h-[42px] overflow-hidden text-ellipsis line-clamp-2 mt-2 italic px-4">
                    &quot;{message}&quot;
                  </p>
                )}
              </div>

            </div>

            {/* Custom catalog statistics helper card */}
            <div className="p-4 rounded-2xl bg-white/40 border border-rose-100/20 text-[10px] sm:text-xs text-slate-500 space-y-2">
              <div className="flex justify-between font-bold text-slate-700">
                <span>Selected Items Summary</span>
                <span>{totalItemsCount} Stems</span>
              </div>
              <div className="flex justify-between border-t border-rose-50/50 pt-1.5">
                <span>Flowers count:</span>
                <span>{selectedFlowersList.reduce((acc, curr) => acc + curr.quantity, 0)}</span>
              </div>
              <div className="flex justify-between">
                <span>Green foliage count:</span>
                <span>{selectedGreeneryList.reduce((acc, curr) => acc + curr.quantity, 0)}</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Floating AI assistant Modal dialogue */}
      <AIAssistantModal
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
        onSelectMessage={handleSelectAiMessage}
        onApplyFlowers={handleApplyAiFlowers}
      />

    </div>
  );
}
