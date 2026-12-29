import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, MessageSquare, Compass, Shield, Zap } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function HomePage() {
  return (
    <div className="flex-1 overflow-y-auto">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/50 to-ink-950" />
        <div className="relative max-w-5xl mx-auto px-6 py-24 md:py-32 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
            variants={fadeUp}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink-900 border border-ink-800 text-sm text-ink-300 mb-8">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              Introducing Aether 1
            </div>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.1 }}
            variants={fadeUp}
            className="font-serif text-5xl md:text-7xl text-ink-50 mb-6 leading-[1.1]"
          >
            Thoughtful conversation,
            <br />
            <span className="text-accent">beautifully simple.</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.2 }}
            variants={fadeUp}
            className="text-lg md:text-xl text-ink-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Aether is a calm, considered space for AI conversation.
            No noise, no distractions — just you and your thoughts.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.3 }}
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/chat" className="btn-primary flex items-center gap-2 px-6 py-3 text-base">
              Start a conversation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/explore" className="btn-secondary px-6 py-3 text-base">
              Explore models
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-ink-100 mb-4">
            Designed for focus
          </h2>
          <p className="text-ink-400 max-w-lg mx-auto">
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
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              variants={fadeUp}
              className="surface surface-hover p-6"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-lg font-medium text-ink-100 mb-2">{feature.title}</h3>
              <p className="text-ink-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Models preview */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          variants={fadeUp}
          className="surface p-8 md:p-12"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl text-ink-100 mb-3">
                Right model for every task
              </h2>
              <p className="text-ink-400 max-w-md">
                From quick answers to complex reasoning, choose the Aether model that fits your needs.
              </p>
            </div>
            <Link to="/explore" className="btn-secondary flex items-center gap-2 shrink-0">
              <Compass className="w-4 h-4" />
              View all models
            </Link>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          variants={fadeUp}
        >
          <h2 className="font-serif text-3xl md:text-4xl text-ink-100 mb-4">
            Begin your next conversation
          </h2>
          <p className="text-ink-400 mb-8 max-w-md mx-auto">
            No sign-up required. Just open a chat and start thinking.
          </p>
          <Link to="/chat" className="btn-primary inline-flex items-center gap-2 px-8 py-3.5 text-base">
            Open Aether
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink-800 py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-accent/20 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
            </div>
            <span className="font-serif text-ink-300">Aether</span>
          </div>
          <p className="text-sm text-ink-600">© 2025 Aether. Thoughtfully made.</p>
        </div>
      </footer>
    </div>
  );
}
