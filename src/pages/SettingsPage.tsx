import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { Settings } from '../types';
import { MODELS } from '../data/models';

interface SettingsPageProps {
  settings: Settings;
  onUpdate: (updates: Partial<Settings>) => void;
  onReset: () => void;
}

export function SettingsPage({ settings, onUpdate, onReset }: SettingsPageProps) {
  return (
    <div className="flex-1 overflow-y-auto scanlines relative">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <div className="label mb-2">// config</div>
            <h1 className="font-mono text-3xl md:text-4xl text-ink-100">
              <span className="text-amber">&gt;</span> settings
            </h1>
          </div>
          <motion.button
            whileHover={{ scale: 1.05, rotate: -180 }}
            whileTap={{ scale: 0.95 }}
            onClick={onReset}
            className="btn-ghost flex items-center gap-2"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            reset
          </motion.button>
        </motion.div>

        <div className="space-y-8 font-mono">
          {/* Default model */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <div className="label mb-3">default_model</div>
            <div className="card p-4">
              <select
                value={settings.model}
                onChange={e => onUpdate({ model: e.target.value })}
                className="input-field w-full"
              >
                {MODELS.map(m => (
                  <option key={m.id} value={m.id}>{m.id}</option>
                ))}
              </select>
              <p className="text-xs text-ink-600 mt-2">// used for new conversations</p>
            </div>
          </motion.section>

          {/* Temperature */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <div className="label mb-3">temperature</div>
            <div className="card p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-ink-300 text-sm">creativity</span>
                <span className="text-amber text-sm">{settings.temperature.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={settings.temperature}
                onChange={e => onUpdate({ temperature: parseFloat(e.target.value) })}
                className="w-full h-1 bg-ink-800 rounded-full appearance-none cursor-pointer accent-[#ffb000]"
              />
              <div className="flex justify-between text-xs text-ink-600 mt-2">
                <span>precise</span>
                <span>balanced</span>
                <span>creative</span>
              </div>
            </div>
          </motion.section>

          {/* Font size */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <div className="label mb-3">font_size</div>
            <div className="card p-4">
              <div className="flex gap-2">
                {(['small', 'medium', 'large'] as const).map(size => (
                  <motion.button
                    key={size}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onUpdate({ fontSize: size })}
                    className={`flex-1 py-2.5 rounded-lg text-sm transition-all ${
                      settings.fontSize === size
                        ? 'bg-amber text-black'
                        : 'bg-ink-800 text-ink-400 hover:bg-ink-700'
                    }`}
                  >
                    [{size}]
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Toggles */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            <div className="label mb-3">preferences</div>
            <div className="card divide-y divide-ink-800/60 overflow-hidden">
              {[
                { key: 'streamResponses' as const, label: 'stream_responses', desc: 'show responses as generated' },
                { key: 'saveHistory' as const, label: 'save_history', desc: 'keep conversations in browser' },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between p-4">
                  <div>
                    <div className="text-ink-200 text-sm">{item.label}</div>
                    <div className="text-ink-600 text-xs mt-0.5"># {item.desc}</div>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onUpdate({ [item.key]: !settings[item.key] })}
                    className={`relative w-10 h-5 rounded-full transition-all duration-300 ${
                      settings[item.key] ? 'bg-amber' : 'bg-ink-700'
                    }`}
                  >
                    <motion.div
                      animate={{ x: settings[item.key] ? 20 : 2 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className="absolute top-0.5 w-4 h-4 rounded-full bg-black"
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
