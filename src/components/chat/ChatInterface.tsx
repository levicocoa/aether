import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import type { Message } from '../../types';
import { MessageBubble } from './MessageBubble';
import { MessageInput } from './MessageInput';
import { STARTER_PROMPTS } from '../../data/prompts';

interface ChatInterfaceProps {
  messages: Message[];
  isLoading: boolean;
  onSend: (content: string) => void;
  onStarterPrompt: (prompt: string) => void;
  hasConversation: boolean;
}

export function ChatInterface({
  messages,
  isLoading,
  onSend,
  onStarterPrompt,
  hasConversation,
}: ChatInterfaceProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!hasConversation || messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl w-full text-center py-8"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-20 h-20 rounded-3xl bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-accent/20"
            >
              <Sparkles className="w-10 h-10 text-accent" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-serif text-4xl md:text-5xl text-ink-100 mb-4"
            >
              Where shall we begin?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-ink-400 mb-12 max-w-md mx-auto text-lg"
            >
              Ask a question, explore an idea, or start with one of these:
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {STARTER_PROMPTS.slice(0, 4).map((category, ci) => (
                <motion.div
                  key={ci}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + ci * 0.1 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="card card-hover p-5 cursor-pointer"
                >
                  <div className="text-[11px] text-accent/70 uppercase tracking-widest mb-3 font-medium">
                    {category.category}
                  </div>
                  <div className="space-y-2">
                    {category.prompts.slice(0, 2).map((prompt, pi) => (
                      <button
                        key={pi}
                        onClick={() => onStarterPrompt(prompt)}
                        className="group flex items-center justify-between w-full text-left text-sm text-ink-300 hover:text-ink-100 py-2 px-3 -mx-3 rounded-xl hover:bg-ink-800/60 transition-all"
                      >
                        <span className="truncate">{prompt}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
        <MessageInput onSend={onSend} isLoading={isLoading} />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-8 space-y-8">
          <AnimatePresence mode="popLayout">
            {messages.map(message => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </AnimatePresence>
          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex gap-4"
              >
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4.5 h-4.5 text-accent animate-pulse-soft" />
                </div>
                <div className="flex-1">
                  <div className="inline-block px-5 py-4 rounded-3xl rounded-tl-lg bg-ink-900/80 border border-ink-800/50 backdrop-blur-sm">
                    <div className="flex gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-accent/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2.5 h-2.5 rounded-full bg-accent/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2.5 h-2.5 rounded-full bg-accent/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>
      </div>
      <MessageInput onSend={onSend} isLoading={isLoading} />
    </div>
  );
}
