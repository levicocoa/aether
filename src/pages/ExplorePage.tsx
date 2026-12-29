import { motion } from 'framer-motion';
import { Check, Zap, Code2, Brain, Gauge } from 'lucide-react';
import { MODELS } from '../data/models';

const MODEL_ICONS: Record<string, typeof Zap> = {
  'aether-1': Brain,
  'aether-1-pro': Gauge,
  'aether-mini': Zap,
  'aether-codec': Code2,
};

interface ExplorePageProps {
  currentModel: string;
  onSelectModel: (modelId: string) => void;
}

export function ExplorePage({ currentModel, onSelectModel }: ExplorePageProps) {
  return (
    <div className="flex-1 overflow-y-auto scanlines relative">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="label mb-2">// ls ./models</div>
          <h1 className="font-mono text-3xl md:text-4xl text-ink-100">
            <span className="text-amber">&gt;</span> available models
          </h1>
        </motion.div>

        <div className="space-y-3">
          {MODELS.map((model, i) => {
            const Icon = MODEL_ICONS[model.id] || Brain;
            const isSelected = model.id === currentModel;
            return (
              <motion.button
                key={model.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectModel(model.id)}
                className={`w-full text-left card card-interactive p-5 transition-all ${
                  isSelected ? 'border-amber/40 bg-amber/5' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-amber/10 border border-amber/20' : 'bg-ink-800 border border-ink-700'
                  }`}>
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-amber' : 'text-ink-400'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-mono text-amber text-sm">./{model.id}</span>
                      {model.tag && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber/10 text-amber font-mono">
                          [{model.tag}]
                        </span>
                      )}
                      {isSelected && (
                        <span className="flex items-center gap-1 text-xs text-amber font-mono">
                          <Check className="w-3 h-3" />
                          [active]
                        </span>
                      )}
                    </div>
                    <p className="text-ink-400 text-sm font-mono leading-relaxed mb-2">{model.description}</p>
                    <div className="text-xs text-ink-600 font-mono">
                      context: {model.contextWindow}
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
