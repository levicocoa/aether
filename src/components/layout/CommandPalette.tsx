import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CornerDownLeft } from 'lucide-react';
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
  cmd: string;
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
      { id: 'home', label: 'home', cmd: 'cd ~', action: () => navigate('/'), category: 'navigate' },
      { id: 'chat', label: 'chat', cmd: 'cd ./chat', action: () => navigate('/chat'), category: 'navigate' },
      { id: 'explore', label: 'models', cmd: 'ls ./models', action: () => navigate('/explore'), category: 'navigate' },
      { id: 'settings', label: 'settings', cmd: 'vi ./config', action: () => navigate('/settings'), category: 'navigate' },
      { id: 'new', label: 'new conversation', cmd: 'new_chat', action: () => { onNewChat(); onClose(); }, category: 'actions' },
    ];
    const convCommands: CommandItem[] = conversations.map(c => ({
      id: c.id,
      label: c.title,
      cmd: `open ${c.id.slice(0, 8)}`,
      action: () => { onSelectConversation(c.id); onClose(); },
      category: 'conversations',
    }));
    return [...navCommands, ...convCommands];
  }, [conversations, navigate, onSelectConversation, onNewChat, onClose]);

  const filtered = useMemo(() => {
    if (!query) return commands;
    const q = query.toLowerCase();
    return commands.filter(c => c.label.toLowerCase().includes(q) || c.cmd.toLowerCase().includes(q));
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
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[15vh] font-mono"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -16 }}
          transition={{ duration: 0.2 }}
          onClick={e => e.stopPropagation()}
          className="w-full max-w-md mx-4 bg-ink-900 border border-ink-700 rounded-lg shadow-2xl overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-ink-800">
            <span className="text-amber text-sm">&gt;</span>
            <input
              autoFocus
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="type a command..."
              className="flex-1 bg-transparent text-ink-100 placeholder:text-ink-500 outline-none text-sm"
            />
            <button
              onClick={onClose}
              className="text-ink-500 hover:text-ink-300 transition-colors text-xs"
            >
              [esc]
            </button>
          </div>

          <div className="max-h-[300px] overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <div className="py-6 text-center text-ink-500 text-sm">
                no results for &quot;{query}&quot;
              </div>
            ) : (
              Object.entries(grouped).map(([category, items]) => (
                <div key={category} className="mb-2">
                  <div className="label px-2 py-1">// {category}</div>
                  {items.map(cmd => {
                    const idx = flatIndex++;
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={cmd.id}
                        onClick={() => { cmd.action(); onClose(); }}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded text-left transition-colors text-sm ${
                          isSelected ? 'bg-ink-800' : 'hover:bg-ink-850'
                        }`}
                      >
                        <span className={`text-amber/60 ${isSelected ? 'text-amber' : ''}`}>$</span>
                        <span className={`flex-1 truncate ${isSelected ? 'text-ink-100' : 'text-ink-300'}`}>
                          {cmd.cmd}
                        </span>
                        {isSelected && (
                          <CornerDownLeft className="w-3 h-3 text-ink-600" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          <div className="flex items-center gap-3 px-4 py-2 border-t border-ink-800 text-[10px] text-ink-600">
            <span>↑↓ navigate</span>
            <span>↵ select</span>
            <span>esc close</span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
