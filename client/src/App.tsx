import React, { useState, useCallback } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ChatHeader } from './components/header/ChatHeader';
import { ChatMessages } from './components/chat/ChatMessages';
import { InputBar } from './components/chat/InputBar';
import { VoiceCallHeader } from './components/voice/VoiceCallHeader';
import { Drawer } from './components/drawer/Drawer';
import { PhotoViewer } from './components/fullscreen/PhotoViewer';
import { PremiumPage } from './components/fullscreen/PremiumPage';
import { Onboarding } from './components/fullscreen/Onboarding';
import { useChat } from './hooks/useChat';
import { useUser } from './hooks/useUser';
import { useVoiceCall } from './hooks/useVoiceCall';
import { useDrawer } from './hooks/useDrawer';

function ChatScreen() {
  const { messages, isTyping, sendMessage } = useChat();
  const { user, offerRose, savedMemories, saveMemory, upgradeToPremium } = useUser();
  const { isInCall, formattedDuration, startCall, endCall } = useVoiceCall();
  const drawer = useDrawer();

  const [photoViewerUrl, setPhotoViewerUrl] = useState<string | null>(null);
  const [showPremium, setShowPremium] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(() => {
    return !localStorage.getItem('lovup_onboarded');
  });

  const handleRoseTap = useCallback(() => {
    offerRose();
    // In production: triggers buildRoseReceivedInjection via WebSocket
  }, [offerRose]);

  const handleDrawerNavigate = useCallback((page: string) => {
    drawer.close();
    switch (page) {
      case 'premium':
        setShowPremium(true);
        break;
      case 'photos':
      case 'memories':
      case 'settings':
        // These would navigate to sub-pages in a full implementation
        break;
      case 'logout':
        // Handle logout
        break;
    }
  }, [drawer]);

  const handleOnboardingComplete = useCallback(() => {
    localStorage.setItem('lovup_onboarded', '1');
    setShowOnboarding(false);
  }, []);

  return (
    <div className="app-container">
      {/* Couche 1 — Header */}
      <ChatHeader
        user={user}
        rosesBalance={user.rosesBalance}
        onAvatarTap={drawer.open}
        onRoseTap={handleRoseTap}
      />

      {/* Couche 1b — Voice Call Header (when in call) */}
      {isInCall && (
        <VoiceCallHeader
          duration={formattedDuration}
          onEndCall={endCall}
          onRoseTap={handleRoseTap}
        />
      )}

      {/* Couche 1 — Chat Messages */}
      <ChatMessages
        messages={messages}
        isTyping={isTyping}
        onPhotoTap={setPhotoViewerUrl}
        onSaveMemory={saveMemory}
      />

      {/* Couche 1 — Input Bar */}
      <InputBar
        onSend={sendMessage}
        onMicTap={startCall}
        onRoseTap={handleRoseTap}
        isInCall={isInCall}
      />

      {/* Couche 2 — Drawer */}
      <Drawer
        isOpen={drawer.isOpen}
        onClose={drawer.close}
        user={user}
        savedMemories={savedMemories}
        onNavigate={handleDrawerNavigate}
      />

      {/* Couche 3 — Fullscreen overlays */}
      {photoViewerUrl && (
        <PhotoViewer
          imageUrl={photoViewerUrl}
          onClose={() => setPhotoViewerUrl(null)}
        />
      )}

      {showPremium && (
        <PremiumPage
          onClose={() => setShowPremium(false)}
          onSubscribe={() => {
            upgradeToPremium();
            setShowPremium(false);
          }}
        />
      )}

      {showOnboarding && (
        <Onboarding onComplete={handleOnboardingComplete} />
      )}
    </div>
  );
}

export function App() {
  return (
    <Routes>
      {/* 6 routes maximum as per spec */}
      <Route path="/" element={<ChatScreen />} />
      <Route path="/premium" element={<ChatScreen />} />
      <Route path="/onboarding" element={<ChatScreen />} />
      {/* Redirects for removed routes */}
      <Route path="/gameboy" element={<Navigate to="/" replace />} />
      <Route path="/gallery" element={<Navigate to="/" replace />} />
      <Route path="/notes" element={<Navigate to="/" replace />} />
      <Route path="/store" element={<Navigate to="/" replace />} />
      <Route path="/shop" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
