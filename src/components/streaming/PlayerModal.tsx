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
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { MediaTitle } from '../../data/catalog';

interface PlayerModalProps {
  title: MediaTitle;
  onClose: () => void;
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

export function PlayerModal({ title, onClose }: PlayerModalProps) {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(8);
  const [volume, setVolume] = useState(65);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const duration = title.runtime * 60;
  const currentTime = (progress / 100) * duration;

  const togglePlay = useCallback(() => setPlaying((value) => !value), []);
  const skip = useCallback(
    (seconds: number) => {
      setProgress((value) => Math.min(100, Math.max(0, value + (seconds / duration) * 100)));
    },
    [duration],
  );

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
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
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
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, skip, togglePlay]);

  useEffect(() => {
    const handleFullscreenChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await playerRef.current?.requestFullscreen();
      }
    } catch {
      setFullscreen((value) => !value);
    }
  };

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
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />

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

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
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

        <div className="mt-4 flex items-center gap-3 sm:gap-5">
          <span className="whitespace-nowrap text-xs tabular-nums text-white/65">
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
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-110"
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
              className="absolute bottom-28 right-5 w-64 rounded-xl border border-white/10 bg-zinc-950/95 p-4 shadow-2xl backdrop-blur-xl sm:right-8"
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
              <div className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/45">Audio</span>
                  <span className="text-white/80">{muted ? 'Muted' : `${volume}%`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">Subtitles</span>
                  <span className="text-white/80">Off</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">Quality</span>
                  <span className="text-white/80">Auto 1080p</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
