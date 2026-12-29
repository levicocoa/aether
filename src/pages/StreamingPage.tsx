import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  Bell,
  Check,
  ChevronLeft,
  ChevronRight,
  Info,
  Play,
  Plus,
  Search,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  catalog,
  featuredTitle,
  formatRuntime,
  type MediaTitle,
} from '../data/catalog';
import { MediaCard } from '../components/streaming/MediaCard';
import { DetailModal } from '../components/streaming/DetailModal';
import { PlayerModal } from '../components/streaming/PlayerModal';

type NavItem = 'Home' | 'Series' | 'Films' | 'New & Popular' | 'Top 10' | 'Continue Watching' | 'Genres' | 'My List';

const navItems: NavItem[] = [
  'Home',
  'Series',
  'Films',
  'New & Popular',
  'Top 10',
  'Continue Watching',
  'Genres',
  'My List',
];

interface Row {
  title: string;
  ids: string[];
  ranked?: boolean;
  showProgress?: boolean;
}

const topTenIds = [...catalog]
  .sort((a, b) => b.match - a.match)
  .slice(0, 10)
  .map((item) => item.id);

const baseRows = [
  {
    title: 'Trending Now',
    ids: ['echoes-of-tomorrow', 'neon-requiem', 'silent-orbit', 'the-last-horizon', 'parallel', 'crimson-current'],
  },
  {
    title: 'Nova Originals',
    ids: ['echoes-of-tomorrow', 'silent-orbit', 'kingdom-of-ash', 'after-the-static', 'the-glass-city', 'deep-signal'],
  },
  {
    title: 'Critically Acclaimed',
    ids: ['small-worlds', 'the-last-horizon', 'north-of-nowhere', 'kingdom-of-ash', 'the-archivist', 'parallel'],
  },
  {
    title: 'Because you watched Echoes of Tomorrow',
    ids: ['silent-orbit', 'parallel', 'neon-requiem', 'after-the-static', 'the-glass-city', 'the-last-horizon'],
  },
  {
    title: 'New Releases',
    ids: ['velocity', 'deep-signal', 'parallel', 'neon-requiem', 'echoes-of-tomorrow', 'small-worlds'],
  },
];

const genreOptions = [
  'All',
  ...Array.from(new Set(catalog.flatMap((item) => item.genres))).sort(),
];

const readMyList = () => {
  try {
    const stored = localStorage.getItem('nova-my-list') ?? localStorage.getItem('aether-my-list');
    if (!stored) {
      return ['echoes-of-tomorrow', 'silent-orbit'];
    }
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
};

const readContinueWatching = (): Record<string, number> => {
  try {
    const stored = localStorage.getItem('nova-continue-watching');
    if (!stored) {
      return { 'echoes-of-tomorrow': 34, 'silent-orbit': 62 };
    }
    const parsed: unknown = JSON.parse(stored);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const result: Record<string, number> = {};
    Object.entries(parsed as Record<string, unknown>).forEach(([id, value]) => {
      if (typeof value === 'number' && value >= 0 && value < 100) {
        result[id] = value;
      }
    });
    return result;
  } catch {
    return {};
  }
};

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  onAction: () => void;
}

function EmptyState({ icon, title, description, onAction }: EmptyStateProps) {
  return (
    <section className="px-4 pt-16 sm:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-white/10 bg-white/5 px-6 py-20 text-center"
      >
        {icon}
        <h2 className="mt-4 text-2xl font-bold">{title}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-white/45">{description}</p>
        <button
          type="button"
          onClick={onAction}
          className="mt-6 rounded-md bg-white px-5 py-2.5 text-sm font-bold text-black transition-transform hover:scale-105"
        >
          Browse Trending
        </button>
      </motion.div>
    </section>
  );
}

interface MediaRowProps {
  row: Row;
  myList: string[];
  progress: Record<string, number>;
  onOpen: (title: MediaTitle) => void;
  onPlay: (title: MediaTitle) => void;
  onToggleList: (title: MediaTitle) => void;
}

