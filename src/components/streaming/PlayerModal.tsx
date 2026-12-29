import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Settings,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { MediaTitle } from '../../data/catalog';

interface PlayerModalProps {
  title: MediaTitle;
  initialProgress?: number;
  onClose: () => void;
  onProgress: (id: string, progress: number) => void;
  onNext: () => void;
}

const formatTime = (value: number) => {
  const seconds = Math.max(0, Math.floor(value));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remaining = seconds % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(remaining).padStart(2, '0')}`;
  }
  return `${minutes}:${String(remaining).padStart(2, '0')}`;
};

export function PlayerModal({
  title,
  initialProgress = 8,
  onClose,
  onProgress,
  onNext,
}: PlayerModalProps) {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(initialProgress);
  const [volume, setVolume] = useState(65);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [subtitles, setSubtitles] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const [quality, setQuality] = useState('Auto 1080p');
  const playerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(progress);
  const onProgressRef = useRef(onProgress);
  const onNextRef = useRef(onNext);
  const duration = title.runtime * 60;
  const currentTime = (progress / 100) * duration;
  const nearEnd = progress >= 95;
  const showSkipIntro = progress > 4 && progress < 22;

  const togglePlay = useCallback(() => setPlaying((value) => !value), []);
  const skip = useCallback(
    (seconds: number) => {
      setProgress((value) => Math.min(100, Math.max(0, value + (seconds / duration) * 100)));
    },
    [duration],
  );
  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await playerRef.current?.requestFullscreen();
      }
    } catch {
      setFullscreen((value) => !value);
    }
  }, []);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    onProgressRef.current = onProgress;
  }, [onProgress]);

  useEffect(() => {
    onNextRef.current = onNext;
  }, [onNext]);

  useEffect(() => {
    if (!playing) {
      return;
    }
    const interval = setInterval(() => {
      setProgress((value) => Math.min(100, value + 0.08 * speed));
    }, 250);
    return () => clearInterval(interval);
  }, [playing, speed]);

  useEffect(() => {
    if (progress >= 100) {
      setPlaying(false);
    }
  }, [progress]);

  useEffect(() => {
    const interval = setInterval(() => {
      onProgressRef.current(title.id, progressRef.current);
    }, 2000);
    return () => {
      clearInterval(interval);
      onProgressRef.current(title.id, progressRef.current);
    };
  }, [title.id]);

  useEffect(() => {
    if (!autoplay || !nearEnd) {
      return;
    }
    const timeout = setTimeout(() => onNextRef.current(), 1800);
    return () => clearTimeout(timeout);
  }, [autoplay, nearEnd]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.target instanceof HTMLInputElement) {
        return;
      }
      if (event.code === 'Space') {
        event.preventDefault();
        togglePlay();
      }
      if (event.key === 'ArrowRight') {
        skip(10);
      }
      if (event.key === 'ArrowLeft') {
        skip(-10);
      }
      if (event.key.toLowerCase() === 'm') {
        setMuted((value) => !value);
      }
      if (event.key.toLowerCase() === 'c') {
        setSubtitles((value) => !value);
      }
      if (event.key.toLowerCase() === 'f') {
        event.preventDefault();
        void toggleFullscreen();
      }
      if (event.key.toLowerCase() === 'n') {
        onNextRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, skip, toggleFullscreen, togglePlay]);

  useEffect(() => {
    const handleFullscreenChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <motion.div
      ref={playerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] overflow-hidden bg-black"
    >
      <motion.img
        key={title.backdrop}
        src={title.backdrop}
        alt=""
        initial={{ scale: 1.04, opacity: 0 }}
        animate={{ scale: playing ? 1.12 : 1.04, opacity: 0.72 }}
        transition={{ duration: playing ? 24 : 0.6, repeat: playing ? Infinity : 0, repeatType: 'mirror' }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-black/25" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
      <button
        type="button"
        aria-label={playing ? 'Pause simulated playback' : 'Resume simulated playback'}
        onClick={togglePlay}
        className="absolute inset-0 z-10 cursor-pointer"
      />

      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-5 sm:p-7">
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-3 rounded-full bg-black/30 px-3 py-2 text-sm font-medium text-white/80 backdrop-blur transition-colors hover:bg-black/60 hover:text-white"
        >
          <X className="h-5 w-5" />
          <span className="hidden sm:inline">Back to browse</span>
        </button>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60 backdrop-blur">
          <span className={`h-1.5 w-1.5 rounded-full ${playing ? 'animate-pulse bg-rose-500' : 'bg-white/40'}`} />
          Simulated playback
        </div>
      </div>

      <AnimatePresence>
        {showSkipIntro && (
          <motion.button
            type="button"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            onClick={() => setProgress(25)}
            className="absolute right-5 top-24 z-20 flex items-center gap-2 rounded-md border border-white/40 bg-black/50 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white hover:text-black sm:right-8"
          >
            Skip Intro
            <SkipForward className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!playing && (
            <motion.button
              key="paused"
              type="button"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              onClick={togglePlay}
              className="pointer-events-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-md transition-transform hover:scale-110"
              aria-label="Resume simulated playback"
            >
              <Play className="ml-1 h-8 w-8" fill="currentColor" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {subtitles && playing && (
          <div className="pointer-events-none absolute inset-x-0 bottom-44 z-20 flex justify-center px-6">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded bg-black/70 px-3 py-1.5 text-center text-sm text-white sm:text-base"
            >
              …and that’s when the signal changed.
            </motion.p>
          </div>
        )}
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-6 pt-28 sm:px-8 sm:pb-8">
        <div className="mb-4">
          <p className="text-lg font-semibold text-white sm:text-xl">{title.title}</p>
          <p className="mt-1 text-xs text-white/45">Demo title • no media is streamed</p>
        </div>

        <input
          aria-label="Playback progress"
          type="range"
          min="0"
          max="100"
          step="0.1"
          value={progress}
          onChange={(event) => setProgress(Number(event.target.value))}
          className="player-range w-full"
        />

        <div className="mt-4 flex items-center gap-2 sm:gap-4">
          <span className="hidden whitespace-nowrap text-xs tabular-nums text-white/65 sm:inline">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
          <button
            type="button"
            aria-label="Back 10 seconds"
            onClick={() => skip(-10)}
            className="player-icon hidden sm:flex"
          >
            <RotateCcw className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label={playing ? 'Pause simulated playback' : 'Play simulated playback'}
            onClick={togglePlay}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-110"
          >
            {playing ? <Pause className="h-5 w-5" fill="currentColor" /> : <Play className="ml-0.5 h-5 w-5" fill="currentColor" />}
          </button>
          <button
            type="button"
            aria-label="Forward 10 seconds"
            onClick={() => skip(10)}
            className="player-icon hidden sm:flex"
          >
            <RotateCw className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={muted ? 'Unmute' : 'Mute'}
              onClick={() => setMuted((value) => !value)}
              className="player-icon"
            >
              {muted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
            <input
              aria-label="Volume"
              type="range"
              min="0"
              max="100"
              value={muted ? 0 : volume}
              onChange={(event) => {
                setVolume(Number(event.target.value));
                setMuted(false);
              }}
              className="player-range hidden w-20 sm:block"
            />
          </div>

          <button
            type="button"
            aria-label={subtitles ? 'Turn subtitles off' : 'Turn subtitles on'}
            aria-pressed={subtitles}
            onClick={() => setSubtitles((value) => !value)}
            className={`player-icon text-[11px] font-bold ${subtitles ? 'text-rose-400' : ''}`}
          >
            CC
          </button>
          <button
            type="button"
            aria-label="Play next title"
            onClick={onNext}
            className="player-icon"
          >
            <SkipForward className="h-5 w-5" />
          </button>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              aria-label="Playback settings"
              onClick={() => setSettingsOpen((value) => !value)}
              className={`player-icon ${settingsOpen ? 'text-rose-400' : ''}`}
            >
              <Settings className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              onClick={toggleFullscreen}
              className="player-icon"
            >
              {fullscreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {settingsOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="absolute bottom-28 right-5 max-h-[70vh] w-72 overflow-y-auto rounded-xl border border-white/10 bg-zinc-950/95 p-4 shadow-2xl backdrop-blur-xl sm:right-8"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/45">Playback speed</p>
              <div className="grid grid-cols-4 gap-2">
                {[0.5, 1, 1.5, 2].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setSpeed(value)}
                    className={`rounded-md px-2 py-2 text-xs font-semibold transition-colors ${
                      speed === value ? 'bg-white text-black' : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {value}×
                  </button>
                ))}
              </div>
              <p className="mb-3 mt-5 text-xs font-semibold uppercase tracking-wider text-white/45">Quality</p>
              <div className="grid grid-cols-2 gap-2">
                {['Auto 1080p', '1080p', '720p', '480p'].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setQuality(value)}
                    className={`rounded-md px-2 py-2 text-xs font-semibold transition-colors ${
                      quality === value ? 'bg-white text-black' : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
              <div className="mt-5 space-y-3 border-t border-white/10 pt-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-white/45">Subtitles</span>
                  <button
                    type="button"
                    onClick={() => setSubtitles((value) => !value)}
                    className="rounded-md bg-white/10 px-3 py-1 text-xs font-semibold text-white/80 transition-colors hover:bg-white/20"
                  >
                    {subtitles ? 'English' : 'Off'}
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/45">Autoplay next</span>
                  <button
                    type="button"
                    onClick={() => setAutoplay((value) => !value)}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      autoplay ? 'bg-rose-500 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {autoplay ? 'On' : 'Off'}
                  </button>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">Audio</span>
                  <span className="text-white/80">{muted ? 'Muted' : `${volume}%`}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
