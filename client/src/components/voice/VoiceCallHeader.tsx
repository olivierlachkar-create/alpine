import React from 'react';
import { PhoneOff } from 'lucide-react';
import styles from './VoiceCallHeader.module.css';

interface VoiceCallHeaderProps {
  duration: string;
  onEndCall: () => void;
  onRoseTap: () => void;
}

export function VoiceCallHeader({ duration, onEndCall, onRoseTap }: VoiceCallHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.aurora} />
      <div className={styles.content}>
        {/* Faceless silhouette */}
        <div className={styles.silhouette}>
          <svg viewBox="0 0 120 120" className={styles.silhouetteSvg}>
            <circle cx="60" cy="40" r="22" fill="currentColor" opacity="0.5" />
            <ellipse cx="60" cy="110" rx="40" ry="35" fill="currentColor" opacity="0.5" />
          </svg>
        </div>
        <div className={styles.callInfo}>
          <span className={styles.name}>Margot</span>
          <span className={styles.duration}>{duration}</span>
        </div>
        <div className={styles.actions}>
          <button className={styles.roseButton} onClick={onRoseTap} aria-label="Offrir une rose">
            🌹
          </button>
          <button className={styles.hangupButton} onClick={onEndCall} aria-label="Raccrocher">
            <PhoneOff size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
