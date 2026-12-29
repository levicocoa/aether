import { Menu, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { MODELS } from '../../data/models';

interface TopBarProps {
  onMenuClick: () => void;
  currentModel: string;
  onModelChange: (modelId: string) => void;
  title?: string;
}

export function TopBar({ onMenuClick, currentModel, onModelChange, title }: TopBarProps) {
  const [modelMenuOpen, setModelMenuOpen] = useState(false);
  const current = MODELS.find(m => m.id === currentModel) || MODELS[0];

  return (
    <header className="h-20 flex items-center justify-between px-6 md:px-12 shrink-0">
      <Link to="/" className="flex items-center gap-3 group">
        <motion.div
          whileHover={{ rotate: 180 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-9 h-9 rounded-xl bg-gradient-to-br from-copper/40 to-copper/10 border border-copper/20 flex items-center justify-center"
        >
          <Sparkles className="w-4 h-4 text-copper-soft" />
        </motion.div>
        <span className="serif-display text-xl text-ink-100 group-hover:text-copper-soft transition-colors duration-300">
          Aether
        </span>
      </Link>

      <div className="flex items-center gap-3">
        {title && (
          <span className="text-sm text-ink-500 hidden md:block max-w-xs truncate">
            {title}
          </span>
        )}

        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setModelMenuOpen(!modelMenuOpen)}
            className="flex items-center gap-2.5 pl-3.5 pr-4 py-2 rounded-xl text-sm font-medium text-ink-300 hover:text-ink-100 bg-ink-900 hover:bg-ink-800 border border-ink-800 hover:border-ink-700 transition-all duration-300"
          >
            <motion.span
              animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-copper shadow-lg shadow-copper/50"
            />
            <span className="hidden sm:inline">{current.name}</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${modelMenuOpen ? 'rotate-180' : ''}`} />
          </motion.button>

          <AnimatePresence>
            {modelMenuOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-40"
                  onClick={() => setModelMenuOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -12, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  className="absolute right-0 top-full mt-3 w-80 bg-ink-900 border border-ink-700 rounded-2xl z-50 overflow-hidden shadow-2xl shadow-black/60"
                >
                  <div className="p-2">
                    <div className="text-[10px] text-ink-600 uppercase tracking-[0.3em] px-3 py-2 font-medium">Select model</div>
                    {MODELS.map(model => (
                      <motion.button
                        key={model.id}
                        whileHover={{ x: 4 }}
                        onClick={() => {
                          onModelChange(model.id);
                          setModelMenuOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 ${
                          model.id === currentModel
                            ? 'bg-copper/10 border border-copper/20'
                            : 'hover:bg-ink-800 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-ink-100">{model.name}</span>
                          {model.id === currentModel && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-5 h-5 rounded-full bg-copper flex items-center justify-center"
                            >
                              <Check className="w-3 h-3 text-ink-50" />
                            </motion.div>
                          )}
                        </div>
                        <div className="text-xs text-ink-500 leading-relaxed">{model.description}</div>
                        <div className="flex items-center gap-2 mt-2">
                          {model.tag && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-copper/15 text-copper-soft font-medium">
                              {model.tag}
                            </span>
                          )}
                          <span className="text-[10px] text-ink-600">{model.contextWindow} context</span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onMenuClick}
          className="p-3 rounded-xl text-ink-400 hover:text-ink-100 hover:bg-ink-800 transition-all"
        >
          <Menu className="w-5 h-5" />
        </motion.button>
      </div>
    </header>
  );
}
