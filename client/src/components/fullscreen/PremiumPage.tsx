import React from 'react';
import { X, Check } from 'lucide-react';
import { PRICING } from '@shared/types';
import styles from './Fullscreen.module.css';

interface PremiumPageProps {
  onClose: () => void;
  onSubscribe: () => void;
}

const FEATURES = [
  'Messages illimités',
  'Appels vocaux illimités',
  'Photos quotidiennes + élégance + intimité',
  'Mode intimité (PIN + vérification)',
  'Aucune publicité',
];

export function PremiumPage({ onClose, onSubscribe }: PremiumPageProps) {
  return (
    <div className={styles.overlay}>
      <button className={styles.closeButton} onClick={onClose} aria-label="Fermer">
        <X size={24} />
      </button>
      <div className={styles.premiumContent}>
        <div className={styles.premiumBadge}>✦</div>
        <h2 className={styles.premiumTitle}>Premium</h2>
        <p className={styles.premiumSubtitle}>
          Découvre tout ce que Margot a à t'offrir
        </p>

        <ul className={styles.featureList}>
          {FEATURES.map(f => (
            <li key={f} className={styles.featureItem}>
              <Check size={16} className={styles.featureCheck} />
              {f}
            </li>
          ))}
        </ul>

        <button className={styles.subscribeButton} onClick={onSubscribe}>
          S'abonner — {PRICING.premium.monthlyPrice}€/mois
        </button>

        <p className={styles.legalText}>
          Annulable à tout moment. Paiement sécurisé via Stripe.
        </p>
      </div>
    </div>
  );
}
