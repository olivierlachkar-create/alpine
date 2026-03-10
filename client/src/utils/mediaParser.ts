import type { MediaCard } from '@shared/types';

/**
 * Parse media tags from message content and return structured MediaCard objects.
 * Tags: [YOUTUBE:videoId|title|artist], [MAP:name|address|rating|price|lat|lng],
 *        [IMAGE:url|alt], [LINK:url|title|description|domain]
 */
export function parseMediaTags(content: string): MediaCard[] {
  const cards: MediaCard[] = [];

  // [YOUTUBE:videoId|title|artist]
  const ytRegex = /\[YOUTUBE:([^|\]]+)\|([^|\]]+)\|([^\]]+)\]/g;
  let match;
  while ((match = ytRegex.exec(content)) !== null) {
    cards.push({
      type: 'youtube',
      videoId: match[1],
      videoTitle: match[2],
      videoArtist: match[3],
      thumbnailUrl: `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg`,
    });
  }

  // [MAP:name|address|rating|price|lat|lng]
  const mapRegex = /\[MAP:([^|\]]+)\|([^|\]]+)\|([^|\]]+)\|([^|\]]+)\|([^|\]]+)\|([^\]]+)\]/g;
  while ((match = mapRegex.exec(content)) !== null) {
    cards.push({
      type: 'map',
      placeName: match[1],
      placeAddress: match[2],
      placeRating: parseFloat(match[3]),
      placePriceRange: match[4],
      lat: parseFloat(match[5]),
      lng: parseFloat(match[6]),
    });
  }

  // [IMAGE:url|alt]
  const imgRegex = /\[IMAGE:([^|\]]+)\|([^\]]+)\]/g;
  while ((match = imgRegex.exec(content)) !== null) {
    const url = match[1];
    const isPremium = url.includes('/premium/');
    cards.push({
      type: isPremium ? 'photo_premium' : url.includes('/characters/') ? 'photo_margot' : 'image',
      imageUrl: url,
      imageAlt: match[2],
      isPremium,
    });
  }

  // [LINK:url|title|description|domain]
  const linkRegex = /\[LINK:([^|\]]+)\|([^|\]]+)\|([^|\]]+)\|([^\]]+)\]/g;
  while ((match = linkRegex.exec(content)) !== null) {
    cards.push({
      type: 'link',
      linkUrl: match[1],
      linkTitle: match[2],
      linkDescription: match[3],
      linkDomain: match[4],
    });
  }

  return cards;
}

/**
 * Strip media tags from content to get plain text only.
 */
export function stripMediaTags(content: string): string {
  return content
    .replace(/\[YOUTUBE:[^\]]+\]/g, '')
    .replace(/\[MAP:[^\]]+\]/g, '')
    .replace(/\[IMAGE:[^\]]+\]/g, '')
    .replace(/\[LINK:[^\]]+\]/g, '')
    .trim();
}
