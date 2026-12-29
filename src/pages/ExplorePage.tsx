import { motion } from 'framer-motion';
import { Check, Zap, Code2, Brain, Gauge } from 'lucide-react';
import { MODELS } from '../data/models';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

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
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5 }}
          variants={fadeUp}
          className="mb-12"
        >
          <h1 className="font-serif text-4xl text-ink-100 mb-3">Models</h1>
          <p className="text-ink-400 text-lg">
            Each Aether model is tuned for a different kind of thinking.
          </p>
        </motion.div>

        <div className="space-y-4">
          {MODELS.map((model, i) => {
            const Icon = MODEL_ICONS[model.id] || Brain;
            const isSelected = model.id === currentModel;
            return (
              <motion.button
                key={model.id}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.4, delay: i * 0.08 }}
                variants={fadeUp}
                onClick={() => onSelectModel(model.id)}
                className={`w-full text-left surface surface-hover p-6 transition-all ${
                  isSelected ? 'border-accent/40 bg-accent/5' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-accent/20' : 'bg-ink-800'
                  }`}>
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-accent' : 'text-ink-400'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-medium text-ink-100">{model.name}</h3>
                      {model.tag && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent font-medium">
                          {model.tag}
                        </span>
                      )}
                      {isSelected && (
                        <span className="flex items-center gap-1 text-xs text-accent">
                          <Check className="w-3.5 h-3.5" />
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-ink-400 text-sm leading-relaxed mb-3">{model.description}</p>
                    <div className="text-xs text-ink-500">
                      {model.contextWindow} context window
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
