import { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { HomePage } from './pages/HomePage';
import { ChatPage } from './pages/ChatPage';
import { ExplorePage } from './pages/ExplorePage';
import { SettingsPage } from './pages/SettingsPage';
import { useConversations, useSettings } from './hooks/useApp';
import { DEFAULT_MODEL } from './data/models';
import { StreamingPage } from './pages/StreamingPage';

function AetherApp() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const {
    conversations,
    activeConversation,
    activeId,
    setActiveId,
    isLoading,
    createConversation,
    deleteConversation,
    sendMessage,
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

  const handleSelectModel = useCallback((modelId: string) => {
    updateSettings({ model: modelId });
  }, [updateSettings]);

  const pageTitle =
    location.pathname === '/welcome' ? undefined :
    location.pathname === '/explore' ? 'Explore models' :
    location.pathname === '/settings' ? 'Settings' :
    activeConversation?.title || 'New conversation';

  return (
    <div className="flex h-screen bg-ink-950 overflow-hidden">
      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        conversations={conversations}
        activeId={activeId}
        onSelectConversation={handleSelectConversation}
        onNewChat={handleNewChat}
        onDeleteConversation={deleteConversation}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          currentModel={currentModel}
          onModelChange={handleSelectModel}
          title={pageTitle}
        />

        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col min-h-0"
          >
            <Routes location={location}>
              <Route path="/welcome" element={<HomePage />} />
              <Route path="/chat" element={
                <ChatPage
                  conversation={activeConversation}
                  isLoading={isLoading}
                  onSend={handleSend}
                  onNewChat={handleNewChat}
                />
              } />
              <Route path="/chat/:id" element={
                <ChatPage
                  conversation={conversations.find(c => c.id === activeId) || null}
                  isLoading={isLoading}
                  onSend={handleSend}
                  onNewChat={handleNewChat}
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
                  onUpdate={updateSettings}
                  onReset={resetSettings}
                />
              } />
            </Routes>
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}

function AppContent() {
  const location = useLocation();
  return location.pathname === '/' ? <StreamingPage /> : <AetherApp />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
