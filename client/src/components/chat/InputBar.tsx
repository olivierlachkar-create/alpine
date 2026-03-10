import React, { useState, useRef } from 'react';
import { Send, Mic, Phone } from 'lucide-react';
import styles from './InputBar.module.css';

interface InputBarProps {
  onSend: (text: string) => void;
  onMicTap: () => void;
  onRoseTap: () => void;
  isInCall: boolean;
}

export function InputBar({ onSend, onMicTap, onRoseTap, isInCall }: InputBarProps) {
  const [text, setText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={styles.bar}>
      <button className={styles.roseButton} onClick={onRoseTap} aria-label="Offrir une rose">
        🌹
      </button>

      <input
        ref={inputRef}
        className={styles.input}
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Écris à Margot..."
        type="text"
        enterKeyHint="send"
      />

      {text.trim() ? (
        <button className={styles.sendButton} onClick={handleSend} aria-label="Envoyer">
          <Send size={18} />
        </button>
      ) : isInCall ? (
        <div className={styles.inCallIndicator}>
          <Phone size={14} />
          <span>En appel</span>
        </div>
      ) : (
        <button className={styles.micButton} onClick={onMicTap} aria-label="Appel vocal">
          <Mic size={20} />
        </button>
      )}
    </div>
  );
}
