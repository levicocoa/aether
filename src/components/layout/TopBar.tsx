import { Menu, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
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
    <header className="h-14 border-b border-ink-800/60 flex items-center justify-between px-4 md:px-6 shrink-0 bg-ink-950">
      <Link to="/" className="flex items-center gap-2 group">
        <span className="font-mono text-amber text-lg">$</span>
        <span className="font-mono text-ink-100 group-hover:text-amber transition-colors">aether</span>
        <span className="font-mono text-ink-600 text-xs">v1.0</span>
      </Link>

      <div className="flex items-center gap-3">
        {title && (
          <span className="font-mono text-ink-500 text-xs hidden md:block max-w-xs truncate">
            {title}
          </span>
        )}

        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setModelMenuOpen(!modelMenuOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono text-ink-300 hover:text-ink-100 bg-ink-900 hover:bg-ink-800 border border-ink-800 hover:border-ink-700 transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse-soft" />
            <span className="hidden sm:inline">{current.id}</span>
            <ChevronDown className={`w-3 h-3 transition-transform ${modelMenuOpen ? 'rotate-180' : ''}`} />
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
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-72 bg-ink-900 border border-ink-700 rounded-lg z-50 overflow-hidden shadow-xl"
                >
                  <div className="p-2">
                    <div className="label px-2 py-1.5">// select model</div>
                    {MODELS.map(model => (
                      <button
                        key={model.id}
                        onClick={() => {
                          onModelChange(model.id);
                          setModelMenuOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-lg transition-all font-mono text-sm ${
                          model.id === currentModel
                            ? 'bg-amber/10 border border-amber/20'
                            : 'hover:bg-ink-800 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-0.5">
                          <span className={model.id === currentModel ? 'text-amber' : 'text-ink-200'}>
                            ./{model.id}
                          </span>
                          {model.id === currentModel && (
                            <Check className="w-3.5 h-3.5 text-amber" />
                          )}
                        </div>
                        <div className="text-ink-500 text-xs">{model.description}</div>
                        <div className="text-ink-600 text-xs mt-1">
                          ctx: {model.contextWindow}
                        </div>
                      </button>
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
          className="p-2 rounded-lg text-ink-400 hover:text-ink-100 hover:bg-ink-800 transition-all"
        >
          <Menu className="w-4 h-4" />
        </motion.button>
      </div>
    </header>
  );
}
