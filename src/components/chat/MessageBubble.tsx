import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, ThumbsUp, ThumbsDown, RefreshCw, Bot, User } from 'lucide-react';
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
    toast('copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRate = (dir: 'up' | 'down') => {
    setRating(rating === dir ? null : dir);
    if (rating !== dir) {
      toast(dir === 'up' ? 'thanks for feedback' : 'noted', 'info');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`group flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-mono text-xs ${
        isUser ? 'bg-ink-700 text-ink-300' : 'bg-amber/10 border border-amber/20 text-amber'
      }`}>
        {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
      </div>

      <div className={`flex-1 max-w-xl min-w-0 ${isUser ? 'text-right' : 'text-left'}`}>
        <div className="mb-1">
          <span className={`font-mono text-xs ${isUser ? 'text-ink-500' : 'text-amber/60'}`}>
            {isUser ? 'you' : 'aether'} @ {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        <div
          className={`inline-block text-left px-4 py-3 rounded-lg font-mono text-sm leading-relaxed ${
            isUser
              ? 'bg-ink-800 text-ink-100'
              : 'bg-ink-900 border border-ink-800 text-ink-200'
          }`}
        >
          <div className="whitespace-pre-wrap break-words">
            {message.content}
          </div>
        </div>

        <div className={`flex items-center gap-1 mt-1.5 ${isUser ? 'justify-end' : 'justify-start'}`}>
          <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={handleCopy}
              className="p-1 rounded text-ink-500 hover:text-ink-300 hover:bg-ink-800 transition-colors"
              title="copy"
            >
              {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
            </button>
            {!isUser && (
              <>
                <button
                  onClick={() => handleRate('up')}
                  className={`p-1 rounded transition-colors ${
                    rating === 'up' ? 'text-green-400' : 'text-ink-500 hover:text-ink-300 hover:bg-ink-800'
                  }`}
                  title="good"
                >
                  <ThumbsUp className="w-3 h-3" />
                </button>
                <button
                  onClick={() => handleRate('down')}
                  className={`p-1 rounded transition-colors ${
                    rating === 'down' ? 'text-red-400' : 'text-ink-500 hover:text-ink-300 hover:bg-ink-800'
                  }`}
                  title="bad"
                >
                  <ThumbsDown className="w-3 h-3" />
                </button>
                {onRegenerate && (
                  <button
                    onClick={onRegenerate}
                    className="p-1 rounded text-ink-500 hover:text-ink-300 hover:bg-ink-800 transition-colors"
                    title="regenerate"
                  >
                    <RefreshCw className="w-3 h-3" />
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
