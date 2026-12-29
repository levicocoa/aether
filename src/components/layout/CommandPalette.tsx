import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MessageSquare, Plus, Settings, Compass, Home, X, CornerDownLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  conversations: { id: string; title: string }[];
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  icon: typeof Home;
  action: () => void;
  category: string;
}

export function CommandPalette({
  isOpen,
  onClose,
  conversations,
  onSelectConversation,
  onNewChat,
}: CommandPaletteProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const commands = useMemo<CommandItem[]>(() => {
    const navCommands: CommandItem[] = [
      { id: 'home', label: 'Go to Home', icon: Home, action: () => navigate('/'), category: 'Navigate' },
      { id: 'chat', label: 'Go to Chat', icon: MessageSquare, action: () => navigate('/chat'), category: 'Navigate' },
      { id: 'explore', label: 'Explore Models', icon: Compass, action: () => navigate('/explore'), category: 'Navigate' },
      { id: 'settings', label: 'Open Settings', icon: Settings, action: () => navigate('/settings'), category: 'Navigate' },
      { id: 'new', label: 'New Conversation', icon: Plus, action: () => { onNewChat(); onClose(); }, category: 'Actions' },
    ];
    const convCommands: CommandItem[] = conversations.map(c => ({
      id: c.id,
      label: c.title,
      icon: MessageSquare,
      action: () => { onSelectConversation(c.id); onClose(); },
      category: 'Conversations',
    }));
    return [...navCommands, ...convCommands];
  }, [conversations, navigate, onSelectConversation, onNewChat, onClose]);

  const filtered = useMemo(() => {
    if (!query) return commands;
    const q = query.toLowerCase();
    return commands.filter(c => c.label.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(i => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(i => Math.max(i - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const cmd = filtered[selectedIndex];
        if (cmd) {
          cmd.action();
          onClose();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  const grouped = useMemo(() => {
    const groups: Record<string, CommandItem[]> = {};
    filtered.forEach(cmd => {
      if (!groups[cmd.category]) groups[cmd.category] = [];
      groups[cmd.category].push(cmd);
    });
    return groups;
  }, [filtered]);

  let flatIndex = 0;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[15vh]"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          onClick={e => e.stopPropagation()}
          className="w-full max-w-lg mx-4 bg-ink-900 border border-ink-700 rounded-2xl shadow-2xl shadow-black/60 overflow-hidden"
        >
          <div className="flex items-center gap-3 px-4 py-3 border-b border-ink-800">
            <Search className="w-4 h-4 text-ink-500" />
            <input
              autoFocus
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search commands and conversations…"
              className="flex-1 bg-transparent text-ink-100 placeholder:text-ink-500 outline-none text-sm"
            />
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-ink-500 hover:text-ink-300 hover:bg-ink-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-h-[400px] overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <div className="py-8 text-center text-sm text-ink-500">
                No results for &ldquo;{query}&rdquo;
              </div>
            ) : (
              Object.entries(grouped).map(([category, items]) => (
                <div key={category} className="mb-2">
                  <div className="text-[10px] text-ink-600 uppercase tracking-widest px-3 py-1.5 font-medium">
                    {category}
                  </div>
                  {items.map(cmd => {
                    const idx = flatIndex++;
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={cmd.id}
                        onClick={() => { cmd.action(); onClose(); }}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                          isSelected ? 'bg-ink-800' : 'hover:bg-ink-850'
                        }`}
                      >
                        <cmd.icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-copper' : 'text-ink-500'}`} />
                        <span className={`text-sm flex-1 truncate ${isSelected ? 'text-ink-100' : 'text-ink-300'}`}>
                          {cmd.label}
                        </span>
                        {isSelected && (
                          <CornerDownLeft className="w-3.5 h-3.5 text-ink-600" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          <div className="flex items-center gap-4 px-4 py-2.5 border-t border-ink-800 text-[11px] text-ink-600">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-ink-800 rounded text-ink-400">↑↓</kbd> navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-ink-800 rounded text-ink-400">↵</kbd> select
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-ink-800 rounded text-ink-400">esc</kbd> close
            </span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
