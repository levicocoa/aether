import { Link, useLocation } from 'react-router-dom';
import { Sparkles, MessageSquare, Settings, Compass, Plus, PanelLeftOpen, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  conversations: { id: string; title: string; updatedAt: Date }[];
  activeId: string | null;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  onDeleteConversation: (id: string) => void;
}

export function Sidebar({
  isOpen,
  onToggle,
  conversations,
  activeId,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
}: SidebarProps) {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Sparkles },
    { path: '/chat', label: 'Chat', icon: MessageSquare },
    { path: '/explore', label: 'Explore', icon: Compass },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={onToggle}
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ width: isOpen ? 280 : 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="fixed lg:static inset-y-0 left-0 z-50 bg-ink-950/95 backdrop-blur-xl border-r border-ink-800/30 flex flex-col overflow-hidden"
        style={{ transform: isOpen ? 'translateX(0)' : 'translateX(-100%)' }}
      >
        <div className="flex items-center justify-between px-5 h-16 shrink-0">
          <Link to="/" className="flex items-center gap-2.5 group">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
              className="w-9 h-9 rounded-2xl bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center"
            >
              <Sparkles className="w-4.5 h-4.5 text-accent" />
            </motion.div>
            <span className="font-serif text-xl text-ink-100 group-hover:text-accent transition-colors">Aether</span>
          </Link>
          <button
            onClick={onToggle}
            className="p-2 rounded-xl text-ink-500 hover:text-ink-300 hover:bg-ink-800/60 transition-all lg:hidden"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 pb-4 shrink-0">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNewChat}
            className="w-full btn-primary flex items-center justify-center gap-2 py-3"
          >
            <Plus className="w-4 h-4" />
            New conversation
          </motion.button>
        </div>

        <nav className="px-3 space-y-1 shrink-0">
          {navItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-ink-800/80 text-ink-100 shadow-sm'
                    : 'text-ink-400 hover:text-ink-200 hover:bg-ink-800/40'
                }`}
              >
                <item.icon className={`w-4 h-4 ${isActive ? 'text-accent' : ''}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex-1 overflow-y-auto px-3 py-4 min-h-0">
          <div className="text-[11px] text-ink-600 uppercase tracking-widest px-4 mb-3 font-medium">Recent</div>
          {conversations.length === 0 ? (
            <div className="px-4 py-6 text-sm text-ink-600 text-center">
              <MessageSquare className="w-6 h-6 mx-auto mb-2 opacity-30" />
              No conversations yet
            </div>
          ) : (
            <div className="space-y-1">
              {conversations.map(conv => (
                <motion.div
                  key={conv.id}
                  whileHover={{ x: 2 }}
                  className={`group flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-sm cursor-pointer transition-all duration-200 ${
                    activeId === conv.id && location.pathname === '/chat'
                      ? 'bg-ink-800/80 text-ink-100'
                      : 'text-ink-500 hover:text-ink-300 hover:bg-ink-800/40'
                  }`}
                  onClick={() => onSelectConversation(conv.id)}
                >
                  <MessageSquare className="w-3.5 h-3.5 shrink-0 opacity-40" />
                  <span className="truncate flex-1">{conv.title}</span>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      onDeleteConversation(conv.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-ink-700/60 text-ink-600 hover:text-ink-400 transition-all"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        <AnimatePresence>
          {!isOpen && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={onToggle}
              className="hidden lg:flex absolute top-5 left-full ml-3 p-2.5 rounded-2xl bg-ink-800/80 backdrop-blur-sm border border-ink-700/50 text-ink-400 hover:text-ink-200 hover:bg-ink-700 transition-all shadow-lg"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.aside>
    </>
  );
}
