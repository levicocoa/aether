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
    <header className="h-14 border-b border-ink-800 bg-ink-950/80 backdrop-blur-sm flex items-center px-4 gap-3 sticky top-0 z-30">
      <button
        onClick={onMenuClick}
        className="p-2 rounded-lg text-ink-400 hover:text-ink-200 hover:bg-ink-800 transition-colors lg:hidden"
      >
        <Menu className="w-5 h-5" />
      </button>

      {title && (
        <h1 className="text-sm font-medium text-ink-200 truncate flex-1">{title}</h1>
      )}

      <div className="flex-1 lg:flex-none" />

      <div className="relative">
        <button
          onClick={() => setModelMenuOpen(!modelMenuOpen)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-ink-300 hover:text-ink-100 hover:bg-ink-800 transition-colors"
        >
          <span className="w-2 h-2 rounded-full bg-accent" />
          {current.name}
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${modelMenuOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {modelMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setModelMenuOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-72 surface z-50 overflow-hidden"
              >
                <div className="p-2">
                  <div className="text-xs text-ink-500 uppercase tracking-wider px-2 py-1.5">Select model</div>
                  {MODELS.map(model => (
                    <button
                      key={model.id}
                      onClick={() => {
                        onModelChange(model.id);
                        setModelMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors ${
                        model.id === currentModel
                          ? 'bg-ink-800'
                          : 'hover:bg-ink-850'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-ink-100">{model.name}</span>
                        {model.id === currentModel && (
                          <Check className="w-4 h-4 text-accent" />
                        )}
                      </div>
                      <div className="text-xs text-ink-500 mt-0.5 line-clamp-1">{model.description}</div>
                      <div className="flex items-center gap-2 mt-1.5">
                        {model.tag && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent/10 text-accent font-medium">
                            {model.tag}
                          </span>
                        )}
                        <span className="text-[10px] text-ink-500">{model.contextWindow} context</span>
                      </div>
                    </button>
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
