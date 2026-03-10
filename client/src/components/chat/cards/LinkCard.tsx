import React from 'react';
import type { MediaCard } from '@shared/types';
import { ExternalLink } from 'lucide-react';
import styles from './Cards.module.css';

interface LinkCardProps {
  card: MediaCard;
}

export function LinkCard({ card }: LinkCardProps) {
  const handleTap = () => {
    if (card.linkUrl) {
      window.open(card.linkUrl, '_blank', 'noopener');
    }
  };

  return (
    <div className={`${styles.card} ${styles.linkCard}`} onClick={handleTap} role="button" tabIndex={0}>
      <div className={styles.linkFavicon}>
        <ExternalLink size={16} />
      </div>
      <div className={styles.linkBody}>
        <div className={styles.cardTitle}>{card.linkTitle}</div>
        <div className={styles.cardSubtitle}>{card.linkDescription}</div>
        <div className={styles.linkDomain}>{card.linkDomain}</div>
      </div>
    </div>
  );
}
