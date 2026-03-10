import { useState, useCallback } from 'react';
import type { User, SavedMemory, MediaCard } from '@shared/types';

const DEFAULT_USER: User = {
  id: 'demo-user',
  name: 'Utilisateur',
  isPremium: false,
  rosesBalance: 5,
  dailyMessagesUsed: 0,
  dailyMessageLimit: 20,
  city: 'Marseille',
  weather: 'Ensoleillé',
  temperature: 22,
};

export function useUser() {
  const [user, setUser] = useState<User>(DEFAULT_USER);
  const [savedMemories, setSavedMemories] = useState<SavedMemory[]>([]);

  const offerRose = useCallback(() => {
    setUser(prev => ({ ...prev, rosesBalance: prev.rosesBalance + 1 }));
  }, []);

  const saveMemory = useCallback((type: SavedMemory['type'], content: MediaCard) => {
    setSavedMemories(prev => [
      ...prev,
      { id: crypto.randomUUID(), type, content, savedAt: Date.now() },
    ]);
  }, []);

  const upgradeToPremium = useCallback(() => {
    setUser(prev => ({ ...prev, isPremium: true, dailyMessageLimit: Infinity }));
  }, []);

  return { user, offerRose, savedMemories, saveMemory, upgradeToPremium };
}
