'use client';

import React, { useState } from 'react';
import { Sparkles, MessageSquare, Heart, RefreshCw, X, Check, Info } from 'lucide-react';
import { OCCASION_TEMPLATES, FLOWERS } from '../lib/seedData';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMessage: (message: string) => void;
  onApplyFlowers: (flowers: Record<string, number>, greenery: Record<string, number>) => void;
}

export default function AIAssistantModal({
  isOpen,
  onClose,
  onSelectMessage,
  onApplyFlowers
}: AIAssistantModalProps) {
  const [activeTab, setActiveTab] = useState<'message' | 'flowers'>('message');
  const [selectedOccasion, setSelectedOccasion] = useState(OCCASION_TEMPLATES[0].id);
  const [recipientName, setRecipientName] = useState('');
  const [tone, setTone] = useState<'romantic' | 'poetic' | 'sincere' | 'cheerful'>('sincere');
  const [generatedMsg, setGeneratedMsg] = useState('');
  const [messageIndex, setMessageIndex] = useState(0);

  if (!isOpen) return null;

  const currentOccasionObj = OCCASION_TEMPLATES.find(o => o.id === selectedOccasion) || OCCASION_TEMPLATES[0];

  // AI copywriting generator
  const handleGenerateMessage = () => {
    // Determine tone adjustments
    const baseMessages = currentOccasionObj.messages;
    const templateMsg = baseMessages[messageIndex % baseMessages.length];
    
    let personalized = templateMsg;
    if (recipientName.trim().length > 0) {
      personalized = `Dearest ${recipientName.trim()},\n\n${templateMsg}`;
    }

    // Add tone micro-variants
    if (tone === 'romantic') {
      personalized += "\n\nYours completely and with all my heart.";
    } else if (tone === 'poetic') {
      personalized = `Like petals dancing in a soft wind...\n${personalized}`;
    } else if (tone === 'cheerful') {
      personalized += " ✨ Wishing you absolute smiles and endless sunshine! 🌟";
    }

    setGeneratedMsg(personalized);
  };

  const handleApplyMessage = () => {
    if (generatedMsg) {
      onSelectMessage(generatedMsg);
      onClose();
    }
  };

  const handleApplyCombination = () => {
    const flowersToSet: Record<string, number> = {};
    const greeneryToSet: Record<string, number> = {};

    currentOccasionObj.recommendedFlowers.forEach(flowerId => {
      const item = FLOWERS.find(f => f.id === flowerId);
      if (item) {
        if (item.category === 'flower') {
          // Give a nice organic default quantity (e.g. 3 or 4)
          flowersToSet[flowerId] = 3;
        } else {
          greeneryToSet[flowerId] = 2;
        }
      }
    });

    // Make sure to add at least 1-2 default greeneries for balance if not recommended
    if (Object.keys(greeneryToSet).length === 0) {
      greeneryToSet['eucalyptus-sage'] = 2;
    }

    onApplyFlowers(flowersToSet, greeneryToSet);
    onClose();
  };

  const cycleMessage = () => {
    setMessageIndex(prev => prev + 1);
    // Regenerate instantly with new base message
    setTimeout(() => {
      const nextIndex = messageIndex + 1;
      const baseMessages = currentOccasionObj.messages;
      const templateMsg = baseMessages[nextIndex % baseMessages.length];
      let personalized = templateMsg;
      if (recipientName.trim().length > 0) {
        personalized = `Dearest ${recipientName.trim()},\n\n${templateMsg}`;
      }
      if (tone === 'romantic') personalized += "\n\nYours completely and with all my heart.";
      else if (tone === 'poetic') personalized = `Like petals dancing in a soft wind...\n${personalized}`;
      else if (tone === 'cheerful') personalized += " ✨ Wishing you absolute smiles and endless sunshine! 🌟";
      setGeneratedMsg(personalized);
    }, 50);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark backdrop overlay */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl glass-panel shadow-2xl flex flex-col max-h-[85vh] animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="p-5 border-b border-rose-100 flex justify-between items-center bg-gradient-to-r from-pink-50/50 to-rose-50/50">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-rose-500 animate-pulse" />
            <h3 className="text-lg font-semibold font-serif text-slate-800">AI Bouquet Assistant</h3>
          </div>
          <button 
            onClick={onClose} 
            className="p-1 rounded-full hover:bg-rose-100 text-slate-400 hover:text-rose-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs switcher */}
        <div className="flex border-b border-rose-100 bg-white/40">
          <button
            onClick={() => setActiveTab('message')}
            className={`flex-1 py-3 text-center text-sm font-medium transition-colors flex items-center justify-center gap-1.5 border-b-2 ${
              activeTab === 'message' 
                ? 'border-rose-500 text-rose-600 bg-white/80' 
                : 'border-transparent text-slate-500 hover:text-rose-500 hover:bg-white/20'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Generate Messages
          </button>
          <button
            onClick={() => setActiveTab('flowers')}
            className={`flex-1 py-3 text-center text-sm font-medium transition-colors flex items-center justify-center gap-1.5 border-b-2 ${
              activeTab === 'flowers' 
                ? 'border-rose-500 text-rose-600 bg-white/80' 
                : 'border-transparent text-slate-500 hover:text-rose-500 hover:bg-white/20'
            }`}
          >
            <Heart className="w-4 h-4" />
            Signature Bouquets
          </button>
        </div>

        {/* Content Container (Scrollable) */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          
          {/* TAB 1: GENERATE MESSAGE CONTENT */}
          {activeTab === 'message' && (
            <div className="space-y-4">
              
              {/* Occasion Selection */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">For What Occasion?</label>
                <div className="grid grid-cols-3 gap-2">
                  {OCCASION_TEMPLATES.map((occ) => (
                    <button
                      key={occ.id}
                      onClick={() => {
                        setSelectedOccasion(occ.id);
                        setGeneratedMsg('');
                      }}
                      className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition-all ${
                        selectedOccasion === occ.id
                          ? 'border-rose-500 bg-rose-50/80 text-rose-700 font-semibold shadow-sm'
                          : 'border-slate-100 hover:border-rose-200 text-slate-600 hover:bg-rose-50/30'
                      }`}
                    >
                      {occ.name}
                    </button>
                  ))}
                </div>
              </div>

              <hr className="border-rose-100/50" />

              {/* Form Options */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500">Recipient Name</label>
                  <input
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="e.g. Florence"
                    className="w-full text-sm p-2 rounded-lg border border-slate-200 bg-white/60 focus:ring-2 focus:ring-rose-200 focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500">Tone</label>
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value as any)}
                    className="w-full text-sm p-2 rounded-lg border border-slate-200 bg-white/60 focus:ring-2 focus:ring-rose-200 focus:outline-none"
                  >
                    <option value="sincere">Sincere & Gentle</option>
                    <option value="romantic">Passionate & Sweet</option>
                    <option value="poetic">Artistic & Poetic</option>
                    <option value="cheerful">Bright & Joyful</option>
                  </select>
                </div>
              </div>

              {/* Generate Trigger */}
              <div className="flex gap-2">
                <button
                  onClick={handleGenerateMessage}
                  className="flex-1 py-2.5 px-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl text-sm font-semibold shadow-md hover:from-rose-600 hover:to-pink-600 transition-all flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  {generatedMsg ? 'Regenerate Message' : 'Draft Greeting Card'}
                </button>
              </div>

              {/* Message Display Panel */}
              {generatedMsg && (
                <div className="mt-4 p-4 rounded-xl border border-rose-100 bg-rose-50/20 space-y-3 relative group">
                  <div className="text-xs font-semibold text-rose-500 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Assistant Crafted Card Draft
                  </div>
                  <p className="text-sm text-slate-700 font-serif leading-relaxed whitespace-pre-line bg-white/60 p-3 rounded-lg border border-white">
                    {generatedMsg}
                  </p>
                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={cycleMessage}
                      className="py-1.5 px-3 rounded-lg border border-rose-200 bg-white text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors flex items-center gap-1"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Try Another Variation
                    </button>
                    <button
                      onClick={handleApplyMessage}
                      className="py-1.5 px-3 bg-rose-600 text-white text-xs font-semibold rounded-lg hover:bg-rose-700 transition-all flex items-center gap-1 shadow-sm"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Apply to Builder
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: FLOWER RECOMMENDATION CONTENT WITH SIGNATURE PRESETS */}
          {activeTab === 'flowers' && (
            <div className="space-y-6">
              
              <div className="p-4 bg-rose-50/30 rounded-xl border border-rose-100/50 space-y-1">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                  Signature Florist Designs
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Select a pre-designed, professional florist recipe meticulously balanced for the visualizer.
                </p>
              </div>

              {/* Signature Recipes Grid */}
              <div className="space-y-4">
                {[
                  {
                    id: 'romantic-classic',
                    name: 'The Red Elegance Dome',
                    description: 'A luxurious, tightly packed dome of crimson roses and blush peonies framed by deep green forest ferns and fanning golden pampas plumes. Pure romance.',
                    flowers: { 'rose-red': 20, 'peony-blush': 12 },
                    greenery: { 'fern-green': 4, 'willow-branches': 4, 'eucalyptus-sage': 3 },
                    accent: 'text-rose-600 bg-rose-50 border-rose-100',
                    tags: ['Romantic', 'Lush']
                  },
                  {
                    id: 'wildflower-pastels',
                    name: 'Spring Wildflower Pastels',
                    description: 'An organic, dense mixture of sweet white daisies, pink tulips, and calm lavender stalks, fanning out into soft twigs. Cheerful and radiant.',
                    flowers: { 'daisy-white': 14, 'tulip-pink': 10, 'lavender-purple': 8 },
                    greenery: { 'leafy-twigs': 4, 'willow-branches': 4, 'eucalyptus-sage': 3 },
                    accent: 'text-pink-600 bg-pink-50 border-pink-100',
                    tags: ['Pastels', 'Fresh']
                  },
                  {
                    id: 'sunset-blush',
                    name: 'Ethereal Sunset Blush',
                    description: 'A highly sophisticated florist arrangement blending large blush peonies, royal purple orchids, and white lilies. Framed in rich green foliage.',
                    flowers: { 'peony-blush': 16, 'orchid-purple': 8, 'lily-white': 8 },
                    greenery: { 'fern-green': 4, 'willow-branches': 4, 'eucalyptus-sage': 3 },
                    accent: 'text-purple-600 bg-purple-50 border-purple-100',
                    tags: ['Luxe', 'Modern']
                  },
                  {
                    id: 'fields-radiance',
                    name: 'Golden Fields Radiance',
                    description: 'A vibrant, sun-drenched grand collection of golden sunflowers and cheerful daisies. Backed by leafy branches and tall golden wheat grass plumes.',
                    flowers: { 'sunflower-gold': 14, 'daisy-white': 18 },
                    greenery: { 'leafy-twigs': 4, 'willow-branches': 4, 'fern-green': 3 },
                    accent: 'text-amber-600 bg-amber-50 border-amber-100',
                    tags: ['Joyful', 'Grand']
                  }
                ].map((preset) => (
                  <div 
                    key={preset.id}
                    className="p-5 rounded-2xl border border-slate-100 bg-white/70 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                  >
                    <div>
                      {/* Name & Tags */}
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="text-xs font-bold text-slate-800">{preset.name}</h4>
                        <div className="flex gap-1 flex-wrap">
                          {preset.tags.map(t => (
                            <span key={t} className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/50">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <p className="text-[10px] text-slate-500 leading-relaxed mt-2">
                        {preset.description}
                      </p>

                      {/* Stems Recipe */}
                      <div className="mt-3.5 p-2.5 rounded-xl bg-slate-50 border border-slate-100/50 flex flex-wrap gap-2 items-center">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mr-1">Recipe:</span>
                        {Object.entries({ ...preset.flowers, ...preset.greenery }).map(([stemId, qty]) => {
                          const item = FLOWERS.find(f => f.id === stemId);
                          if (!item) return null;
                          return (
                            <div key={stemId} className="inline-flex items-center gap-1 py-0.5 px-2 rounded-lg bg-white border border-slate-100 text-[10px] font-medium text-slate-700">
                              <span>{item.emoji}</span>
                              <span className="font-bold">{qty}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        onApplyFlowers(preset.flowers as unknown as Record<string, number>, preset.greenery as unknown as Record<string, number>);
                        onClose();
                      }}
                      className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all flex items-center justify-center gap-1.5 active:scale-95"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Build Signature Bouquet
                    </button>
                  </div>
                ))}
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
