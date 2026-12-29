import { motion } from 'framer-motion';
import { Sparkles, User } from 'lucide-react';
import type { Message } from '../../types';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
          isUser ? 'bg-ink-700' : 'bg-accent/15'
        }`}
      >
        {isUser ? (
          <User className="w-4 h-4 text-ink-300" />
        ) : (
          <Sparkles className="w-4 h-4 text-accent" />
        )}
      </div>

      <div className={`flex-1 max-w-3xl ${isUser ? 'text-right' : 'text-left'}`}>
        <div
          className={`inline-block text-left px-4 py-3 rounded-2xl ${
            isUser
              ? 'bg-ink-800 text-ink-100 rounded-tr-md'
              : 'bg-ink-900 border border-ink-800 text-ink-200 rounded-tl-md'
          }`}
        >
          <div className="whitespace-pre-wrap text-[15px] leading-relaxed">
            {message.content}
          </div>
        </div>
        <div className={`text-xs text-ink-600 mt-1.5 px-1 ${isUser ? 'text-right' : 'text-left'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          {message.model && !isUser && (
            <span className="ml-2">· {message.model}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
