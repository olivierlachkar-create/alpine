import React from 'react';
import type { User } from '@shared/types';
import styles from './ChatHeader.module.css';

interface ChatHeaderProps {
  user: User;
  rosesBalance: number;
  onAvatarTap: () => void;
  onRoseTap: () => void;
}

export function ChatHeader({ user, rosesBalance, onAvatarTap, onRoseTap }: ChatHeaderProps) {
  return (
    <header className={styles.header}>
      <button className={styles.avatarButton} onClick={onAvatarTap} aria-label="Ouvrir le menu">
        <div className={styles.avatar}>
          <svg viewBox="0 0 40 40" className={styles.avatarSvg}>
            <circle cx="20" cy="15" r="8" fill="currentColor" opacity="0.6" />
            <ellipse cx="20" cy="38" rx="14" ry="12" fill="currentColor" opacity="0.6" />
          </svg>
        </div>
        <span className={styles.name}>Margot</span>
      </button>

      <span className={styles.location}>
        {user.city} · {user.temperature}°
      </span>

      <button className={styles.roseCounter} onClick={onRoseTap} aria-label="Offrir une rose">
        <span className={styles.roseIcon}>🌹</span>
        <span className={styles.roseCount}>{rosesBalance}</span>
      </button>
    </header>
  );
}
