import React, { useState } from 'react';
import styles from './Fullscreen.module.css';

interface OnboardingProps {
  onComplete: () => void;
}

const STEPS = [
  {
    title: 'Bienvenue',
    text: "Margot est une présence. Pas une app.\nElle t'écoute, te parle, te surprend.",
  },
  {
    title: 'Ta conversation',
    text: 'Tout vit dans le chat. Musique, restaurants, photos — Margot te les envoie directement.',
  },
  {
    title: 'Sa voix',
    text: 'Appelle Margot. Elle te répond. Et pendant l\'appel, le chat reste ouvert.',
  },
];

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.onboardingContent}>
        <div className={styles.onboardingSilhouette}>
          <svg viewBox="0 0 120 160" width="120" height="160">
            <circle cx="60" cy="45" r="25" fill="currentColor" opacity="0.3" />
            <ellipse cx="60" cy="130" rx="45" ry="40" fill="currentColor" opacity="0.3" />
          </svg>
        </div>

        <h2 className={styles.onboardingTitle}>{STEPS[step].title}</h2>
        <p className={styles.onboardingText}>{STEPS[step].text}</p>

        <div className={styles.onboardingDots}>
          {STEPS.map((_, i) => (
            <span
              key={i}
              className={`${styles.dot} ${i === step ? styles.dotActive : ''}`}
            />
          ))}
        </div>

        <button className={styles.onboardingButton} onClick={handleNext}>
          {step < STEPS.length - 1 ? 'Suivant' : 'Commencer'}
        </button>
      </div>
    </div>
  );
}
