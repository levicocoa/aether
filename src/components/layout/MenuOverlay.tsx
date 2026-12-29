import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, MessageSquare, Compass, Settings, Plus, Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  conversations: { id: string; title: string }[];
  activeId: string | null;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  onDeleteConversation: (id: string) => void;
  onOpenPalette: () => void;
}

const navItems = [
  { path: '/', label: 'Home', icon: Sparkles, number: '01' },
  { path: '/chat', label: 'Chat', icon: MessageSquare, number: '02' },
  { path: '/explore', label: 'Explore', icon: Compass, number: '03' },
  { path: '/settings', label: 'Settings', icon: Settings, number: '04' },
];

export function MenuOverlay({
  isOpen,
  onClose,
  conversations,
  activeId,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
  onOpenPalette,
}: MenuOverlayProps) {
  const location = useLocation();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-ink-950 overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 md:px-12 h-20 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-copper/40 to-copper/10 border border-copper/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-copper-soft" />
                </div>
                <span className="serif-display text-2xl text-ink-100">Aether</span>
              </div>
              <button
                onClick={onClose}
                className="p-3 rounded-2xl text-ink-400 hover:text-ink-100 hover:bg-ink-800 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 px-6 md:px-12 py-8 max-w-4xl mx-auto w-full">
              {/* Search */}
              <button
                onClick={() => { onOpenPalette(); onClose(); }}
                className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl bg-ink-900 border border-ink-800 text-ink-500 hover:text-ink-300 hover:border-ink-700 transition-all mb-12"
              >
                <Search className="w-5 h-5" />
                <span className="flex-1 text-left">Search anything…</span>
                <kbd className="px-2 py-1 bg-ink-800 rounded-lg text-xs text-ink-500 font-mono">⌘K</kbd>
              </button>

              {/* New chat */}
              <button
                onClick={() => { onNewChat(); onClose(); }}
                className="w-full btn-primary flex items-center justify-center gap-2 py-4 mb-12"
              >
                <Plus className="w-5 h-5" />
                New conversation
              </button>

              {/* Navigation */}
              <nav className="space-y-2 mb-12">
                {navItems.map((item, i) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                    >
                      <Link
                        to={item.path}
                        onClick={onClose}
                        className={`group flex items-center gap-6 px-4 py-5 rounded-2xl transition-all duration-300 ${
                          isActive ? 'bg-ink-900' : 'hover:bg-ink-900/60'
                        }`}
                      >
                        <span className="text-xs font-mono text-ink-600 w-8">{item.number}</span>
                        <item.icon className={`w-5 h-5 ${isActive ? 'text-copper-soft' : 'text-ink-500 group-hover:text-ink-300'}`} />
                        <span className={`serif-display text-3xl md:text-4xl transition-colors ${
                          isActive ? 'text-ink-100' : 'text-ink-400 group-hover:text-ink-200'
                        }`}>
                          {item.label}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Recent conversations */}
              {conversations.length > 0 && (
                <div>
                  <div className="text-[10px] text-ink-600 uppercase tracking-[0.3em] mb-4 font-medium">
                    Recent conversations
                  </div>
                  <div className="space-y-1">
                    {conversations.slice(0, 5).map((conv, i) => (
                      <motion.div
                        key={conv.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + i * 0.05, duration: 0.4 }}
                        className={`group flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
                          activeId === conv.id && location.pathname === '/chat'
                            ? 'bg-ink-900'
                            : 'hover:bg-ink-900/60'
                        }`}
                        onClick={() => { onSelectConversation(conv.id); onClose(); }}
                      >
                        <MessageSquare className="w-4 h-4 text-ink-600 shrink-0" />
                        <span className="text-sm text-ink-400 group-hover:text-ink-200 truncate flex-1 transition-colors">
                          {conv.title}
                        </span>
                        <button
                          onClick={e => {
                            e.stopPropagation();
                            onDeleteConversation(conv.id);
                          }}
                          className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-ink-800 text-ink-600 hover:text-ink-400 transition-all"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
