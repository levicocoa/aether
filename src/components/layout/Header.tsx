import { Menu, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { MODELS } from '../../data/models';

interface HeaderProps {
  onMenuClick: () => void;
  currentModel: string;
  onModelChange: (modelId: string) => void;
  title?: string;
}

export function Header({ onMenuClick, currentModel, onModelChange, title }: HeaderProps) {
  const [modelMenuOpen, setModelMenuOpen] = useState(false);
  const current = MODELS.find(m => m.id === currentModel) || MODELS[0];

  return (
    <header className="h-16 border-b border-ink-800/40 bg-ink-950/90 backdrop-blur-xl flex items-center px-4 md:px-6 gap-3 sticky top-0 z-30">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onMenuClick}
        className="p-2.5 rounded-xl text-ink-400 hover:text-ink-200 hover:bg-ink-800/60 transition-all lg:hidden"
      >
        <Menu className="w-5 h-5" />
      </motion.button>

      {title && (
        <motion.h1
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-sm font-medium text-ink-400 truncate hidden sm:block"
        >
          {title}
        </motion.h1>
      )}

      <div className="flex-1" />

      <div className="relative">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setModelMenuOpen(!modelMenuOpen)}
          className="flex items-center gap-2.5 pl-3.5 pr-4 py-2 rounded-xl text-sm font-medium text-ink-300 hover:text-ink-100 bg-ink-900 hover:bg-ink-800 border border-ink-800 hover:border-ink-700 transition-all duration-200"
        >
          <motion.span
            animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-copper shadow-lg shadow-copper/50"
          />
          <span className="hidden sm:inline">{current.name}</span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${modelMenuOpen ? 'rotate-180' : ''}`} />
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
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="absolute right-0 top-full mt-3 w-80 bg-ink-900 border border-ink-700 rounded-2xl z-50 overflow-hidden shadow-2xl shadow-black/60"
              >
                <div className="p-2">
                  <div className="text-[10px] text-ink-600 uppercase tracking-[0.2em] px-3 py-2 font-medium">Select model</div>
                  {MODELS.map(model => (
                    <motion.button
                      key={model.id}
                      whileHover={{ x: 4 }}
                      onClick={() => {
                        onModelChange(model.id);
                        setModelMenuOpen(false);
                      }}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 ${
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
    </header>
  );
}
