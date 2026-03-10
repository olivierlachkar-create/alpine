import React, { useEffect, useRef } from 'react';
import type { Message, MediaCard } from '@shared/types';
import { MessageBubble } from './MessageBubble';
import styles from './ChatMessages.module.css';

interface ChatMessagesProps {
  messages: Message[];
  isTyping: boolean;
  onPhotoTap?: (imageUrl: string) => void;
  onSaveMemory?: (type: 'photo' | 'restaurant' | 'music', card: MediaCard) => void;
}

export function ChatMessages({ messages, isTyping, onPhotoTap, onSaveMemory }: ChatMessagesProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className={styles.container}>
      {messages.map(msg => (
        <MessageBubble
          key={msg.id}
          message={msg}
          onPhotoTap={onPhotoTap}
          onSaveMemory={onSaveMemory}
        />
      ))}

      {isTyping && (
        <div className={styles.typingIndicator}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
