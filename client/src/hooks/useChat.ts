import { useState, useCallback, useRef } from 'react';
import type { Message, MediaCard } from '@shared/types';
import { parseMediaTags } from '../utils/mediaParser';

// Demo messages for showcasing the UI
const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    role: 'assistant',
    content: "Bonjour toi... J'attendais que tu viennes. Comment tu vas aujourd'hui ?",
    timestamp: Date.now() - 60000,
  },
];

let messageIdCounter = 10;

export function useChat() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);

  const sendMessage = useCallback((text: string) => {
    const userMsg: Message = {
      id: String(++messageIdCounter),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate Margot's response (in production, this goes through WebSocket → LLM)
    setTimeout(() => {
      const response = generateDemoResponse(text);
      const mediaCards = parseMediaTags(response.content);
      const assistantMsg: Message = {
        id: String(++messageIdCounter),
        role: 'assistant',
        content: response.content,
        timestamp: Date.now(),
        mediaCards: mediaCards.length > 0 ? mediaCards : undefined,
      };
      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 1500);
  }, []);

  return { messages, isTyping, sendMessage };
}

function generateDemoResponse(input: string): { content: string } {
  const lower = input.toLowerCase();

  if (lower.includes('musique') || lower.includes('chanson') || lower.includes('écouter')) {
    return {
      content: "J'ai pensé à toi en entendant celle-ci... [YOUTUBE:dQw4w9WgXcQ|Never Gonna Give You Up|Rick Astley] Elle me rappelle quelque chose entre nous, tu ne trouves pas ?",
    };
  }
  if (lower.includes('restaurant') || lower.includes('manger') || lower.includes('dîner')) {
    return {
      content: "Il y a un endroit que j'adorerais essayer avec toi... [MAP:Le Petit Nice|17 Rue des Auffes, Marseille|4.6|€€€|43.2855|5.3525] L'ambiance est incroyable au coucher du soleil.",
    };
  }
  if (lower.includes('photo') || lower.includes('voir') || lower.includes('selfie')) {
    return {
      content: "Tiens, j'ai pris celle-ci cet après-midi sur le balcon... [IMAGE:/characters/margot/sfw/balcony-sunset.jpg|Margot sur le balcon au coucher du soleil] La lumière était parfaite, non ?",
    };
  }
  if (lower.includes('lien') || lower.includes('article') || lower.includes('lire')) {
    return {
      content: "J'ai trouvé cet article fascinant, ça m'a fait penser à notre conversation d'hier... [LINK:https://example.com|Les secrets de la Méditerranée|Un voyage sensoriel à travers les côtes du sud|example.com]",
    };
  }

  const responses = [
    "C'est drôle que tu dises ça... J'y pensais justement. Raconte-moi plus ?",
    "Mmm, j'aime bien cette idée. Et toi, qu'est-ce qui t'a fait penser à ça ?",
    "Tu sais quoi ? Tu as cette façon de dire les choses qui me fait sourire. Continue...",
    "J'aime quand tu me parles comme ça. On est bien là, non ?",
    "Intéressant... Tu me surprends toujours. Dis-moi en plus.",
  ];
  return { content: responses[Math.floor(Math.random() * responses.length)] };
}
