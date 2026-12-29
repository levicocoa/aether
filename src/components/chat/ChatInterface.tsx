import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Bot } from 'lucide-react';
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
      <div className="flex-1 flex flex-col min-h-0 scanlines">
        <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-xl w-full font-mono"
          >
            <div className="text-center mb-10">
              <div className="text-amber text-4xl mb-4">&gt;_</div>
              <h2 className="text-2xl md:text-3xl text-ink-100 mb-3">
                ready when you are<span className="animate-blink">_</span>
              </h2>
              <p className="text-ink-500 text-sm">
                // start a conversation or pick a prompt below
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STARTER_PROMPTS.slice(0, 4).map((category, ci) => (
                <motion.div
                  key={ci}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + ci * 0.08, duration: 0.4 }}
                  className="card p-4"
                >
                  <div className="label mb-2">// {category.category.toLowerCase().replace(' ', '_')}</div>
                  <div className="space-y-1">
                    {category.prompts.slice(0, 2).map((prompt, pi) => (
                      <button
                        key={pi}
                        onClick={() => onStarterPrompt(prompt)}
                        className="group flex items-center justify-between w-full text-left text-ink-400 hover:text-ink-100 py-1.5 px-2 -mx-2 rounded hover:bg-ink-800/60 transition-all text-sm"
                      >
                        <span className="truncate font-mono">$ {prompt}</span>
                        <span className="text-amber opacity-0 group-hover:opacity-100 transition-opacity ml-2">↵</span>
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
    <div className="flex-1 flex flex-col min-h-0 relative scanlines">
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto"
      >
        <div className="max-w-2xl mx-auto px-4 md:px-6 py-8 space-y-6 font-mono">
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
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-amber/10 border border-amber/20 flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5 text-amber animate-pulse-soft" />
                </div>
                <div>
                  <div className="font-mono text-xs text-amber/60 mb-1">aether</div>
                  <div className="inline-block px-4 py-3 rounded-lg bg-ink-900 border border-ink-800">
                    <div className="flex gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-amber animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-amber animate-bounce" style={{ animationDelay: '300ms' }} />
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
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToBottom}
            className="absolute bottom-24 right-6 w-9 h-9 rounded-lg bg-ink-800 border border-ink-700 text-ink-400 hover:text-ink-200 hover:bg-ink-700 flex items-center justify-center transition-all z-10 font-mono"
          >
            <ArrowDown className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <MessageInput onSend={onSend} isLoading={isLoading} />
    </div>
  );
}
