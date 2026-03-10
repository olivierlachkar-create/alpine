// LOVUP Shared Types

export interface User {
  id: string;
  name: string;
  isPremium: boolean;
  rosesBalance: number;
  dailyMessagesUsed: number;
  dailyMessageLimit: number;
  city: string;
  weather?: string;
  temperature?: number;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  mediaCards?: MediaCard[];
}

export type MediaCardType = 'youtube' | 'map' | 'image' | 'link' | 'photo_margot' | 'photo_premium';

export interface MediaCard {
  type: MediaCardType;
  // YouTube
  videoId?: string;
  videoTitle?: string;
  videoArtist?: string;
  thumbnailUrl?: string;
  // Map / Restaurant
  placeName?: string;
  placeAddress?: string;
  placeRating?: number;
  placePriceRange?: string;
  placePhotoUrl?: string;
  lat?: number;
  lng?: number;
  // Image / Photo
  imageUrl?: string;
  imageAlt?: string;
  isPremium?: boolean;
  // Link
  linkUrl?: string;
  linkTitle?: string;
  linkDescription?: string;
  linkDomain?: string;
  linkFavicon?: string;
  // Common
  comment?: string;
}

export interface SavedMemory {
  id: string;
  type: 'photo' | 'restaurant' | 'music' | 'note';
  content: MediaCard;
  savedAt: number;
}

export type SubscriptionTier = 'free' | 'premium';

export interface PricingConfig {
  premium: {
    monthlyPrice: number;
    currency: string;
  };
  free: {
    dailyMessages: number;
    weeklyPhotos: number;
    adsPerDay: number;
  };
  premiumFeatures: {
    unlimitedMessages: boolean;
    unlimitedVoiceCalls: boolean;
    dailyPhotos: number;
    intimacyMode: boolean;
    noAds: boolean;
  };
}

export const PRICING: PricingConfig = {
  premium: {
    monthlyPrice: 14.99,
    currency: 'EUR',
  },
  free: {
    dailyMessages: 20,
    weeklyPhotos: 2,
    adsPerDay: 3,
  },
  premiumFeatures: {
    unlimitedMessages: true,
    unlimitedVoiceCalls: true,
    dailyPhotos: 1,
    intimacyMode: true,
    noAds: true,
  },
};

// Media tag patterns used by the backend
export const MEDIA_TAG_PATTERNS = {
  youtube: /\[YOUTUBE:([^\]]+)\]/g,
  map: /\[MAP:([^\]]+)\]/g,
  image: /\[IMAGE:([^\]]+)\]/g,
  link: /\[LINK:([^\]]+)\]/g,
} as const;
