import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { Settings } from '../types';
import { MODELS } from '../data/models';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

interface SettingsPageProps {
  settings: Settings;
  onUpdate: (updates: Partial<Settings>) => void;
  onReset: () => void;
}

export function SettingsPage({ settings, onUpdate, onReset }: SettingsPageProps) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5 }}
          variants={fadeUp}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h1 className="font-serif text-5xl text-ink-100 mb-3">Settings</h1>
            <p className="text-ink-400 text-lg">Tune Aether to your preferences.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05, rotate: -180 }}
            whileTap={{ scale: 0.95 }}
            onClick={onReset}
            className="btn-ghost flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </motion.button>
        </motion.div>

        <div className="space-y-10">
          {/* Default model */}
          <motion.section
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.4, delay: 0.1 }}
            variants={fadeUp}
          >
            <h2 className="text-xs font-medium text-ink-500 uppercase tracking-widest mb-4">Default model</h2>
            <div className="card p-5">
              <select
                value={settings.model}
                onChange={e => onUpdate({ model: e.target.value })}
                className="input-field w-full rounded-2xl"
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
            transition={{ duration: 0.4, delay: 0.2 }}
            variants={fadeUp}
          >
            <h2 className="text-xs font-medium text-ink-500 uppercase tracking-widest mb-4">Temperature</h2>
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-ink-300">Creativity</span>
                <span className="text-sm font-mono text-accent font-medium">{settings.temperature.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={settings.temperature}
                onChange={e => onUpdate({ temperature: parseFloat(e.target.value) })}
                className="w-full h-2 bg-ink-800 rounded-full appearance-none cursor-pointer accent-[#d4a574]"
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
            transition={{ duration: 0.4, delay: 0.3 }}
            variants={fadeUp}
          >
            <h2 className="text-xs font-medium text-ink-500 uppercase tracking-widest mb-4">Font size</h2>
            <div className="card p-5">
              <div className="flex gap-3">
                {(['small', 'medium', 'large'] as const).map(size => (
                  <motion.button
                    key={size}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onUpdate({ fontSize: size })}
                    className={`flex-1 py-3 rounded-2xl text-sm font-medium transition-all capitalize ${
                      settings.fontSize === size
                        ? 'bg-accent text-ink-950 shadow-lg shadow-accent/20'
                        : 'bg-ink-800/60 text-ink-400 hover:bg-ink-700/60 hover:text-ink-200'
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
            transition={{ duration: 0.4, delay: 0.4 }}
            variants={fadeUp}
          >
            <h2 className="text-xs font-medium text-ink-500 uppercase tracking-widest mb-4">Preferences</h2>
            <div className="card divide-y divide-ink-800/50 overflow-hidden">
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
                    className={`relative w-12 h-7 rounded-full transition-all duration-300 ${
                      settings[item.key] ? 'bg-accent shadow-lg shadow-accent/30' : 'bg-ink-700'
                    }`}
                  >
                    <motion.div
                      animate={{ x: settings[item.key] ? 24 : 2 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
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
