import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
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
      <div className="flex-1 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl w-full text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-7 h-7 text-accent" />
            </div>
            <h2 className="font-serif text-3xl text-ink-100 mb-3">Where shall we begin?</h2>
            <p className="text-ink-400 mb-10 max-w-md mx-auto">
              Ask a question, explore an idea, or start with one of these:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              {STARTER_PROMPTS.slice(0, 4).map((category, ci) => (
                <div key={ci} className="surface p-4">
                  <div className="text-xs text-ink-500 uppercase tracking-wider mb-2">
                    {category.category}
                  </div>
                  <div className="space-y-1.5">
                    {category.prompts.slice(0, 2).map((prompt, pi) => (
                      <button
                        key={pi}
                        onClick={() => onStarterPrompt(prompt)}
                        className="block w-full text-left text-sm text-ink-300 hover:text-ink-100 py-1.5 px-2 -mx-2 rounded-md hover:bg-ink-800 transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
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
        <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
          {messages.map(message => (
            <MessageBubble key={message.id} message={message} />
          ))}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-4"
            >
              <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-accent animate-pulse-soft" />
              </div>
              <div className="flex-1">
                <div className="inline-block px-4 py-3 rounded-2xl rounded-tl-md bg-ink-900 border border-ink-800">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-ink-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-ink-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-ink-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <MessageInput onSend={onSend} isLoading={isLoading} />
    </div>
  );
}
