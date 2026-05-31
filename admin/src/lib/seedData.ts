// Premium static catalog and configuration data for DigiBouquet

export interface Flower {
  id: string;
  name: string;
  category: 'flower' | 'greenery';
  meaning: string;
  symbolism: string;
  colorHex: string;
  price: number;
  emoji: string;
  svgType: 'rose' | 'lily' | 'tulip' | 'orchid' | 'sunflower' | 'daisy' | 'peony' | 'lavender' | 'eucalyptus' | 'fern' | 'willow' | 'leafy';
}

export interface CardStyle {
  id: string;
  name: string;
  styleClass: string;
  fontFamily: string;
  borderColor: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
  description: string;
}

export interface Theme {
  id: string;
  name: string;
  class_name: string;
  gradientCss: string;
  textColor: string;
  cardBg: string;
  petalColors: string[];
  particleCount: number;
  description: string;
}

export interface OccasionTemplate {
  id: string;
  name: string;
  description: string;
  recommendedFlowers: string[]; // ids of flowers
  messages: string[];
}

export const FLOWERS: Flower[] = [
  {
    id: 'rose-red',
    name: 'Red Rose',
    category: 'flower',
    meaning: 'Deep Love & Romance',
    symbolism: 'The ultimate symbol of passionate love, beauty, and deep respect.',
    colorHex: '#E11D48',
    price: 4.50,
    emoji: '🌹',
    svgType: 'rose'
  },
  {
    id: 'lily-white',
    name: 'White Lily',
    category: 'flower',
    meaning: 'Purity & Devotion',
    symbolism: 'Represents the innocence and rebirth of the soul, expressing profound respect.',
    colorHex: '#F3F4F6',
    price: 5.00,
    emoji: '⚜️',
    svgType: 'lily'
  },
  {
    id: 'tulip-pink',
    name: 'Pink Tulip',
    category: 'flower',
    meaning: 'Perfect Love & Happiness',
    symbolism: 'Conveys warm affection, caring thoughts, and wishes for pure joy.',
    colorHex: '#EC4899',
    price: 3.50,
    emoji: '🌷',
    svgType: 'tulip'
  },
  {
    id: 'orchid-purple',
    name: 'Purple Orchid',
    category: 'flower',
    meaning: 'Rare Beauty & Strength',
    symbolism: 'Stands for luxury, refinement, rare beauty, and resilient love.',
    colorHex: '#8B5CF6',
    price: 6.00,
    emoji: '🌸',
    svgType: 'orchid'
  },
  {
    id: 'sunflower-gold',
    name: 'Golden Sunflower',
    category: 'flower',
    meaning: 'Adoration & Loyalty',
    symbolism: 'Radiates positivity, long-lasting loyalty, warmth, and constant adoration.',
    colorHex: '#F59E0B',
    price: 4.00,
    emoji: '🌻',
    svgType: 'sunflower'
  },
  {
    id: 'daisy-white',
    name: 'Sweet Daisy',
    category: 'flower',
    meaning: 'Innocence & New Starts',
    symbolism: 'Symbolizes cheerful beginnings, pure thoughts, and true friendship.',
    colorHex: '#F9FAFB',
    price: 3.00,
    emoji: '🌼',
    svgType: 'daisy'
  },
  {
    id: 'peony-blush',
    name: 'Blush Peony',
    category: 'flower',
    meaning: 'Prosperity & Romance',
    symbolism: 'A harbinger of good fortune, a happy marriage, honor, and deep compassion.',
    colorHex: '#FDA4AF',
    price: 5.50,
    emoji: '🌺',
    svgType: 'peony'
  },
  {
    id: 'lavender-purple',
    name: 'French Lavender',
    category: 'flower',
    meaning: 'Peace, Calm & Devotion',
    symbolism: 'Signifies serenity, grace, soothing silence, and everlasting devotion.',
    colorHex: '#A78BFA',
    price: 3.20,
    emoji: '🪻',
    svgType: 'lavender'
  },
  // GREENERY
  {
    id: 'eucalyptus-sage',
    name: 'Eucalyptus',
    category: 'greenery',
    meaning: 'Healing & Protection',
    symbolism: 'Brings fresh energy, clarity, soothing healing, and structural protection.',
    colorHex: '#6B7280', // Slate/Sage
    price: 2.00,
    emoji: '🌿',
    svgType: 'eucalyptus'
  },
  {
    id: 'fern-green',
    name: 'Forest Fern',
    category: 'greenery',
    meaning: 'Sincerity & Magic',
    symbolism: 'Implies sincere devotion, mystery, magic, and adding beautiful texture.',
    colorHex: '#10B981',
    price: 1.80,
    emoji: '🌱',
    svgType: 'fern'
  },
  {
    id: 'willow-branches',
    name: 'Weeping Willow',
    category: 'greenery',
    meaning: 'Flexibility & Grace',
    symbolism: 'Stands for grace, balance, adapting to changes with soft resilience.',
    colorHex: '#059669',
    price: 2.20,
    emoji: '🌾',
    svgType: 'willow'
  },
  {
    id: 'leafy-twigs',
    name: 'Leafy Branches',
    category: 'greenery',
    meaning: 'Growth & Vitality',
    symbolism: 'Expresses fresh starts, organic expansion, and filling space with bright life.',
    colorHex: '#34D399',
    price: 1.50,
    emoji: '🍃',
    svgType: 'leafy'
  }
];