function MediaRow({ row, myList, progress, onOpen, onPlay, onToggleList }: MediaRowProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const items = row.ids.flatMap((id) => {
    const item = catalog.find((title) => title.id === id);
    return item ? [item] : [];
  });

  const scroll = (direction: number) => {
    if (!scroller.current) {
      return;
    }
    scroller.current.scrollBy({
      left: direction * scroller.current.clientWidth * 0.85,
      behavior: 'smooth',
    });
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45 }}
      className="group/row relative mb-3"
    >
      <div className="mb-1 flex items-end justify-between px-4 sm:px-8 lg:px-12">
        <h2 className="text-lg font-semibold tracking-tight text-white/90 sm:text-xl">{row.title}</h2>
        <span className="text-xs text-white/25">{items.length} titles</span>
      </div>
      <div className="relative">
        <button
          type="button"
          aria-label={`Scroll ${row.title} left`}
          onClick={() => scroll(-1)}
          className="absolute left-2 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white opacity-0 backdrop-blur transition-opacity hover:bg-black group-hover/row:opacity-100 md:flex"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <div
          ref={scroller}
          className="no-scrollbar flex snap-x gap-3 overflow-x-auto scroll-smooth px-4 py-6 sm:gap-4 sm:px-8 lg:px-12"
        >
          {items.map((item, index) => (
            <MediaCard
              key={item.id}
              title={item}
              inList={myList.includes(item.id)}
              rank={row.ranked ? index + 1 : undefined}
              progress={row.showProgress ? progress[item.id] : undefined}
              onOpen={onOpen}
              onPlay={onPlay}
              onToggleList={onToggleList}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label={`Scroll ${row.title} right`}
          onClick={() => scroll(1)}
          className="absolute right-2 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white opacity-0 backdrop-blur transition-opacity hover:bg-black group-hover/row:opacity-100 md:flex"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </motion.section>
  );
}

export function StreamingPage() {
  const [activeNav, setActiveNav] = useState<NavItem>('Home');
  const [activeGenre, setActiveGenre] = useState('All');
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [selected, setSelected] = useState<MediaTitle | null>(null);
  const [playerTitle, setPlayerTitle] = useState<MediaTitle | null>(null);
  const [muted, setMuted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState('');
  const [myList, setMyList] = useState<string[]>(readMyList);
  const [continueWatching, setContinueWatching] = useState<Record<string, number>>(readContinueWatching);
  const { scrollY, scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const heroY = useTransform(scrollY, [0, 700], [0, 100]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    localStorage.setItem('nova-my-list', JSON.stringify(myList));
  }, [myList]);

  useEffect(() => {
    localStorage.setItem('nova-continue-watching', JSON.stringify(continueWatching));
  }, [continueWatching]);

  useEffect(() => {
    if (!toast) {
      return;
    }
    const timeout = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    document.body.style.overflow = selected || playerTitle ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selected, playerTitle]);

  const notify = (message: string) => setToast(message);

  const navigate = (item: NavItem) => {
    setActiveNav(item);
    setActiveGenre('All');
    setQuery('');
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleList = (title: MediaTitle) => {
    const exists = myList.includes(title.id);
    setMyList(exists ? myList.filter((id) => id !== title.id) : [...myList, title.id]);
    notify(exists ? `${title.title} removed from My List` : `${title.title} added to My List`);
  };

  const openPlayer = (title: MediaTitle) => {
    setSelected(null);
    setPlayerTitle(title);
  };

  const handlePlaybackProgress = useCallback((id: string, progress: number) => {
    setContinueWatching((current) => {
      const next = { ...current };
      if (progress >= 95) {
        delete next[id];
      } else {
        next[id] = Math.round(progress * 10) / 10;
      }
      return next;
    });
  }, []);

  const playNext = useCallback(() => {
    if (!playerTitle) {
      return;
    }
    const index = catalog.findIndex((item) => item.id === playerTitle.id);
    setPlayerTitle(catalog[(index + 1) % catalog.length]);
  }, [playerTitle]);

  const rows = useMemo<Row[]>(() => {
    const continueIds = catalog
      .filter((item) => typeof continueWatching[item.id] === 'number')
      .map((item) => item.id);
    if (activeNav === 'Series') {
      return [
        { title: 'Series', ids: catalog.filter((item) => item.type === 'series').map((item) => item.id) },
        { title: 'More Series to Explore', ids: ['echoes-of-tomorrow', 'the-archivist', 'small-worlds', 'after-the-static'] },
      ];
    }
    if (activeNav === 'Films') {
      return [
        { title: 'Films', ids: catalog.filter((item) => item.type === 'film').map((item) => item.id) },
        { title: 'More Films to Explore', ids: ['the-last-horizon', 'velocity', 'north-of-nowhere', 'crimson-current'] },
      ];
    }
    if (activeNav === 'New & Popular') {
      return [
        {
          title: 'New & Popular',
          ids: [...catalog].sort((a, b) => b.year - a.year || b.match - a.match).map((item) => item.id),
        },
      ];
    }
    if (activeNav === 'Top 10') {
      return [{ title: 'Top 10', ids: topTenIds, ranked: true }];
    }
    if (activeNav === 'Continue Watching') {
      return [{ title: 'Continue Watching', ids: continueIds, showProgress: true }];
    }
    if (activeNav === 'Genres') {
      return [];
    }
    if (activeNav === 'My List') {
      return [{ title: 'My List', ids: myList }];
    }
    return [
      baseRows[0],
      { title: 'Continue Watching', ids: continueIds, showProgress: true },
      baseRows[1],
      { title: 'Top 10', ids: topTenIds, ranked: true },
      ...baseRows.slice(2),
    ];
  }, [activeNav, continueWatching, myList]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return [];
    }
    return catalog.filter((item) =>
      `${item.title} ${item.genres.join(' ')} ${item.cast.join(' ')}`.toLowerCase().includes(normalized),
    );
  }, [query]);

  const genreItems = useMemo(
    () => activeGenre === 'All' ? catalog : catalog.filter((item) => item.genres.includes(activeGenre)),
    [activeGenre],
  );

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-rose-500"
        style={{ scaleX: scrollProgress }}
      />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || searchOpen ? 'bg-[#080808]/95 shadow-2xl shadow-black/30 backdrop-blur-xl' : 'bg-gradient-to-b from-black/85 to-transparent'
        }`}
      >
        <div className="flex h-16 items-center gap-6 px-4 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => navigate('Home')}
            className="shrink-0 text-xl font-black tracking-[0.28em] text-white transition-opacity hover:opacity-80"
          >
            NOVA<span className="text-rose-500">.</span>
          </button>
          <nav className="hidden items-center gap-4 xl:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => navigate(item)}
                className={`relative py-2 text-[13px] transition-colors ${
                  activeNav === item && !query ? 'font-semibold text-white' : 'text-white/55 hover:text-white/90'
                }`}
              >
                {item}
                {activeNav === item && !query && (
                  <motion.span layoutId="nav-indicator" className="absolute inset-x-0 -bottom-0.5 mx-auto h-0.5 w-4 rounded-full bg-rose-500" />
                )}
              </button>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <AnimatePresence mode="wait">
              {searchOpen ? (
                <motion.div
                  key="search-field"
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="flex items-center gap-2 overflow-hidden rounded-full border border-white/15 bg-black/50 px-3 py-2 backdrop-blur"
                >
                  <Search className="h-4 w-4 shrink-0 text-white/60" />
                  <input
                    autoFocus
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Titles, genres, people"
                    className="w-32 bg-transparent text-sm text-white outline-none placeholder:text-white/35 sm:w-48"
                    aria-label="Search catalog"
                  />
                  <button
                    type="button"
                    aria-label="Close search"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery('');
                    }}
                    className="text-white/50 transition-colors hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </motion.div>
              ) : (
                <motion.button
                  key="search-button"
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSearchOpen(true)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                  aria-label="Open search"
                >
                  <Search className="h-5 w-5" />
                </motion.button>
              )}
            </AnimatePresence>
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => notify('You’re all caught up')}
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500" />
            </button>
            <button
              type="button"
              onClick={() => notify('Profile switching is not part of this demo')}
              className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-rose-500 to-orange-500 text-xs font-black text-white transition-transform hover:scale-110"
              aria-label="Profile"
            >
              N
            </button>
          </div>
        </div>
        <nav className="no-scrollbar flex gap-5 overflow-x-auto px-4 pb-3 xl:hidden" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => navigate(item)}
              className={`whitespace-nowrap text-xs transition-colors ${
                activeNav === item && !query ? 'font-semibold text-white' : 'text-white/50'
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
      </header>

      <section className="relative min-h-[82vh] overflow-hidden">
        <motion.img
          src={featuredTitle.backdrop}
          alt=""
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1.08 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          style={{ y: heroY }}
          className="absolute -top-24 left-0 h-[125%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/25" />
        <div className="relative z-10 flex min-h-[82vh] max-w-3xl flex-col justify-end px-4 pb-24 pt-44 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            <p className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.35em] text-rose-400 sm:text-xs">
              <span className="h-px w-8 bg-rose-500" />
              Nova Original
            </p>
            <h1 className="max-w-2xl text-5xl font-black uppercase leading-[0.95] tracking-tighter sm:text-7xl lg:text-8xl">
              {featuredTitle.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/70">
              <span className="font-semibold text-emerald-400">{featuredTitle.match}% Match</span>
              <span>{featuredTitle.year}</span>
              <span className="rounded border border-white/25 px-1.5 py-0.5 text-xs">{featuredTitle.maturity}</span>
              <span>{formatRuntime(featuredTitle.runtime)} per episode</span>
              <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold">HD</span>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              {featuredTitle.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openPlayer(featuredTitle)}
                className="flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-bold text-black shadow-xl shadow-black/30 transition-all hover:scale-105 hover:bg-white/85"
              >
                <Play className="h-5 w-5" fill="currentColor" />
                Play
              </button>
              <button
                type="button"
                onClick={() => setSelected(featuredTitle)}
                className="flex items-center gap-2 rounded-md bg-zinc-500/60 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:scale-105 hover:bg-zinc-500/40"
              >
                <Info className="h-5 w-5" />
                More Info
              </button>
              <button
                type="button"
                onClick={() => toggleList(featuredTitle)}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/40 text-white backdrop-blur transition-all hover:scale-110 hover:border-white"
                aria-label={myList.includes(featuredTitle.id) ? 'Remove from My List' : 'Add to My List'}
              >
                {myList.includes(featuredTitle.id) ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
              </button>
            </div>
          </motion.div>
        </div>
        <button
          type="button"
          onClick={() => setMuted((value) => !value)}
          className="absolute bottom-24 right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white/70 backdrop-blur transition-all hover:scale-110 hover:border-white hover:text-white sm:right-10"
          aria-label={muted ? 'Unmute hero preview' : 'Mute hero preview'}
        >
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
      </section>

      <main className="relative z-10 -mt-8 pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNav}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {query ? (
              <section className="px-4 pt-10 sm:px-8 lg:px-12">
                <div className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">Search</p>
                  <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Results for “{query}”</h2>
                  <p className="mt-2 text-sm text-white/45">{results.length} matching titles</p>
                </div>
                {results.length > 0 ? (
                  <motion.div layout className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {results.map((item) => (
                      <MediaCard
                        key={item.id}
                        title={item}
                        fluid
                        inList={myList.includes(item.id)}
                        onOpen={setSelected}
                        onPlay={openPlayer}
                        onToggleList={toggleList}
                      />
                    ))}
                  </motion.div>
                ) : (
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-16 text-center">
                    <Search className="mx-auto h-8 w-8 text-white/25" />
                    <p className="mt-4 text-lg font-semibold">No titles found</p>
                    <p className="mt-2 text-sm text-white/45">Try another title, genre, or person.</p>
                  </div>
                )}
              </section>
            ) : activeNav === 'Genres' ? (
              <section className="px-4 pt-10 sm:px-8 lg:px-12">
                <div className="mb-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">Explore</p>
                  <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Browse by Genre</h2>
                </div>
                <div className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2">
                  {genreOptions.map((genre) => (
                    <motion.button
                      layout
                      key={genre}
                      type="button"
                      onClick={() => setActiveGenre(genre)}
                      className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${
                        activeGenre === genre
                          ? 'bg-white text-black shadow-lg shadow-black/30'
                          : 'border border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {genre}
                    </motion.button>
                  ))}
                </div>
                <motion.div layout className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {genreItems.map((item) => (
                    <MediaCard
                      key={item.id}
                      title={item}
                      fluid
                      inList={myList.includes(item.id)}
                      onOpen={setSelected}
                      onPlay={openPlayer}
                      onToggleList={toggleList}
                    />
                  ))}
                </motion.div>
              </section>
            ) : activeNav === 'My List' && myList.length === 0 ? (
              <EmptyState
                icon={<Plus className="mx-auto h-8 w-8 text-white/25" />}
                title="Your list is waiting"
                description="Add films and series with the plus button and they’ll appear here."
                onAction={() => navigate('Home')}
              />
            ) : activeNav === 'Continue Watching' && Object.keys(continueWatching).length === 0 ? (
              <EmptyState
                icon={<Play className="mx-auto h-8 w-8 text-white/25" />}
                title="Nothing in progress"
                description="Start a title and your playback progress will be saved here."
                onAction={() => navigate('Home')}
              />
            ) : (
              rows.map((row) => (
                <MediaRow
                  key={`${activeNav}-${row.title}`}
                  row={row}
                  myList={myList}
                  progress={continueWatching}
                  onOpen={setSelected}
                  onPlay={openPlayer}
                  onToggleList={toggleList}
                />
              ))
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-white/5 px-4 py-10 sm:px-8 lg:px-12">
        <p className="text-sm font-black tracking-[0.3em] text-white/70">NOVA<span className="text-rose-500">.</span></p>
        <p className="mt-3 max-w-xl text-xs leading-relaxed text-white/35">
          A fictional streaming experience. Titles are original demo content, artwork is sourced from Unsplash, and playback is simulated.
        </p>
      </footer>

      <AnimatePresence>
        {selected && (
          <DetailModal
            key={selected.id}
            title={selected}
            titles={catalog}
            inList={myList.includes(selected.id)}
            onClose={() => setSelected(null)}
            onPlay={openPlayer}
            onSelect={setSelected}
            onToggleList={toggleList}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {playerTitle && (
          <PlayerModal
            key={playerTitle.id}
            title={playerTitle}
            initialProgress={continueWatching[playerTitle.id] ?? 8}
            onClose={() => setPlayerTitle(null)}
            onProgress={handlePlaybackProgress}
            onNext={playNext}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            className="fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 rounded-full border border-white/10 bg-zinc-900/95 px-5 py-3 text-sm font-medium text-white shadow-2xl backdrop-blur"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
