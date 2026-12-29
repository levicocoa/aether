import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, MessageSquare, Compass, Shield, Zap, Layers, PenTool, Search, Bot, Quote } from 'lucide-react';
import { Backdrop } from '../components/ui/Backdrop';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const TESTIMONIALS = [
  {
    quote: 'Finally, an AI that doesn\'t feel like a slot machine. Aether just gets out of the way and lets me think.',
    author: 'Sarah K.',
    role: 'Product Designer',
  },
  {
    quote: 'The calmest interface I\'ve used. It\'s like having a thoughtful colleague, not a vending machine.',
    author: 'Marcus T.',
    role: 'Engineer',
  },
  {
    quote: 'I\'ve tried everything. Aether is the first one that actually respects my attention.',
    author: 'Elena R.',
    role: 'Writer',
  },
];

const FAQS = [
  {
    q: 'Is Aether free to use?',
    a: 'Yes. Aether is completely free during our beta. No credit card, no sign-up required.',
  },
  {
    q: 'What makes Aether different?',
    a: 'We designed Aether around calm, intentional interaction. No dark patterns, no engagement hooks. Just you and your thoughts.',
  },
  {
    q: 'How private is my data?',
    a: 'Your conversations stay in your browser. We don\'t track, we don\'t sell, we don\'t train on your data.',
  },
  {
    q: 'Which models are available?',
    a: 'Four specialized models: Aether 1 (balanced), Aether 1 Pro (deep reasoning), Aether Mini (fast), and Aether Codec (coding).',
  },
];

