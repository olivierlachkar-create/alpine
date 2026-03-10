import React from 'react';
import { X } from 'lucide-react';
import styles from './Fullscreen.module.css';

interface PhotoViewerProps {
  imageUrl: string;
  onClose: () => void;
}

export function PhotoViewer({ imageUrl, onClose }: PhotoViewerProps) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <button className={styles.closeButton} onClick={onClose} aria-label="Fermer">
        <X size={24} />
      </button>
      <div className={styles.photoContainer} onClick={e => e.stopPropagation()}>
        <div className={styles.photoPlaceholder}>
          <span>{imageUrl.split('/').pop()}</span>
        </div>
      </div>
    </div>
  );
}
