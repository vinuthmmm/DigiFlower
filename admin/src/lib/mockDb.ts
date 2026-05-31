import { FLOWERS, THEMES, CARD_STYLES } from './seedData';

export interface SavedBouquet {
  id: string;
  sender_name: string;
  recipient_name: string;
  message: string;
  card_style: string;
  theme_id: string;
  flowers: { flowerId: string; quantity: number }[];
  greenery: { greeneryId: string; quantity: number }[];
  is_public: boolean;
  likes_count: number;
  views_count: number;
  created_at: string;
}

const STORAGE_KEY_BOUQUETS = 'digibouquet_bouquets';
const STORAGE_KEY_LIKED = 'digibouquet_liked_ids';

// Default initial bouquets to seed the public gallery beautifully
const SEED_BOUQUETS: SavedBouquet[] = [
  {
    id: 'seed-anniversary-luxury',
    sender_name: 'Alexander',
    recipient_name: 'Seraphina',
    message: 'Every single day with you feels like walking through a garden in full bloom. Happy 5th Anniversary to the love of my life, my constant partner and best friend. Thank you for making my life rich, romantic, and endlessly beautiful.',
    card_style: 'midnight',
    theme_id: 'midnight',
    flowers: [
      { flowerId: 'rose-red', quantity: 5 },
      { flowerId: 'peony-blush', quantity: 3 },
      { flowerId: 'orchid-purple', quantity: 2 }
    ],
    greenery: [
      { greeneryId: 'eucalyptus-sage', quantity: 2 },
      { greeneryId: 'willow-branches', quantity: 1 }
    ],
    is_public: true,
    likes_count: 142,
    views_count: 849,
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() // 3 days ago
  },
  {
    id: 'seed-birthday-joy',
    sender_name: 'Evelyn',
    recipient_name: 'Genevieve',
    message: 'May your day be painted with the brightest colors of joy, and your year ahead be as beautiful and unique as this custom bouquet. You radiate warmth and absolute sunshine. Happy Birthday!',
    card_style: 'watercolor',
    theme_id: 'golden',
    flowers: [
      { flowerId: 'sunflower-gold', quantity: 4 },
      { flowerId: 'daisy-white', quantity: 6 },
      { flowerId: 'tulip-pink', quantity: 3 }
    ],
    greenery: [
      { greeneryId: 'leafy-twigs', quantity: 3 },
      { greeneryId: 'fern-green', quantity: 2 }
    ],
    is_public: true,
    likes_count: 89,
    views_count: 512,
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() // 1 day ago
  },
  {
    id: 'seed-getwell-peace',
    sender_name: 'Arthur',
    recipient_name: 'Florence',
    message: 'Sending you calming French lavender and healing eucalyptus for a quick, comfortable recovery. Take all the time you need to rest, breathe, and gather your strength. Thinking of you constantly!',
    card_style: 'romantic',
    theme_id: 'lavender',
    flowers: [
      { flowerId: 'lavender-purple', quantity: 8 },
      { flowerId: 'lily-white', quantity: 2 }
    ],
    greenery: [
      { greeneryId: 'eucalyptus-sage', quantity: 4 }
    ],
    is_public: true,
    likes_count: 34,
    views_count: 201,
    created_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() // 12 hours ago
  }
];

// Helper to initialize local storage
const initializeDB = (): SavedBouquet[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY_BOUQUETS);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY_BOUQUETS, JSON.stringify(SEED_BOUQUETS));
    return SEED_BOUQUETS;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    localStorage.setItem(STORAGE_KEY_BOUQUETS, JSON.stringify(SEED_BOUQUETS));
    return SEED_BOUQUETS;
  }
};