export const CARD_STYLES: CardStyle[] = [
  {
    id: 'classic',
    name: 'Classic Luxury',
    styleClass: 'font-serif border-double border-4 p-6',
    fontFamily: 'Playfair Display, serif',
    borderColor: '#D4AF37', // Gold
    bgColor: '#FAF9F6', // Off white
    textColor: '#1F2937',
    accentColor: '#D4AF37',
    description: 'Traditional styling with a double gold border and classic serif typography.'
  },
  {
    id: 'vintage',
    name: 'Rustic Vintage',
    styleClass: 'font-mono border border-amber-900/20 p-6 shadow-inner',
    fontFamily: 'Courier New, monospace',
    borderColor: '#78350F',
    bgColor: '#FDF6E2', // Parchment
    textColor: '#451A03',
    accentColor: '#B45309',
    description: 'A warm, aged-parchment background with a typing-machine typewriter font.'
  },
  {
    id: 'romantic',
    name: 'Soft Romance',
    styleClass: 'font-sans border border-pink-200 p-6 rounded-2xl shadow-sm',
    fontFamily: 'Inter, sans-serif',
    borderColor: '#FBCFE8', // Soft pink
    bgColor: '#FFF5F7',
    textColor: '#9D174D',
    accentColor: '#EC4899',
    description: 'An elegant presentation with soft rounded corners and blush hues.'
  },
  {
    id: 'modern',
    name: 'Minimalist Modern',
    styleClass: 'font-sans border-t-4 border-black p-6 tracking-tight',
    fontFamily: 'Inter, sans-serif',
    borderColor: '#000000',
    bgColor: '#FFFFFF',
    textColor: '#111111',
    accentColor: '#000000',
    description: 'Bold top-border design with crisp, ultra-clean modern typography.'
  },
  {
    id: 'watercolor',
    name: 'Ethereal Watercolor',
    styleClass: 'font-serif border border-teal-100 p-6 rounded-tr-3xl rounded-bl-3xl shadow-lg',
    fontFamily: 'Playfair Display, serif',
    borderColor: '#99F6E4',
    bgColor: '#F0FDFA', // Minty watercolor
    textColor: '#115E59',
    accentColor: '#0D9488',
    description: 'Soft flowing lines and a organic teal tint reminiscent of watercolor paper.'
  },
  {
    id: 'midnight',
    name: 'Midnight Gold',
    styleClass: 'font-serif border border-amber-400/50 p-6 rounded-lg',
    fontFamily: 'Playfair Display, serif',
    borderColor: '#FBBF24',
    bgColor: '#0F172A', // Midnight slate
    textColor: '#F8FAFC',
    accentColor: '#F59E0B',
    description: 'Deep velvet blue with high-contrast luxury gold typography and detailing.'
  }
];

