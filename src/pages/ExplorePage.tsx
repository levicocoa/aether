import { motion } from 'framer-motion';
import { Check, Zap, Code2, Brain, Gauge, ArrowRight } from 'lucide-react';
import { MODELS } from '../data/models';
import { Backdrop } from '../components/ui/Backdrop';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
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
    <div className="flex-1 overflow-y-auto grain relative">
      <Backdrop variant="subtle" />
      <div className="relative max-w-3xl mx-auto px-6 py-20">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          variants={fadeUp}
          className="mb-20"
        >
          <h1 className="serif-display text-5xl md:text-6xl text-ink-100 mb-5">Models</h1>
          <p className="text-ink-500 text-lg">
            Each Aether model is tuned for a different kind of thinking.
          </p>
        </motion.div>

        <div className="space-y-6">
          {MODELS.map((model, i) => {
            const Icon = MODEL_ICONS[model.id] || Brain;
            const isSelected = model.id === currentModel;
            return (
              <motion.button
                key={model.id}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectModel(model.id)}
                className={`w-full text-left card card-interactive p-6 md:p-8 transition-all ${
                  isSelected ? 'border-copper/40 bg-copper/[0.03] shadow-lg shadow-copper/5' : ''
                }`}
              >
                <div className="flex items-start gap-5">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-gradient-to-br from-copper/30 to-copper/10 border border-copper/20 shadow-lg shadow-copper/10'
                        : 'bg-ink-800 border border-ink-700'
                    }`}
                  >
                    <Icon className={`w-6 h-6 ${isSelected ? 'text-copper-soft' : 'text-ink-400'}`} />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="text-xl font-medium text-ink-100">{model.name}</h3>
                      {model.tag && (
                        <span className="text-[10px] px-2.5 py-1 rounded-full bg-copper/15 text-copper-soft font-medium">
                          {model.tag}
                        </span>
                      )}
                      {isSelected && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                          className="flex items-center gap-1.5 text-xs text-copper-soft font-medium"
                        >
                          <span className="w-5 h-5 rounded-full bg-copper flex items-center justify-center">
                            <Check className="w-3 h-3 text-ink-50" />
                          </span>
                          Active
                        </motion.span>
                      )}
                    </div>
                    <p className="text-ink-500 text-sm leading-relaxed mb-4">{model.description}</p>
                    <div className="flex items-center gap-4 text-xs text-ink-600">
                      <span>{model.contextWindow} context window</span>
                      {isSelected && (
                        <span className="flex items-center gap-1 text-copper-soft">
                          Selected <ArrowRight className="w-3 h-3" />
                        </span>
                      )}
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
