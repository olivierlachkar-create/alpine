import React from 'react';
import type { MediaCard } from '@shared/types';
import { Heart } from 'lucide-react';
import styles from './Cards.module.css';

interface YouTubeCardProps {
  card: MediaCard;
  onSave?: () => void;
}

export function YouTubeCard({ card, onSave }: YouTubeCardProps) {
  const handleTap = () => {
    if (card.videoId) {
      window.open(`https://www.youtube.com/watch?v=${card.videoId}`, '_blank', 'noopener');
    }
  };

  return (
    <div className={styles.card} onClick={handleTap} role="button" tabIndex={0}>
      <div className={styles.youtubeThumbnail}>
        {card.thumbnailUrl && (
          <img src={card.thumbnailUrl} alt={card.videoTitle || ''} className={styles.thumbnailImg} />
        )}
        <div className={styles.playButton}>
          <svg viewBox="0 0 24 24" width="32" height="32" fill="white">
            <polygon points="8,5 20,12 8,19" />
          </svg>
        </div>
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardTitle}>{card.videoTitle}</div>
        <div className={styles.cardSubtitle}>{card.videoArtist}</div>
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