export const THEMES: Theme[] = [
  {
    id: 'blush',
    name: 'Soft Blush',
    class_name: 'theme-blush',
    gradientCss: 'from-pink-50 via-rose-50 to-cream-100',
    textColor: 'text-rose-800',
    cardBg: 'bg-white/80',
    petalColors: ['#FFC0CB', '#FFB6C1', '#FFD1DC', '#FFF0F5'],
    particleCount: 25,
    description: 'A romantic atmosphere with delicate, floating pink petals.'
  },
  {
    id: 'lavender',
    name: 'Lavender Dream',
    class_name: 'theme-lavender',
    gradientCss: 'from-purple-50 via-indigo-50 to-purple-100',
    textColor: 'text-indigo-900',
    cardBg: 'bg-white/85',
    petalColors: ['#E6E6FA', '#DCD0FF', '#C3B1E1', '#BDB5D5'],
    particleCount: 20,
    description: 'A calm, serene environment with floating purple lavender petals.'
  },
  {
    id: 'golden',
    name: 'Golden Hour',
    class_name: 'theme-golden',
    gradientCss: 'from-amber-50 via-orange-50 to-yellow-100',
    textColor: 'text-amber-900',
    cardBg: 'bg-white/80',
    petalColors: ['#FCD34D', '#FDE68A', '#FEF3C7', '#FFFBEB'],
    particleCount: 30,
    description: 'A warm, radiant atmosphere with floating sparks of golden pollen.'
  },
  {
    id: 'cherry',
    name: 'Cherry Blossom',
    class_name: 'theme-cherry',
    gradientCss: 'from-rose-50 via-pink-100 to-white',
    textColor: 'text-pink-800',
    cardBg: 'bg-white/90',
    petalColors: ['#FFB7C5', '#FFA6C9', '#FFC0CB', '#FFD1DC'],
    particleCount: 35,
    description: 'A vibrant spring sky with beautiful drifting cherry blossom petals.'
  },
  {
    id: 'midnight',
    name: 'Midnight Garden',
    class_name: 'theme-midnight',
    gradientCss: 'from-slate-950 via-blue-950 to-slate-900',
    textColor: 'text-slate-200',
    cardBg: 'bg-slate-900/90 border border-slate-800',
    petalColors: ['#60A5FA', '#818CF8', '#C084FC', '#F472B6'],
    particleCount: 40,
    description: 'A deep velvet night studded with glowing celestial spores.'
  },
  {
    id: 'ocean',
    name: 'Ocean Breeze',
    class_name: 'theme-ocean',
    gradientCss: 'from-teal-50 via-emerald-50 to-cyan-100',
    textColor: 'text-emerald-950',
    cardBg: 'bg-white/80',
    petalColors: ['#A7F3D0', '#6EE7B7', '#A5F3FC', '#CFFAFE'],
    particleCount: 20,
    description: 'A fresh, crisp atmosphere filled with soft floating sage leaves.'
  }
];

