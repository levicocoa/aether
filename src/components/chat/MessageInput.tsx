import { useState, useRef, useEffect } from 'react';
import { ArrowUp, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface MessageInputProps {
  onSend: (content: string) => void;
  isLoading: boolean;
  placeholder?: string;
}

export function MessageInput({ onSend, isLoading, placeholder = 'Message Aether…' }: MessageInputProps) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [value]);

  const handleSubmit = () => {
    if (value.trim() && !isLoading) {
      onSend(value.trim());
      setValue('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="p-6 md:p-8 border-t border-ink-800/40 bg-ink-950/90 backdrop-blur-xl">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <textarea
            ref={textareaRef}
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            rows={1}
            disabled={isLoading}
            className="input-field w-full resize-none pr-14 py-4 text-[15px] leading-relaxed max-h-[200px]"
            style={{ minHeight: '56px' }}
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={handleSubmit}
            disabled={!value.trim() || isLoading}
            className="absolute right-2.5 bottom-2.5 w-9 h-9 rounded-xl bg-copper text-ink-50 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-copper/25 hover:bg-copper-soft"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ArrowUp className="w-4 h-4" />
            )}
          </motion.button>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center mt-4"
        >
          <span className="text-xs text-ink-600">
            Aether can make mistakes. Consider checking important information.
          </span>
        </motion.div>
      </div>
    </div>
  );
}
