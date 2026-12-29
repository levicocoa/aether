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
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`flex gap-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${
          isUser ? 'bg-ink-700/80' : 'bg-gradient-to-br from-accent/30 to-accent/10'
        }`}
      >
        {isUser ? (
          <User className="w-4.5 h-4.5 text-ink-300" />
        ) : (
          <Sparkles className="w-4.5 h-4.5 text-accent" />
        )}
      </motion.div>

      <div className={`flex-1 max-w-2xl ${isUser ? 'text-right' : 'text-left'}`}>
        <motion.div
          whileHover={{ scale: 1.01 }}
          className={`inline-block text-left px-5 py-4 rounded-3xl ${
            isUser
              ? 'bg-gradient-to-br from-ink-700 to-ink-800 text-ink-100 rounded-tr-lg shadow-lg shadow-black/20'
              : 'bg-ink-900/80 border border-ink-800/50 text-ink-200 rounded-tl-lg backdrop-blur-sm'
          }`}
        >
          <div className="whitespace-pre-wrap text-[15px] leading-relaxed">
            {message.content}
          </div>
        </motion.div>
        <div className={`text-xs text-ink-600 mt-2 px-2 ${isUser ? 'text-right' : 'text-left'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          {message.model && !isUser && (
            <span className="ml-2">· {message.model}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
