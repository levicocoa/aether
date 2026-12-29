import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { Settings } from '../types';
import { MODELS } from '../data/models';
import { Backdrop } from '../components/ui/Backdrop';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

interface SettingsPageProps {
  settings: Settings;
  onUpdate: (updates: Partial<Settings>) => void;
  onReset: () => void;
}

export function SettingsPage({ settings, onUpdate, onReset }: SettingsPageProps) {
  return (
    <div className="flex-1 overflow-y-auto grain relative">
      <Backdrop variant="subtle" />
      <div className="relative max-w-2xl mx-auto px-6 py-20">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          variants={fadeUp}
          className="flex items-center justify-between mb-16"
        >
          <div>
            <h1 className="serif-display text-5xl md:text-6xl text-ink-100 mb-4">Settings</h1>
            <p className="text-ink-500 text-lg">Tune Aether to your preferences.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05, rotate: -180 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.4 }}
            onClick={onReset}
            className="btn-ghost flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </motion.button>
        </motion.div>

        <div className="space-y-12">
          {/* Default model */}
          <motion.section
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            variants={fadeUp}
          >
            <h2 className="text-[10px] font-medium text-ink-600 uppercase tracking-[0.3em] mb-4">Default model</h2>
            <div className="card p-5">
              <select
                value={settings.model}
                onChange={e => onUpdate({ model: e.target.value })}
                className="input-field w-full"
              >
                {MODELS.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
              <p className="text-xs text-ink-600 mt-3">
                Used when starting a new conversation.
              </p>
            </div>
          </motion.section>

          {/* Temperature */}
          <motion.section
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            variants={fadeUp}
          >
            <h2 className="text-[10px] font-medium text-ink-600 uppercase tracking-[0.3em] mb-4">Temperature</h2>
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-ink-300">Creativity</span>
                <span className="text-sm font-mono text-copper-soft font-medium">{settings.temperature.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={settings.temperature}
                onChange={e => onUpdate({ temperature: parseFloat(e.target.value) })}
                className="w-full h-1.5 bg-ink-800 rounded-full appearance-none cursor-pointer accent-[#c2410c]"
              />
              <div className="flex justify-between text-xs text-ink-600 mt-3">
                <span>Precise</span>
                <span>Balanced</span>
                <span>Creative</span>
              </div>
            </div>
          </motion.section>

          {/* Font size */}
          <motion.section
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            variants={fadeUp}
          >
            <h2 className="text-[10px] font-medium text-ink-600 uppercase tracking-[0.3em] mb-4">Font size</h2>
            <div className="card p-5">
              <div className="flex gap-3">
                {(['small', 'medium', 'large'] as const).map(size => (
                  <motion.button
                    key={size}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => onUpdate({ fontSize: size })}
                    className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all duration-500 capitalize ${
                      settings.fontSize === size
                        ? 'bg-copper text-ink-50 shadow-lg shadow-copper/20'
                        : 'bg-ink-800 text-ink-400 hover:bg-ink-700 hover:text-ink-200'
                    }`}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Toggles */}
          <motion.section
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            variants={fadeUp}
          >
            <h2 className="text-[10px] font-medium text-ink-600 uppercase tracking-[0.3em] mb-4">Preferences</h2>
            <div className="card divide-y divide-ink-800/60 overflow-hidden">
              {[
                { key: 'streamResponses' as const, label: 'Stream responses', desc: 'Show responses as they are generated' },
                { key: 'saveHistory' as const, label: 'Save history', desc: 'Keep conversations in your browser' },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between p-5">
                  <div>
                    <div className="text-sm text-ink-200 font-medium">{item.label}</div>
                    <div className="text-xs text-ink-600 mt-1">{item.desc}</div>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onUpdate({ [item.key]: !settings[item.key] })}
                    className={`relative w-12 h-7 rounded-full transition-all duration-500 ${
                      settings[item.key] ? 'bg-copper shadow-lg shadow-copper/25' : 'bg-ink-700'
                    }`}
                  >
                    <motion.div
                      animate={{ x: settings[item.key] ? 24 : 2 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-md"
                    />
                  </motion.button>
                </div>
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}
