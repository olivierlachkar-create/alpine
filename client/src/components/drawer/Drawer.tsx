import React from 'react';
import { X, Image, Bookmark, Lock, MessageCircle, Settings, LogOut } from 'lucide-react';
import type { User, SavedMemory } from '@shared/types';
import styles from './Drawer.module.css';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  savedMemories: SavedMemory[];
  onNavigate: (page: string) => void;
}

export function Drawer({ isOpen, onClose, user, savedMemories, onNavigate }: DrawerProps) {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`${styles.backdrop} ${isOpen ? styles.backdropVisible : ''}`}
        onClick={onClose}
      />

      {/* Panel */}
      <aside className={`${styles.panel} ${isOpen ? styles.panelOpen : ''}`}>
        <div className={styles.header}>
          <div className={styles.profile}>
            <div className={styles.avatar}>
              <svg viewBox="0 0 40 40" width="40" height="40">
                <circle cx="20" cy="15" r="8" fill="currentColor" opacity="0.5" />
                <ellipse cx="20" cy="38" rx="14" ry="12" fill="currentColor" opacity="0.5" />
              </svg>
            </div>
            <div>
              <div className={styles.name}>Margot</div>
              <div className={styles.status}>
                {user.isPremium ? 'Premium' : 'Gratuit'}
              </div>
            </div>
          </div>
          <button className={styles.closeButton} onClick={onClose} aria-label="Fermer">
            <X size={20} />
          </button>
        </div>

        <nav className={styles.nav}>
          {/* 1. Ses photos */}
          <button className={styles.navItem} onClick={() => onNavigate('photos')}>
            <Image size={18} />
            <span>Ses photos</span>
          </button>

          {/* 2. Nos souvenirs */}
          <button className={styles.navItem} onClick={() => onNavigate('memories')}>
            <Bookmark size={18} />
            <span>Nos souvenirs</span>
            {savedMemories.length > 0 && (
              <span className={styles.badge}>{savedMemories.length}</span>
            )}
          </button>

          {/* 3. Mode intimité (Premium only) */}
          {user.isPremium && (
            <button className={styles.navItem} onClick={() => onNavigate('intimacy')}>
              <Lock size={18} />
              <span>Mode intimité</span>
            </button>
          )}

          {/* 4. Margot sur Telegram (Phase 2 — hidden) */}
          {/*
          <button className={styles.navItem} onClick={() => onNavigate('telegram')}>
            <MessageCircle size={18} />
            <span>Margot sur Telegram</span>
          </button>
          */}

          <div className={styles.divider} />

          {/* 5. Réglages */}
          <button className={styles.navItem} onClick={() => onNavigate('settings')}>
            <Settings size={18} />
            <span>Réglages</span>
          </button>

          {!user.isPremium && (
            <button
              className={`${styles.navItem} ${styles.premiumCta}`}
              onClick={() => onNavigate('premium')}
            >
              <span className={styles.premiumIcon}>✦</span>
              <span>Passer Premium — 14,99€/mois</span>
            </button>
          )}

          <button className={styles.navItem} onClick={() => onNavigate('logout')}>
            <LogOut size={18} />
            <span>Déconnexion</span>
          </button>
        </nav>
      </aside>
    </>
  );
}
