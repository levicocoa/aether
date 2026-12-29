import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, MessageSquare, Compass, Shield, Zap, Layers, Globe } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export function HomePage() {
  return (
    <div className="flex-1 overflow-y-auto">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/40 via-ink-950 to-ink-950" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />
        <div className="relative max-w-6xl mx-auto px-6 py-28 md:py-40 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ink-900/80 border border-ink-800/50 text-sm text-ink-300 mb-10 backdrop-blur-sm"
            >
              <motion.span
                animate={{ rotate: [0, 180, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="w-4 h-4 text-accent" />
              </motion.span>
              Introducing Aether 1
            </motion.div>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-serif text-5xl md:text-7xl lg:text-8xl text-ink-50 mb-8 leading-[1.05]"
            >
              Thoughtful conversation,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-accent-soft to-accent">
                beautifully simple.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="text-lg md:text-xl text-ink-400 max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              Aether is a calm, considered space for AI conversation.
              No noise, no distractions — just you and your thoughts.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link to="/chat" className="btn-primary flex items-center gap-2 px-8 py-4 text-base">
                  Start a conversation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link to="/explore" className="btn-secondary px-8 py-4 text-base">
                  Explore models
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-ink-800/30 bg-ink-900/30">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '4', label: 'Specialized models' },
              { value: '128K', label: 'Context window' },
              { value: '100%', label: 'Private by design' },
              { value: '∞', label: 'Conversations' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-serif text-accent mb-1">{stat.value}</div>
                <div className="text-sm text-ink-500">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          variants={fadeUp}
          className="text-center mb-20"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-ink-100 mb-6">
            Designed for focus
          </h2>
          <p className="text-ink-400 max-w-lg mx-auto text-lg">
            Every detail considered. Every interaction intentional.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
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
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="card card-hover p-8"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center mb-6"
              >
                <feature.icon className="w-6 h-6 text-accent" />
              </motion.div>
              <h3 className="text-xl font-medium text-ink-100 mb-3">{feature.title}</h3>
              <p className="text-ink-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Models preview */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="card p-8 md:p-14 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-md">
              <div className="flex items-center gap-2 mb-4">
                <Layers className="w-5 h-5 text-accent" />
                <span className="text-sm text-accent font-medium">Model lineup</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl text-ink-100 mb-4">
                Right model for every task
              </h2>
              <p className="text-ink-400 leading-relaxed">
                From quick answers to complex reasoning, choose the Aether model that fits your needs.
              </p>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Link to="/explore" className="btn-secondary flex items-center gap-2 shrink-0 px-6 py-3">
                <Compass className="w-4 h-4" />
                View all models
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-16 h-16 rounded-3xl bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center mx-auto mb-8"
          >
            <Globe className="w-8 h-8 text-accent" />
          </motion.div>
          <h2 className="font-serif text-4xl md:text-5xl text-ink-100 mb-6">
            Begin your next conversation
          </h2>
          <p className="text-ink-400 mb-10 max-w-md mx-auto text-lg">
            No sign-up required. Just open a chat and start thinking.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} className="inline-block">
            <Link to="/chat" className="btn-primary inline-flex items-center gap-2 px-10 py-4 text-base">
              Open Aether
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink-800/30 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
            <span className="font-serif text-lg text-ink-300">Aether</span>
          </div>
          <p className="text-sm text-ink-600">© 2025 Aether. Thoughtfully made.</p>
        </div>
      </footer>
    </div>
  );
}