export const OCCASION_TEMPLATES: OccasionTemplate[] = [
  {
    id: 'birthday',
    name: 'Birthday',
    description: 'Celebrate their special day with warm, joyful, and radiant energy.',
    recommendedFlowers: ['sunflower-gold', 'tulip-pink', 'daisy-white'],
    messages: [
      "May your day be painted with the brightest colors of joy, and your year ahead be as beautiful and unique as this custom bouquet. Happy Birthday!",
      "Sending you a garden of happiness and a basket of love. Wishing the happiest of birthdays to someone who brightens every single room they step into!",
      "Just like flowers, may you bloom beautifully in this new year of your life. Have an amazing, sweet, and unforgettable birthday!"
    ]
  },
  {
    id: 'anniversary',
    name: 'Anniversary',
    description: 'Express deep, long-standing commitment, passion, and shared love.',
    recommendedFlowers: ['rose-red', 'peony-blush', 'orchid-purple'],
    messages: [
      "Every single day with you feels like walking through a garden in full bloom. Happy Anniversary to the love of my life, my constant partner and best friend.",
      "Years pass, but my love for you only grows deeper, stronger, and more beautiful. Here's to us, and to the endless blooms yet to come.",
      "To the one who makes my heart skip a beat and my life so much richer. Thank you for another year of shared dreams and beautiful memories."
    ]
  },
  {
    id: 'love',
    name: 'Love & Romance',
    description: 'Declare your deepest feelings, adoration, and sweet affection.',
    recommendedFlowers: ['rose-red', 'peony-blush', 'tulip-pink'],
    messages: [
      "I constructed this digital bouquet with flowers symbolizing deep adoration, warm thoughts, and prosperity. You are my absolute world.",
      "Words often fail, so I let these flowers speak the language of my heart. I love you, now and forever, in every way possible.",
      "You are the sunshine that makes my soul bloom. Sending you these digital blooms to remind you of my love today and every day."
    ]
  },
  {
    id: 'thank_you',
    name: 'Thank You',
    description: 'Show deep gratitude, sincere appreciation, and kind thankfulness.',
    recommendedFlowers: ['daisy-white', 'lavender-purple', 'eucalyptus-sage'],
    messages: [
      "I am incredibly grateful for your kindness, support, and friendship. Sending these flowers as a small token of my massive appreciation!",
      "Thank you for being the wonderful person you are. Your presence in my life is a gift I cherish every day. You're amazing!",
      "For your constant support, your big heart, and your endless warmth—thank you. These calming lavender and sincere daisies are for you."
    ]
  },
  {
    id: 'get_well',
    name: 'Get Well Soon',
    description: 'Send healing thoughts, calming vibes, and supportive wishes.',
    recommendedFlowers: ['lavender-purple', 'eucalyptus-sage', 'daisy-white'],
    messages: [
      "Sending you soothing lavender and healing eucalyptus for a quick, comfortable recovery. Take all the time you need to rest and heal.",
      "Hoping these digital blooms bring a little sunshine and cheerful comfort to your room. Wishing you strength, rest, and a speedy return to health!",
      "Thinking of you and sending warm, gentle hugs. May you feel stronger and brighter with each passing day. Get well soon!"
    ]
  },
  {
    id: 'congratulations',
    name: 'Congratulations',
    description: 'Celebrate achievements, job promotions, graduations, or fresh starts.',
    recommendedFlowers: ['sunflower-gold', 'peony-blush', 'leafy-twigs'],
    messages: [
      "You did it! Your hard work, dedication, and talent have paid off beautifully. So proud of you and wishing you endless success in your next chapter!",
      "Congratulations on this massive achievement! May this victory be the first of many beautiful milestones in your life's journey.",
      "This is your moment to shine! Toasting to your success, your growth, and the exciting new adventures that lie ahead of you."
    ]
  },
  {
    id: 'apology',
    name: 'Apology',
    description: 'Convey sincere regret, healing wishes, and request forgiveness.',
    recommendedFlowers: ['lily-white', 'lavender-purple', 'fern-green'],
    messages: [
      "I am deeply sorry for my words and actions. I send these white lilies for purity and lavender for peace, hoping we can heal and start anew.",
      "Please accept these flowers as a symbol of my sincere regret. I value our connection more than words can say, and I hope you can forgive me.",
      "I wish I could take back the pain I caused. Sending you peace, understanding, and my deepest, most heartfelt apologies."
    ]
  }
];