export const mockDb = {
  // Get all bouquets (admin view / query)
  getAll: (): SavedBouquet[] => {
    return initializeDB();
  },

  // Get all public bouquets for gallery
  getPublic: (): SavedBouquet[] => {
    return initializeDB().filter(b => b.is_public);
  },

  // Get a single bouquet by ID
  getById: (id: string): SavedBouquet | null => {
    const bouquets = initializeDB();
    const found = bouquets.find(b => b.id === id);
    return found || null;
  },

  // Insert a new bouquet
  create: (bouquet: Omit<SavedBouquet, 'id' | 'likes_count' | 'views_count' | 'created_at'>): SavedBouquet => {
    const bouquets = initializeDB();
    const newBouquet: SavedBouquet = {
      ...bouquet,
      id: crypto.randomUUID ? crypto.randomUUID() : 'bqt-' + Math.random().toString(36).substring(2, 11),
      likes_count: 0,
      views_count: 0,
      created_at: new Date().toISOString()
    };
    bouquets.unshift(newBouquet); // Add to the top
    localStorage.setItem(STORAGE_KEY_BOUQUETS, JSON.stringify(bouquets));
    return newBouquet;
  },

  // Update a bouquet
  update: (id: string, updates: Partial<SavedBouquet>): SavedBouquet | null => {
    const bouquets = initializeDB();
    const index = bouquets.findIndex(b => b.id === id);
    if (index === -1) return null;

    const updated = { ...bouquets[index], ...updates };
    bouquets[index] = updated;
    localStorage.setItem(STORAGE_KEY_BOUQUETS, JSON.stringify(bouquets));
    return updated;
  },

  // Delete a bouquet
  delete: (id: string): boolean => {
    const bouquets = initializeDB();
    const filtered = bouquets.filter(b => b.id !== id);
    if (filtered.length === bouquets.length) return false;
    localStorage.setItem(STORAGE_KEY_BOUQUETS, JSON.stringify(filtered));
    return true;
  },

  // Increment views
  incrementViews: (id: string): void => {
    const bouquets = initializeDB();
    const index = bouquets.findIndex(b => b.id === id);
    if (index !== -1) {
      bouquets[index].views_count += 1;
      localStorage.setItem(STORAGE_KEY_BOUQUETS, JSON.stringify(bouquets));
    }
  },

  // Toggle like (returns true if liked, false if unliked)
  toggleLike: (id: string, userId: string = 'guest-user'): { liked: boolean; count: number } => {
    const bouquets = initializeDB();
    const index = bouquets.findIndex(b => b.id === id);
    if (index === -1) return { liked: false, count: 0 };

    if (typeof window === 'undefined') return { liked: false, count: bouquets[index].likes_count };

    const likedIdsStr = localStorage.getItem(STORAGE_KEY_LIKED) || '[]';
    let likedIds: string[] = [];
    try {
      likedIds = JSON.parse(likedIdsStr);
    } catch {
      likedIds = [];
    }

    const likeKey = `${id}-${userId}`;
    const alreadyLiked = likedIds.includes(likeKey);
    let liked = false;

    if (alreadyLiked) {
      // Unlike
      likedIds = likedIds.filter(k => k !== likeKey);
      bouquets[index].likes_count = Math.max(0, bouquets[index].likes_count - 1);
      liked = false;
    } else {
      // Like
      likedIds.push(likeKey);
      bouquets[index].likes_count += 1;
      liked = true;
    }

    localStorage.setItem(STORAGE_KEY_LIKED, JSON.stringify(likedIds));
    localStorage.setItem(STORAGE_KEY_BOUQUETS, JSON.stringify(bouquets));

    return { liked, count: bouquets[index].likes_count };
  },

  // Check if a specific bouquet is liked by a user
  isLiked: (id: string, userId: string = 'guest-user'): boolean => {
    if (typeof window === 'undefined') return false;
    const likedIdsStr = localStorage.getItem(STORAGE_KEY_LIKED) || '[]';
    try {
      const likedIds: string[] = JSON.parse(likedIdsStr);
      return likedIds.includes(`${id}-${userId}`);
    } catch {
      return false;
    }
  },

  // Get administrative / usage stats
  getStats: () => {
    const bouquets = initializeDB();
    const totalBouquets = bouquets.length;
    const totalViews = bouquets.reduce((acc, curr) => acc + curr.views_count, 0);
    const totalLikes = bouquets.reduce((acc, curr) => acc + curr.likes_count, 0);

    // Track flower usages
    const flowerPopularity: Record<string, number> = {};
    const themeUsage: Record<string, number> = {};
    const cardStyleUsage: Record<string, number> = {};

    bouquets.forEach(b => {
      // Flower usages
      b.flowers.forEach(f => {
        flowerPopularity[f.flowerId] = (flowerPopularity[f.flowerId] || 0) + f.quantity;
      });
      b.greenery.forEach(g => {
        flowerPopularity[g.greeneryId] = (flowerPopularity[g.greeneryId] || 0) + g.quantity;
      });

      // Themes
      themeUsage[b.theme_id] = (themeUsage[b.theme_id] || 0) + 1;

      // Card Styles
      cardStyleUsage[b.card_style] = (cardStyleUsage[b.card_style] || 0) + 1;
    });

    // Convert popularity maps to sorted arrays
    const popularFlowers = Object.entries(flowerPopularity)
      .map(([id, quantity]) => {
        const item = FLOWERS.find(f => f.id === id);
        return {
          id,
          name: item ? item.name : id,
          emoji: item ? item.emoji : '🌿',
          color: item ? item.colorHex : '#6B7280',
          quantity
        };
      })
      .sort((a, b) => b.quantity - a.quantity);

    const popularThemes = Object.entries(themeUsage)
      .map(([id, count]) => {
        const theme = THEMES.find(t => t.id === id);
        return { id, name: theme ? theme.name : id, count };
      })
      .sort((a, b) => b.count - a.count);

    const popularCards = Object.entries(cardStyleUsage)
      .map(([id, count]) => {
        const card = CARD_STYLES.find(c => c.id === id);
        return { id, name: card ? card.name : id, count };
      })
      .sort((a, b) => b.count - a.count);

    return {
      totalBouquets,
      totalViews,
      totalLikes,
      popularFlowers,
      popularThemes,
      popularCards
    };
  },

  // Reset database to seed data
  resetDB: (): void => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY_BOUQUETS, JSON.stringify(SEED_BOUQUETS));
      localStorage.removeItem(STORAGE_KEY_LIKED);
    }
  }
};
