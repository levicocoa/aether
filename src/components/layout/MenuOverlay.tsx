import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageSquare, Plus, Search } from 'lucide-react';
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
  { path: '/', label: 'home', cmd: 'cd ~' },
  { path: '/chat', label: 'chat', cmd: 'cd ./chat' },
  { path: '/explore', label: 'models', cmd: 'ls ./models' },
  { path: '/settings', label: 'settings', cmd: 'vi ./config' },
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
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-ink-950 overflow-y-auto scanlines"
          >
            <div className="flex items-center justify-between px-4 md:px-6 h-14 border-b border-ink-800/60">
              <div className="flex items-center gap-2">
                <span className="font-mono text-amber text-lg">$</span>
                <span className="font-mono text-ink-100">aether</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-ink-400 hover:text-ink-100 hover:bg-ink-800 transition-all font-mono text-sm"
              >
                [esc]
              </button>
            </div>

            <div className="max-w-2xl mx-auto px-4 md:px-6 py-8 font-mono">
              {/* Search */}
              <button
                onClick={() => { onOpenPalette(); onClose(); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-ink-900 border border-ink-800 text-ink-500 hover:text-ink-300 hover:border-ink-700 transition-all mb-6 text-sm"
              >
                <Search className="w-4 h-4" />
                <span className="flex-1 text-left">search...</span>
                <kbd className="px-1.5 py-0.5 bg-ink-800 rounded text-[10px] text-ink-500">⌘K</kbd>
              </button>

              {/* New chat */}
              <button
                onClick={() => { onNewChat(); onClose(); }}
                className="w-full btn-primary flex items-center justify-center gap-2 mb-8"
              >
                <Plus className="w-4 h-4" />
                new_conversation
              </button>

              {/* Navigation */}
              <nav className="space-y-1 mb-8">
                {navItems.map((item, i) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.05, duration: 0.3 }}
                    >
                      <Link
                        to={item.path}
                        onClick={onClose}
                        className={`group flex items-center gap-4 px-3 py-3 rounded-lg transition-all ${
                          isActive ? 'bg-ink-900' : 'hover:bg-ink-900/60'
                        }`}
                      >
                        <span className="text-amber/40 text-sm w-6">{String(i + 1).padStart(2, '0')}</span>
                        <div>
                          <div className={`text-sm ${isActive ? 'text-amber' : 'text-ink-300 group-hover:text-ink-100'}`}>
                            {item.cmd}
                          </div>
                          <div className="text-ink-600 text-xs">{item.label}</div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Recent */}
              {conversations.length > 0 && (
                <div>
                  <div className="label mb-3">// recent</div>
                  <div className="space-y-1">
                    {conversations.slice(0, 5).map((conv, i) => (
                      <motion.div
                        key={conv.id}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.04, duration: 0.3 }}
                        className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all text-sm ${
                          activeId === conv.id && location.pathname === '/chat'
                            ? 'bg-ink-900'
                            : 'hover:bg-ink-900/60'
                        }`}
                        onClick={() => { onSelectConversation(conv.id); onClose(); }}
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-ink-600 shrink-0" />
                        <span className="text-ink-400 group-hover:text-ink-200 truncate flex-1 transition-colors">
                          {conv.title}
                        </span>
                        <button
                          onClick={e => {
                            e.stopPropagation();
                            onDeleteConversation(conv.id);
                          }}
                          className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-ink-800 text-ink-600 hover:text-ink-400 transition-all"
                        >
                          <X className="w-3 h-3" />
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
