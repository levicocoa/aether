import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Play, Plus, ThumbsUp, X } from 'lucide-react';
import { formatRuntime, type MediaTitle } from '../../data/catalog';

interface DetailModalProps {
  title: MediaTitle;
  titles: MediaTitle[];
  inList: boolean;
  onClose: () => void;
  onPlay: (title: MediaTitle) => void;
  onSelect: (title: MediaTitle) => void;
  onToggleList: (title: MediaTitle) => void;
}

export function DetailModal({
  title,
  titles,
  inList,
  onClose,
  onPlay,
  onSelect,
  onToggleList,
}: DetailModalProps) {
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const related = titles
    .filter((item) => item.id !== title.id && item.genres.some((genre) => title.genres.includes(genre)))
    .slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        className="relative my-8 w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#141414] shadow-2xl shadow-black"
      >
        <button
          type="button"
          aria-label="Close details"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur transition-transform hover:scale-110"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative h-64 sm:h-80">
          <motion.img
            key={title.backdrop}
            src={title.backdrop}
            alt=""
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/20 to-black/10" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.35em] text-rose-400">
              Aether Original
            </p>
            <h2 className="max-w-xl text-3xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl">
              {title.title}
            </h2>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onPlay(title)}
                className="flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-bold text-black transition-all hover:scale-105 hover:bg-white/85"
              >
                <Play className="h-4 w-4" fill="currentColor" />
                Play
              </button>
              <button
                type="button"
                onClick={() => onToggleList(title)}
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/50 text-white transition-all hover:scale-110 hover:border-white"
                aria-label={inList ? 'Remove from My List' : 'Add to My List'}
              >
                {inList ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
              </button>
              <button
                type="button"
                onClick={() => setLiked((value) => !value)}
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all hover:scale-110 ${
                  liked ? 'border-rose-400 bg-rose-500/20 text-rose-400' : 'border-white/50 text-white hover:border-white'
                }`}
                aria-label={liked ? 'Unlike this title' : 'Like this title'}
                aria-pressed={liked}
              >
                <ThumbsUp className="h-4 w-4" fill={liked ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_220px]">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
              <span className="font-semibold text-emerald-400">{title.match}% Match</span>
              <span className="text-white/60">{title.year}</span>
              <span className="rounded border border-white/20 px-1.5 py-0.5 text-xs text-white/60">
                {title.maturity}
              </span>
              <span className="text-white/60">{formatRuntime(title.runtime)}</span>
              <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-white/70">HD</span>
            </div>
            <p className="leading-relaxed text-white/85">{title.description}</p>
            <p className="mt-5 text-sm leading-relaxed text-white/50">
              <span className="text-white/35">Cast: </span>
              {title.cast.join(', ')}
            </p>
          </div>
          <div className="space-y-4 text-sm">
            <p>
              <span className="text-white/35">Genres: </span>
              <span className="text-white/70">{title.genres.join(', ')}</span>
            </p>
            <p>
              <span className="text-white/35">This title is: </span>
              <span className="text-white/70">Gritty, Emotional, Suspenseful</span>
            </p>
            <p>
              <span className="text-white/35">Audio: </span>
              <span className="text-white/70">English, Spatial Audio</span>
            </p>
            <p>
              <span className="text-white/35">Subtitles: </span>
              <span className="text-white/70">English, Spanish, French</span>
            </p>
          </div>
        </div>

        <div className="px-6 pb-8 sm:px-8">
          <h3 className="mb-4 text-xl font-semibold text-white">More Like This</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item)}
                className="group text-left outline-none"
              >
                <div className="aspect-video overflow-hidden rounded-lg border border-white/10 bg-zinc-900">
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <p className="mt-2 font-medium text-white/90 transition-colors group-hover:text-white">{item.title}</p>
                <div className="mt-1 flex items-center gap-2 text-xs text-white/45">
                  <span className="text-emerald-400/80">{item.match}% Match</span>
                  <span>{formatRuntime(item.runtime)}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
