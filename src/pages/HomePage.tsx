import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare, Shield, Zap, Code2, Search, PenTool } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const TESTIMONIALS = [
  { quote: 'Finally, an AI that doesn\'t feel like a slot machine.', author: 'sarah_k', role: 'product designer' },
  { quote: 'The calmest interface I\'ve used. Like a thoughtful colleague.', author: 'marcus_t', role: 'engineer' },
  { quote: 'Aether is the first one that actually respects my attention.', author: 'elena_r', role: 'writer' },
];

const FAQS = [
  { q: 'is aether free?', a: 'yes. completely free during beta. no credit card, no sign-up.' },
  { q: 'what makes it different?', a: 'calm, intentional interaction. no dark patterns. just you and your thoughts.' },
  { q: 'how private is my data?', a: 'conversations stay in your browser. no tracking, no selling, no training.' },
  { q: 'which models?', a: 'four: aether-1 (balanced), aether-1-pro (reasoning), aether-mini (fast), aether-codec (coding).' },
];

export function HomePage() {
  return (
    <div className="flex-1 overflow-y-auto scanlines relative">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/40 to-ink-950" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber/[0.03] rounded-full blur-[100px]" />
        <div className="relative max-w-5xl mx-auto px-6 py-24 md:py-32 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.1 }}
          >
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-amber/20 bg-amber/5 text-amber text-xs font-mono mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse-soft" />
              [ v1.0 — now available ]
            </motion.div>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-mono text-4xl md:text-6xl lg:text-7xl text-ink-50 mb-6 leading-tight"
            >
              <span className="text-amber">&gt;</span> thoughtful conversation
              <br />
              <span className="text-ink-400"><span className="text-amber">&gt;</span> beautifully simple<span className="animate-blink">_</span></span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="text-ink-400 max-w-xl mx-auto mb-10 font-mono text-sm leading-relaxed"
            >
              a calm, considered space for ai conversation.<br />
              no noise. no distractions. just you and your thoughts.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/chat" className="btn-primary flex items-center gap-2">
                  <span>$</span> start conversation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/explore" className="btn-secondary">
                  ls ./models
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-ink-800/60 bg-ink-900/20">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-center">
            {[
              { value: '04', label: 'models' },
              { value: '128k', label: 'context' },
              { value: '00', label: 'trackers' },
              { value: '∞', label: 'chats' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-2xl text-amber mb-1">{stat.value}</div>
                <div className="text-xs text-ink-500">.{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-mono"
        >
          <div className="text-amber/40 text-2xl mb-4">//</div>
          <p className="text-ink-300 italic leading-relaxed mb-6">
            the best interfaces don&apos;t ask for attention.<br />
            they earn it by getting out of the way.
          </p>
          <div className="text-xs text-ink-600">— the aether philosophy</div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-12"
        >
          <div className="label mb-2">// features</div>
          <h2 className="font-mono text-2xl md:text-3xl text-ink-100">
            <span className="text-amber">&gt;</span> designed for focus
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {[
            { icon: MessageSquare, cmd: 'chat', desc: 'natural, context-aware dialogue. like talking with a thoughtful colleague.' },
            { icon: Shield, cmd: 'privacy', desc: 'your conversations stay yours. privacy that\'s felt, not promised.' },
            { icon: Zap, cmd: 'speed', desc: 'from quick answers to deep reasoning. adapts to your pace.' },
            { icon: Code2, cmd: 'code', desc: 'a dedicated coding model that understands your stack.' },
            { icon: PenTool, cmd: 'write', desc: 'draft, edit, refine. an ai that understands tone and intent.' },
            { icon: Search, cmd: 'research', desc: 'explore complex topics with models trained to think critically.' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              whileHover={{ y: -2 }}
              className="card card-interactive p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <feature.icon className="w-4 h-4 text-amber" />
                <span className="font-mono text-amber text-sm">$ ./{feature.cmd}</span>
              </div>
              <p className="text-ink-400 text-sm font-mono leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-ink-800/60 bg-ink-900/20 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-12"
          >
            <div className="label mb-2">// how_it_works</div>
            <h2 className="font-mono text-2xl md:text-3xl text-ink-100">
              <span className="text-amber">&gt;</span> three steps
            </h2>
          </motion.div>

          <div className="space-y-4 font-mono">
            {[
              { num: '01', cmd: 'open ./chat', desc: 'no sign-up. no friction. just type.' },
              { num: '02', cmd: 'select --model', desc: 'choose from four specialized models.' },
              { num: '03', cmd: 'think()', desc: 'ask questions, explore ideas, think out loud.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="flex items-start gap-4 p-4 rounded-lg hover:bg-ink-900/40 transition-colors"
              >
                <span className="text-amber/40 text-sm">{item.num}</span>
                <div>
                  <div className="text-amber text-sm mb-1">{item.cmd}</div>
                  <div className="text-ink-500 text-sm">{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-12"
        >
          <div className="label mb-2">// reviews</div>
          <h2 className="font-mono text-2xl md:text-3xl text-ink-100">
            <span className="text-amber">&gt;</span> what people say
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="card p-5"
            >
              <div className="font-mono text-amber/40 text-lg mb-3">&quot;</div>
              <p className="text-ink-300 text-sm font-mono leading-relaxed mb-4">{t.quote}</p>
              <div className="font-mono">
                <div className="text-amber text-xs">@{t.author}</div>
                <div className="text-ink-600 text-xs">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-12"
        >
          <div className="label mb-2">// faq</div>
          <h2 className="font-mono text-2xl md:text-3xl text-ink-100">
            <span className="text-amber">&gt;</span> questions
          </h2>
        </motion.div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="card p-5"
            >
              <div className="font-mono text-amber text-sm mb-2">Q: {faq.q}</div>
              <div className="font-mono text-ink-400 text-sm">A: {faq.a}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-amber/[0.02]" />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-mono"
          >
            <div className="text-amber text-4xl mb-6">$</div>
            <h2 className="text-2xl md:text-4xl text-ink-100 mb-4">
              ready when you are<span className="animate-blink">_</span>
            </h2>
            <p className="text-ink-500 mb-8 text-sm">
              no sign-up required. just open a chat.
            </p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block">
              <Link to="/chat" className="btn-primary inline-flex items-center gap-2">
                <span>$</span> open aether
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink-800/60 py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="text-amber">$</span>
            <span className="text-ink-300">aether</span>
            <span className="text-ink-600">v1.0.0</span>
          </div>
          <div className="text-ink-600">© 2025 — built with care</div>
        </div>
      </footer>
    </div>
  );
}
