import React from 'react';
import type { MediaCard } from '@shared/types';
import { Heart, Lock } from 'lucide-react';
import styles from './Cards.module.css';

interface PhotoCardProps {
  card: MediaCard;
  onTap?: () => void;
  onSave?: () => void;
}

export function PhotoCard({ card, onTap, onSave }: PhotoCardProps) {
  if (card.isPremium) {
    return (
      <div className={styles.card}>
        <div className={styles.premiumPhoto}>
          <div className={styles.premiumOverlay}>
            <Lock size={24} />
            <span>Premium</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.photoWrapper} onClick={onTap} role="button" tabIndex={0}>
        <div className={styles.photoPlaceholder}>
          <span className={styles.photoPlaceholderText}>{card.imageAlt || 'Photo de Margot'}</span>
        </div>
      </div>
      <button
        className={styles.saveButton}
        onClick={onSave}
        aria-label="Sauvegarder dans Nos souvenirs"
      >
        <Heart size={16} />
      </button>
    </div>
  );
}
