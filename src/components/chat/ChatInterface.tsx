import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ArrowDown } from 'lucide-react';
import type { Message } from '../../types';
import { MessageBubble } from './MessageBubble';
import { MessageInput } from './MessageInput';
import { STARTER_PROMPTS } from '../../data/prompts';

interface ChatInterfaceProps {
  messages: Message[];
  isLoading: boolean;
  onSend: (content: string) => void;
  onStarterPrompt: (prompt: string) => void;
  onRegenerate: (messageId: string) => void;
  hasConversation: boolean;
}

export function ChatInterface({
  messages,
  isLoading,
  onSend,
  onStarterPrompt,
  onRegenerate,
  hasConversation,
}: ChatInterfaceProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    const isAtBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 100;
    setShowScrollBtn(!isAtBottom);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!hasConversation || messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl w-full text-center py-12"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-20 h-20 rounded-3xl bg-gradient-to-br from-copper/30 to-copper/10 border border-copper/20 flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-copper/10"
            >
              <Sparkles className="w-10 h-10 text-copper-soft" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="serif-display text-4xl md:text-5xl text-ink-100 mb-5"
            >
              Where shall we begin?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-ink-500 mb-14 max-w-md mx-auto text-lg"
            >
              Ask a question, explore an idea, or start with one of these:
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {STARTER_PROMPTS.slice(0, 4).map((category, ci) => (
                <motion.div
                  key={ci}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + ci * 0.12, duration: 0.5 }}
                  whileHover={{ y: -4 }}
                  className="card card-interactive p-5 cursor-pointer"
                >
                  <div className="text-[10px] text-copper-soft/70 uppercase tracking-[0.3em] mb-3 font-medium">
                    {category.category}
                  </div>
                  <div className="space-y-1">
                    {category.prompts.slice(0, 2).map((prompt, pi) => (
                      <button
                        key={pi}
                        onClick={() => onStarterPrompt(prompt)}
                        className="group flex items-center justify-between w-full text-left text-sm text-ink-400 hover:text-ink-100 py-2 px-3 -mx-3 rounded-xl hover:bg-ink-800/60 transition-all duration-300"
                      >
                        <span className="truncate">{prompt}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 shrink-0 ml-2 text-copper-soft" />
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
    <div className="flex-1 flex flex-col min-h-0 relative">
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto"
      >
        <div className="max-w-2xl mx-auto px-6 py-12 space-y-10">
          <AnimatePresence mode="popLayout">
            {messages.map((message, i) => (
              <MessageBubble
                key={message.id}
                message={message}
                onRegenerate={
                  message.role === 'assistant' && i > 0
                    ? () => onRegenerate(message.id)
                    : undefined
                }
              />
            ))}
          </AnimatePresence>
          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="flex gap-4"
              >
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-copper/30 to-copper/10 border border-copper/20 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-copper-soft animate-pulse-soft" />
                </div>
                <div className="flex-1">
                  <div className="inline-block px-5 py-4 rounded-2xl rounded-tl-md bg-ink-900 border border-ink-800">
                    <div className="flex gap-2">
                      <span className="w-2 h-2 rounded-full bg-copper/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 rounded-full bg-copper/60 animate-bounce" style={{ animationDelay: '200ms' }} />
                      <span className="w-2 h-2 rounded-full bg-copper/60 animate-bounce" style={{ animationDelay: '400ms' }} />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>
      </div>

      <AnimatePresence>
        {showScrollBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.3 }}
            onClick={scrollToBottom}
            className="absolute bottom-28 right-8 w-11 h-11 rounded-xl bg-ink-800 border border-ink-700 text-ink-400 hover:text-ink-200 hover:bg-ink-700 flex items-center justify-center shadow-xl transition-all duration-300 z-10"
          >
            <ArrowDown className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <MessageInput onSend={onSend} isLoading={isLoading} />
    </div>
  );
}
