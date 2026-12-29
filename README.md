# Nova

A cinematic streaming interface with an original dark visual design, smooth motion, and simulated playback.

## Streaming home

- Responsive hero billboard with parallax and scroll-progress animation
- Navigation for Home, Series, Films, New & Popular, Top 10, Continue Watching, Genres, and My List
- Ranked Top 10 row and genre filtering
- Hover-activated trailer simulations with animated artwork and progress
- Search across titles, genres, and cast
- Persistent My List and Continue Watching stored in localStorage
- Detailed title modal with related titles
- Simulated player with play/pause, seeking, skip controls, Skip Intro, next-title navigation, autoplay, volume, speed, quality, subtitles, and fullscreen
- Keyboard controls: Space, arrow keys, M, C, F, N, and Escape
- Original demo titles; no API key is required

The existing chat, explore, and settings routes remain available at `/chat`, `/explore`, and `/settings`. The original marketing page is available at `/welcome`.

All playback is simulated. Artwork is sourced from Unsplash, and no media is streamed.

## Tech stack

- [Vite](https://vite.dev) + [React](https://react.dev) + [TypeScript](https://typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```
