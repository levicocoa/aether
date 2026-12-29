import { useState, useCallback, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { TopBar } from './components/layout/TopBar';
import { MenuOverlay } from './components/layout/MenuOverlay';
import { CommandPalette } from './components/layout/CommandPalette';
import { IntroScreen } from './components/intro/IntroScreen';
import { ToastProvider, useToast } from './components/ui/Toast';
import { HomePage } from './pages/HomePage';
import { ChatPage } from './pages/ChatPage';
import { ExplorePage } from './pages/ExplorePage';
import { SettingsPage } from './pages/SettingsPage';
import { useConversations, useSettings } from './hooks/useApp';
import { DEFAULT_MODEL } from './data/models';
import { generateMockResponse } from './utils/mockAI';

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { toast } = useToast();

  const {
    conversations,
    activeConversation,
    activeId,
    setActiveId,
    isLoading,
    createConversation,
    deleteConversation,
    sendMessage,
    addMessage,
  } = useConversations();

  const { settings, updateSettings, resetSettings } = useSettings();

  const currentModel = settings.model || DEFAULT_MODEL.id;

  const handleNewChat = useCallback(() => {
    const conv = createConversation(currentModel);
    navigate(`/chat/${conv.id}`);
  }, [createConversation, currentModel, navigate]);

  const handleSelectConversation = useCallback((id: string) => {
    setActiveId(id);
    navigate(`/chat/${id}`);
  }, [setActiveId, navigate]);

  const handleSend = useCallback(async (content: string) => {
    let convId = activeId;
    if (!convId) {
      const conv = createConversation(currentModel);
      convId = conv.id;
      navigate(`/chat/${conv.id}`);
    }
    await sendMessage(convId, content, currentModel);
  }, [activeId, createConversation, currentModel, navigate, sendMessage]);

  const handleRegenerate = useCallback(async (messageId: string) => {
    if (!activeId || !activeConversation) return;
    const msgIndex = activeConversation.messages.findIndex(m => m.id === messageId);
    if (msgIndex <= 0) return;
    const userMsg = activeConversation.messages[msgIndex - 1];
    if (userMsg.role !== 'user') return;

    const response = generateMockResponse(userMsg.content);
    addMessage(activeId, { role: 'assistant', content: response, model: currentModel });
    toast('Response regenerated', 'info');
  }, [activeId, activeConversation, currentModel, addMessage, toast]);

  const handleDeleteConversation = useCallback((id: string) => {
    deleteConversation(id);
    toast('Conversation deleted', 'info');
  }, [deleteConversation, toast]);

  const handleSelectModel = useCallback((modelId: string) => {
    updateSettings({ model: modelId });
    toast('Model changed', 'info');
  }, [updateSettings, toast]);

  const handleUpdateSettings = useCallback((updates: any) => {
    updateSettings(updates);
  }, [updateSettings]);

  const handleResetSettings = useCallback(() => {
    resetSettings();
    toast('Settings reset', 'info');
  }, [resetSettings, toast]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setPaletteOpen(true);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
        e.preventDefault();
        handleNewChat();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNewChat]);

  const pageTitle =
    location.pathname === '/' ? undefined :
    location.pathname === '/explore' ? 'Explore models' :
    location.pathname === '/settings' ? 'Settings' :
    activeConversation?.title || 'New conversation';

  return (
    <>
      <AnimatePresence>
        {!introDone && <IntroScreen onComplete={() => setIntroDone(true)} />}
      </AnimatePresence>

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        conversations={conversations}
        onSelectConversation={handleSelectConversation}
        onNewChat={handleNewChat}
      />

      <MenuOverlay
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        conversations={conversations}
        activeId={activeId}
        onSelectConversation={handleSelectConversation}
        onNewChat={handleNewChat}
        onDeleteConversation={handleDeleteConversation}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <div className="flex flex-col h-screen bg-ink-950 overflow-hidden">
        <TopBar
          onMenuClick={() => setMenuOpen(true)}
          currentModel={currentModel}
          onModelChange={handleSelectModel}
          title={pageTitle}
        />

        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 flex flex-col min-h-0 overflow-hidden"
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/chat" element={
                <ChatPage
                  conversation={activeConversation}
                  isLoading={isLoading}
                  onSend={handleSend}
                  onNewChat={handleNewChat}
                  onRegenerate={handleRegenerate}
                />
              } />
              <Route path="/chat/:id" element={
                <ChatPage
                  conversation={conversations.find(c => c.id === activeId) || null}
                  isLoading={isLoading}
                  onSend={handleSend}
                  onNewChat={handleNewChat}
                  onRegenerate={handleRegenerate}
                />
              } />
              <Route path="/explore" element={
                <ExplorePage
                  currentModel={currentModel}
                  onSelectModel={handleSelectModel}
                />
              } />
              <Route path="/settings" element={
                <SettingsPage
                  settings={settings}
                  onUpdate={handleUpdateSettings}
                  onReset={handleResetSettings}
                />
              } />
            </Routes>
          </motion.main>
        </AnimatePresence>
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </BrowserRouter>
  );
}
