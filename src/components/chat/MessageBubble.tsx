import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, User, Copy, Check, ThumbsUp, ThumbsDown, RefreshCw } from 'lucide-react';
import type { Message } from '../../types';
import { useToast } from '../ui/Toast';

interface MessageBubbleProps {
  message: Message;
  onRegenerate?: () => void;
}

export function MessageBubble({ message, onRegenerate }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const [rating, setRating] = useState<'up' | 'down' | null>(null);
  const { toast } = useToast();
  const isUser = message.role === 'user';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    toast('Copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRate = (dir: 'up' | 'down') => {
    setRating(rating === dir ? null : dir);
    if (rating !== dir) {
      toast(dir === 'up' ? 'Thanks for the feedback' : 'Noted, we\'ll improve', 'info');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`group flex gap-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <motion.div
        whileHover={{ scale: 1.08, rotate: 3 }}
        transition={{ duration: 0.3 }}
        className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
          isUser ? 'bg-ink-700' : 'bg-gradient-to-br from-copper/30 to-copper/10 border border-copper/20'
        }`}
      >
        {isUser ? (
          <User className="w-4 h-4 text-ink-300" />
        ) : (
          <Sparkles className="w-4 h-4 text-copper-soft" />
        )}
      </motion.div>

      <div className={`flex-1 max-w-xl min-w-0 ${isUser ? 'text-right' : 'text-left'}`}>
        <div
          className={`inline-block text-left px-5 py-4 rounded-2xl ${
            isUser
              ? 'bg-ink-800 text-ink-100 rounded-tr-md'
              : 'bg-ink-900 border border-ink-800 text-ink-200 rounded-tl-md'
          }`}
        >
          <div className="whitespace-pre-wrap text-[15px] leading-relaxed break-words">
            {message.content}
          </div>
        </div>

        <div className={`flex items-center gap-1 mt-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
          <span className="text-xs text-ink-600 mr-2">
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>

          <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-lg text-ink-500 hover:text-ink-300 hover:bg-ink-800 transition-all duration-300"
              title="Copy"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            {!isUser && (
              <>
                <button
                  onClick={() => handleRate('up')}
                  className={`p-1.5 rounded-lg transition-all duration-300 ${
                    rating === 'up' ? 'text-green-400 bg-green-400/10' : 'text-ink-500 hover:text-ink-300 hover:bg-ink-800'
                  }`}
                  title="Good response"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleRate('down')}
                  className={`p-1.5 rounded-lg transition-all duration-300 ${
                    rating === 'down' ? 'text-red-400 bg-red-400/10' : 'text-ink-500 hover:text-ink-300 hover:bg-ink-800'
                  }`}
                  title="Bad response"
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                </button>
                {onRegenerate && (
                  <button
                    onClick={onRegenerate}
                    className="p-1.5 rounded-lg text-ink-500 hover:text-ink-300 hover:bg-ink-800 transition-all duration-300"
                    title="Regenerate"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
