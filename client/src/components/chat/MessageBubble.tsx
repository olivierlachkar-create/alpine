import React from 'react';
import type { Message } from '@shared/types';
import { stripMediaTags } from '../../utils/mediaParser';
import { YouTubeCard } from './cards/YouTubeCard';
import { MapCard } from './cards/MapCard';
import { PhotoCard } from './cards/PhotoCard';
import { LinkCard } from './cards/LinkCard';
import styles from './MessageBubble.module.css';

interface MessageBubbleProps {
  message: Message;
  onPhotoTap?: (imageUrl: string) => void;
  onSaveMemory?: (type: 'photo' | 'restaurant' | 'music', card: any) => void;
}

export function MessageBubble({ message, onPhotoTap, onSaveMemory }: MessageBubbleProps) {
  const isUser = message.role === 'user';
  const plainText = message.mediaCards ? stripMediaTags(message.content) : message.content;

  return (
    <div className={`${styles.wrapper} ${isUser ? styles.user : styles.assistant}`}>
      {plainText && (
        <div className={`${styles.bubble} ${isUser ? styles.bubbleUser : styles.bubbleMargot}`}>
          {plainText}
        </div>
      )}

      {message.mediaCards?.map((card, i) => {
        switch (card.type) {
          case 'youtube':
            return (
              <YouTubeCard
                key={i}
                card={card}
                onSave={() => onSaveMemory?.('music', card)}
              />
            );
          case 'map':
            return (
              <MapCard
                key={i}
                card={card}
                onSave={() => onSaveMemory?.('restaurant', card)}
              />
            );
          case 'photo_margot':
          case 'photo_premium':
          case 'image':
            return (
              <PhotoCard
                key={i}
                card={card}
                onTap={() => card.imageUrl && onPhotoTap?.(card.imageUrl)}
                onSave={() => onSaveMemory?.('photo', card)}
              />
            );
          case 'link':
            return <LinkCard key={i} card={card} />;
          default:
            return null;
        }
      })}

      {message.mediaCards?.some(c => c.comment) && (
        <div className={styles.mediaComment}>
          {message.mediaCards.find(c => c.comment)?.comment}
        </div>
      )}
    </div>
  );
}
