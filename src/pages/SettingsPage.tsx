import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { Settings } from '../types';
import { MODELS } from '../data/models';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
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
      <div className="max-w-2xl mx-auto px-6 py-12">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5 }}
          variants={fadeUp}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <h1 className="font-serif text-4xl text-ink-100 mb-2">Settings</h1>
            <p className="text-ink-400">Tune Aether to your preferences.</p>
          </div>
          <button onClick={onReset} className="btn-ghost flex items-center gap-2 text-sm">
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </motion.div>

        <div className="space-y-8">
          {/* Default model */}
          <motion.section
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.4, delay: 0.1 }}
            variants={fadeUp}
          >
            <h2 className="text-sm font-medium text-ink-300 uppercase tracking-wider mb-4">Default model</h2>
            <div className="surface p-4">
              <select
                value={settings.model}
                onChange={e => onUpdate({ model: e.target.value })}
                className="input-field w-full"
              >
                {MODELS.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
              <p className="text-xs text-ink-500 mt-2">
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
            <h2 className="text-sm font-medium text-ink-300 uppercase tracking-wider mb-4">Temperature</h2>
            <div className="surface p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-ink-300">Creativity</span>
                <span className="text-sm font-mono text-accent">{settings.temperature.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={settings.temperature}
                onChange={e => onUpdate({ temperature: parseFloat(e.target.value) })}
                className="w-full accent-[#c8b8a0]"
              />
              <div className="flex justify-between text-xs text-ink-500 mt-1">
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
            <h2 className="text-sm font-medium text-ink-300 uppercase tracking-wider mb-4">Font size</h2>
            <div className="surface p-4">
              <div className="flex gap-2">
                {(['small', 'medium', 'large'] as const).map(size => (
                  <button
                    key={size}
                    onClick={() => onUpdate({ fontSize: size })}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors capitalize ${
                      settings.fontSize === size
                        ? 'bg-accent text-ink-950'
                        : 'bg-ink-800 text-ink-300 hover:bg-ink-700'
                    }`}
                  >
                    {size}
                  </button>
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
            <h2 className="text-sm font-medium text-ink-300 uppercase tracking-wider mb-4">Preferences</h2>
            <div className="surface divide-y divide-ink-800">
              {[
                { key: 'streamResponses' as const, label: 'Stream responses', desc: 'Show responses as they are generated' },
                { key: 'saveHistory' as const, label: 'Save history', desc: 'Keep conversations in your browser' },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between p-4">
                  <div>
                    <div className="text-sm text-ink-200">{item.label}</div>
                    <div className="text-xs text-ink-500 mt-0.5">{item.desc}</div>
                  </div>
                  <button
                    onClick={() => onUpdate({ [item.key]: !settings[item.key] })}
                    className={`relative w-11 h-6 rounded-full transition-colors ${
                      settings[item.key] ? 'bg-accent' : 'bg-ink-700'
                    }`}
                  >
                    <div
                      className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                        settings[item.key] ? 'translate-x-[22px]' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}
