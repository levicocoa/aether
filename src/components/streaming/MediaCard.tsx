import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Play, Plus } from 'lucide-react';
import type { MediaTitle } from '../../data/catalog';

interface MediaCardProps {
  title: MediaTitle;
  inList: boolean;
  onOpen: (title: MediaTitle) => void;
  onPlay: (title: MediaTitle) => void;
  onToggleList: (title: MediaTitle) => void;
  fluid?: boolean;
  rank?: number;
  progress?: number;
}

export function MediaCard({
  title,
  inList,
  onOpen,
  onPlay,
  onToggleList,
  fluid = false,
  rank,
  progress,
}: MediaCardProps) {
  const [preview, setPreview] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const showPreview = () => {
    clearTimer();
    timer.current = setTimeout(() => setPreview(true), 550);
  };

  const hidePreview = () => {
    clearTimer();
    setPreview(false);
  };

  useEffect(() => clearTimer, []);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -7, scale: 1.025 }}
      transition={{ duration: 0.3 }}
      className={`group relative ${fluid ? 'w-full' : 'w-60 shrink-0 sm:w-72'} cursor-pointer snap-start outline-none`}
      onMouseEnter={showPreview}
      onMouseLeave={hidePreview}
      onFocus={showPreview}
      onBlur={hidePreview}
      onClick={() => onOpen(title)}
      onKeyDown={(event) => {
        if (event.target === event.currentTarget && event.key === 'Enter') {
          onOpen(title);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${title.title}`}
    >
      {rank && (
        <motion.span
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="pointer-events-none absolute -left-2 -top-5 z-20 text-7xl font-black leading-none"
          style={{ WebkitTextStroke: '2px rgba(255,255,255,0.38)', color: 'rgba(0,0,0,0.55)' }}
        >
          {rank}
        </motion.span>
      )}
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-zinc-900 shadow-2xl shadow-black/40 transition-colors group-hover:border-white/30">
        <motion.img
          src={title.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          animate={preview ? { scale: 1.12, x: -10 } : { scale: 1, x: 0 }}
          transition={{ duration: preview ? 7 : 0.4, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
        <AnimatePresence mode="wait">
          {preview ? (
            <motion.div
              key="preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col justify-between p-4"
            >
              <div className="flex items-center justify-between">
                <span className="rounded bg-black/60 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur">
                  Trailer
                </span>
                <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-white/70">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-500" />
                  Preview
                </span>
              </div>
              <div>
                <p className="mb-3 line-clamp-2 text-sm font-semibold text-white">{title.title}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`${progress ? 'Resume' : 'Play'} ${title.title}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      onPlay(title);
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-110"
                  >
                    <Play className="ml-0.5 h-3.5 w-3.5" fill="currentColor" />
                  </button>
                  <button
                    type="button"
                    aria-label={inList ? `Remove ${title.title} from My List` : `Add ${title.title} to My List`}
                    onClick={(event) => {
                      event.stopPropagation();
                      onToggleList(title);
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur transition-colors hover:border-white hover:bg-black/60"
                  >
                    {inList ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    aria-label={`More information about ${title.title}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      onOpen(title);
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur transition-colors hover:border-white hover:bg-black/60"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  <div className="ml-auto h-1 w-20 overflow-hidden rounded-full bg-white/20">
                    <motion.div
                      initial={{ width: '0%' }}
                      animate={{ width: '72%' }}
                      transition={{ duration: 7, ease: 'linear' }}
                      className="h-full rounded-full bg-rose-500"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="meta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-x-0 bottom-0 p-4"
            >
              <p className="truncate font-semibold text-white">{title.title}</p>
              <div className="mt-1 flex items-center gap-2 text-xs text-white/60">
                {typeof progress === 'number' ? (
                  <span className="font-medium text-white/80">Resume • {Math.round(progress)}% watched</span>
                ) : (
                  <>
                    <span>{title.genres[0]}</span>
                    <span>•</span>
                    <span>{title.year}</span>
                  </>
                )}
                <span className="ml-auto rounded border border-white/20 px-1.5 py-0.5 text-[9px] font-semibold">
                  {title.maturity}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {typeof progress === 'number' && (
          <div className="absolute inset-x-0 bottom-0 z-10 h-1 bg-white/20">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${progress}%` }}
              className="h-full bg-rose-500"
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}
