import React from 'react';
import type { MediaCard } from '@shared/types';
import { MapPin, Star, Heart } from 'lucide-react';
import styles from './Cards.module.css';

interface MapCardProps {
  card: MediaCard;
  onSave?: () => void;
}

export function MapCard({ card, onSave }: MapCardProps) {
  const handleTap = () => {
    if (card.lat && card.lng) {
      window.open(
        `https://www.google.com/maps/search/?api=1&query=${card.lat},${card.lng}`,
        '_blank',
        'noopener'
      );
    }
  };

  return (
    <div className={styles.card} onClick={handleTap} role="button" tabIndex={0}>
      <div className={styles.mapPreview}>
        <MapPin size={24} className={styles.mapPinIcon} />
        <span className={styles.mapLabel}>Voir sur la carte</span>
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardTitle}>{card.placeName}</div>
        <div className={styles.mapDetails}>
          <span className={styles.cardSubtitle}>{card.placeAddress}</span>
          {card.placeRating && (
            <span className={styles.rating}>
              <Star size={12} fill="var(--color-gold)" stroke="var(--color-gold)" />
              {card.placeRating}
            </span>
          )}
          {card.placePriceRange && (
            <span className={styles.price}>{card.placePriceRange}</span>
          )}
        </div>
      </div>
      <button
        className={styles.saveButton}
        onClick={(e) => { e.stopPropagation(); onSave?.(); }}
        aria-label="Sauvegarder"
      >
        <Heart size={16} />
      </button>
    </div>
  );
}