export function HomePage() {
  return (
    <div className="flex-1 overflow-y-auto grain relative">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <Backdrop variant="hero" />
        <div className="relative max-w-6xl mx-auto px-6 py-32 md:py-48 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-ink-900/80 border border-ink-800 text-sm text-ink-400 mb-12"
            >
              <motion.span
                animate={{ rotate: [0, 180, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="w-3.5 h-3.5 text-gold" />
              </motion.span>
              Introducing Aether 1
            </motion.div>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="serif-display text-5xl md:text-7xl lg:text-8xl text-ink-50 mb-10 leading-[1.05]"
            >
              Thoughtful conversation,
              <br />
              <span className="text-gradient-copper italic">beautifully simple.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg md:text-xl text-ink-400 max-w-2xl mx-auto mb-14 leading-relaxed"
            >
              Aether is a calm, considered space for AI conversation.
              No noise, no distractions — just you and your thoughts.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2 }}>
                <Link to="/chat" className="btn-primary flex items-center gap-2 px-8 py-4 text-base">
                  Start a conversation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2 }}>
                <Link to="/explore" className="btn-secondary px-8 py-4 text-base">
                  Explore models
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-ink-800/40 bg-ink-900/30">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '4', label: 'Specialized models' },
              { value: '128K', label: 'Context window' },
              { value: '0', label: 'Tracking pixels' },
              { value: '∞', label: 'Conversations' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className="text-3xl md:text-4xl font-serif text-gradient-gold mb-2">{stat.value}</div>
                <div className="text-sm text-ink-500">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="relative py-24">
        <Backdrop variant="glow" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.blockquote
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="serif-display text-2xl md:text-3xl text-ink-300 italic leading-relaxed"
          >
            &ldquo;The best interfaces don&rsquo;t ask for attention.
            <br />
            They earn it by getting out of the way.&rdquo;
          </motion.blockquote>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-10"
          >
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-copper to-transparent mx-auto mb-5" />
            <span className="text-xs text-ink-600 uppercase tracking-[0.4em]">The Aether philosophy</span>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          variants={fadeUp}
          className="text-center mb-20"
        >
          <h2 className="serif-display text-4xl md:text-5xl text-ink-100 mb-6">
            Designed for <span className="text-gradient-copper italic">focus</span>
          </h2>
          <p className="text-ink-500 max-w-lg mx-auto text-lg">
            Every detail considered. Every interaction intentional.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: MessageSquare,
              title: 'Conversations that flow',
              description: 'Natural, context-aware dialogue that feels less like querying a machine and more like talking with a thoughtful colleague.',
            },
            {
              icon: Shield,
              title: 'Private by design',
              description: 'Your conversations stay yours. We believe in privacy that\'s felt, not just promised.',
            },
            {
              icon: Zap,
              title: 'Fast when it matters',
              description: 'From quick answers to deep reasoning, Aether adapts to the pace you need.',
            },
            {
              icon: PenTool,
              title: 'Writing assistance',
              description: 'Draft, edit, and refine your words with an AI that understands tone and intent.',
            },
            {
              icon: Search,
              title: 'Deep research',
              description: 'Explore complex topics with models trained to think critically and cite sources.',
            },
            {
              icon: Bot,
              title: 'Code companion',
              description: 'A dedicated coding model that understands your stack and helps you ship faster.',
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="card-gradient-border card-interactive p-8"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-copper/20 to-gold/10 border border-copper/20 flex items-center justify-center mb-6"
              >
                <feature.icon className="w-6 h-6 text-gold" />
              </motion.div>
              <h3 className="text-xl font-medium text-ink-100 mb-3">{feature.title}</h3>
              <p className="text-ink-500 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-ink-800/40 bg-ink-900/20 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <h2 className="serif-display text-4xl md:text-5xl text-ink-100 mb-6">
              How it <span className="text-gradient-gold italic">works</span>
            </h2>
            <p className="text-ink-500 max-w-lg mx-auto text-lg">
              Three steps. That&rsquo;s it.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Open a chat', description: 'No sign-up. No friction. Just click and start typing.' },
              { step: '02', title: 'Pick your model', description: 'Choose from four specialized models tuned for different tasks.' },
              { step: '03', title: 'Start thinking', description: 'Ask questions, explore ideas, or just think out loud.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
                className="text-center"
              >
                <div className="serif-display text-6xl text-gradient-copper mb-4">{item.step}</div>
                <h3 className="text-xl font-medium text-ink-100 mb-3">{item.title}</h3>
                <p className="text-ink-500 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="serif-display text-4xl md:text-5xl text-ink-100 mb-6">
            Loved by <span className="text-gradient-copper italic">thinkers</span>
          </h2>
          <p className="text-ink-500 max-w-lg mx-auto text-lg">
            Don&rsquo;t just take our word for it.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="card-gradient-border p-6"
            >
              <Quote className="w-6 h-6 text-gold/60 mb-4" />
              <p className="text-ink-300 italic leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
              <div>
                <div className="text-sm font-medium text-ink-200">{t.author}</div>
                <div className="text-xs text-ink-600">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Models preview */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="card-gradient-border p-8 md:p-14 relative overflow-hidden"
        >
          <Backdrop variant="glow" />
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-md">
              <div className="flex items-center gap-2 mb-4">
                <Layers className="w-4 h-4 text-gold" />
                <span className="text-xs text-gold font-medium uppercase tracking-[0.3em]">Model lineup</span>
              </div>
              <h2 className="serif-display text-3xl md:text-4xl text-ink-100 mb-4">
                Right model for every task
              </h2>
              <p className="text-ink-500 leading-relaxed">
                From quick answers to complex reasoning, choose the Aether model that fits your needs.
              </p>
            </div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2 }}>
              <Link to="/explore" className="btn-secondary flex items-center gap-2 shrink-0 px-6 py-3">
                <Compass className="w-4 h-4" />
                View all models
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="serif-display text-4xl md:text-5xl text-ink-100 mb-6">
            Questions?
          </h2>
        </motion.div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="card-gradient-border p-6"
            >
              <h3 className="text-lg font-medium text-ink-100 mb-2">{faq.q}</h3>
              <p className="text-ink-500 leading-relaxed">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <Backdrop variant="glow" />
        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-16 h-16 rounded-3xl bg-gradient-to-br from-copper/30 to-gold/20 border border-copper/30 flex items-center justify-center mx-auto mb-10"
            >
              <Sparkles className="w-8 h-8 text-gold" />
            </motion.div>
            <h2 className="serif-display text-4xl md:text-5xl text-ink-100 mb-6">
              Begin your next <span className="text-gradient-copper italic">conversation</span>
            </h2>
            <p className="text-ink-500 mb-12 max-w-md mx-auto text-lg">
              No sign-up required. Just open a chat and start thinking.
            </p>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2 }} className="inline-block">
              <Link to="/chat" className="btn-primary inline-flex items-center gap-2 px-10 py-4 text-base">
                Open Aether
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink-800/40 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-copper/30 to-gold/20 border border-copper/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-gold" />
            </div>
            <span className="serif-display text-lg text-ink-300">Aether</span>
          </div>
          <p className="text-sm text-ink-600">© 2025 Aether. Thoughtfully made.</p>
        </div>
      </footer>
    </div>
  );
}
