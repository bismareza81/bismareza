'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';

type Track = { title: string; src: string; artwork?: string };

const MusicNote = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
  </svg>
);

const VinylRecord = ({ className = 'h-11 w-11' }: { className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 64 64" fill="none" className={className}>
    <circle cx="32" cy="32" r="29" fill="#09090b" stroke="#3f3f46" strokeWidth="2" />
    <circle cx="32" cy="32" r="23" stroke="#27272a" strokeWidth="1.5" />
    <circle cx="32" cy="32" r="18" stroke="#3f3f46" strokeWidth="1" />
    <circle cx="32" cy="32" r="13" fill="#18ACC2" />
    <circle cx="32" cy="32" r="3" fill="#09090b" />
    <path d="M17 13.5a26 26 0 0 1 25-4" stroke="#71717a" strokeLinecap="round" strokeWidth="1.5" />
    <path d="M10 31a22 22 0 0 0 3.5 12" stroke="#52525b" strokeLinecap="round" strokeWidth="1" />
  </svg>
);

const PlayIcon = () => <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M7 4.8c0-.8.9-1.3 1.6-.9l11.1 6.7a1.6 1.6 0 0 1 0 2.8L8.6 20.1c-.7.4-1.6-.1-1.6-.9V4.8Z"/></svg>;
const PauseIcon = () => <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M6 5.5A1.5 1.5 0 0 1 7.5 4h1A1.5 1.5 0 0 1 10 5.5v13A1.5 1.5 0 0 1 8.5 20h-1A1.5 1.5 0 0 1 6 18.5v-13Zm8 0A1.5 1.5 0 0 1 15.5 4h1A1.5 1.5 0 0 1 18 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-1a1.5 1.5 0 0 1-1.5-1.5v-13Z"/></svg>;
const SkipIcon = ({ previous = false }: { previous?: boolean }) => <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={`h-5 w-5 ${previous ? 'rotate-180' : ''}`}><path d="M5 5.8c0-.7.8-1.1 1.4-.7l10 6.2a.8.8 0 0 1 0 1.4l-10 6.2a.8.8 0 0 1-1.4-.7V5.8ZM18 5h2v14h-2z"/></svg>;

/** Compact, right-docked player. Public audio files are discovered by /api/music. */
export default function MiniPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const visualizerCanvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const visualizerFrameRef = useRef<number | null>(null);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.72);
  const [loadError, setLoadError] = useState(false);
  const track = tracks[currentIndex];

  useEffect(() => {
    let isCurrent = true;
    fetch('/api/music')
      .then((response) => {
        if (!response.ok) throw new Error('Unable to load music list');
        return response.json() as Promise<Track[]>;
      })
      .then((items) => {
        if (isCurrent) setTracks(items);
      })
      .catch(() => {
        if (isCurrent) setLoadError(true);
      });
    return () => { isCurrent = false; };
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    const canvas = visualizerCanvasRef.current;
    const context2d = canvas?.getContext('2d');
    if (!canvas || !context2d) return;
    const shouldAnimate = isPlaying && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frequencyData = analyserRef.current
      ? new Uint8Array(analyserRef.current.frequencyBinCount)
      : null;

    const draw = (timestamp = 0) => {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) {
        if (shouldAnimate) visualizerFrameRef.current = requestAnimationFrame(draw);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.round(bounds.width * dpr);
      const pixelHeight = Math.round(bounds.height * dpr);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      context2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      context2d.clearRect(0, 0, bounds.width, bounds.height);

      // Subtle chart grid ties the live audio spectrum to the site's data/AI theme.
      context2d.strokeStyle = 'rgba(148, 163, 184, 0.12)';
      context2d.lineWidth = 1;
      for (let row = 1; row <= 3; row += 1) {
        const y = (bounds.height * row) / 4;
        context2d.beginPath();
        context2d.moveTo(0, y);
        context2d.lineTo(bounds.width, y);
        context2d.stroke();
      }

      const bins = 48;
      const gap = 3;
      const barWidth = Math.max(2, (bounds.width - gap * (bins - 1)) / bins);
      const baseline = bounds.height - 8;
      const maxHeight = bounds.height - 26;
      if (frequencyData && analyserRef.current) analyserRef.current.getByteFrequencyData(frequencyData);

      const barGradient = context2d.createLinearGradient(0, baseline, 0, 8);
      barGradient.addColorStop(0, '#18ACC2');
      barGradient.addColorStop(0.6, '#5388ff');
      barGradient.addColorStop(1, '#d879ff');
      context2d.fillStyle = barGradient;
      context2d.shadowColor = isPlaying ? 'rgba(24, 172, 194, 0.45)' : 'transparent';
      context2d.shadowBlur = isPlaying ? 9 : 0;

      for (let index = 0; index < bins; index += 1) {
        const magnitude = frequencyData
          ? frequencyData[Math.min(frequencyData.length - 1, Math.floor((index / bins) * frequencyData.length))] / 255
          : shouldAnimate
            ? (Math.sin(timestamp / 170 + index * 0.45) + 1) * 0.22
            : (Math.sin(index * 0.63) + 1) * 0.055;
        const barHeight = Math.max(2, magnitude * maxHeight);
        const x = index * (barWidth + gap);
        context2d.fillRect(x, baseline - barHeight, barWidth, barHeight);
      }

      context2d.shadowBlur = 0;
      if (shouldAnimate) visualizerFrameRef.current = requestAnimationFrame(draw);
      else visualizerFrameRef.current = null;
    };

    draw();

    return () => {
      if (visualizerFrameRef.current !== null) cancelAnimationFrame(visualizerFrameRef.current);
      visualizerFrameRef.current = null;
    };
  }, [isPlaying, isOpen]);

  useEffect(() => () => {
    if (visualizerFrameRef.current !== null) cancelAnimationFrame(visualizerFrameRef.current);
    void audioContextRef.current?.close();
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track) return;
    audio.load();
    if (isPlaying) audio.play().catch(() => setIsPlaying(false));
  }, [currentIndex, tracks]);

  const nextTrack = useCallback(() => {
    if (tracks.length < 1) return;
    setCurrentIndex((index) => (index + 1) % tracks.length);
    setIsPlaying(true);
  }, [tracks.length]);

  const previousTrack = () => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    if (tracks.length) {
      setCurrentIndex((index) => (index - 1 + tracks.length) % tracks.length);
      setIsPlaying(true);
    }
  };

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio || !track) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    try {
      if (typeof window !== 'undefined' && 'AudioContext' in window) {
        const audioContext = audioContextRef.current ?? new window.AudioContext();
        audioContextRef.current = audioContext;
        if (!sourceRef.current) {
          const analyser = audioContext.createAnalyser();
          analyser.fftSize = 256;
          analyser.smoothingTimeConstant = 0.82;
          const source = audioContext.createMediaElementSource(audio);
          source.connect(analyser);
          analyser.connect(audioContext.destination);
          sourceRef.current = source;
          analyserRef.current = analyser;
        }
        if (audioContext.state === 'suspended') await audioContext.resume();
      }
      await audio.play();
      setIsPlaying(true);
    } catch {
      try {
        // Keep playback working in browsers that do not support Web Audio analysis.
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <aside className="fixed bottom-5 right-5 z-100 font-sans text-white" aria-label="Mini music player">
      <audio
        ref={audioRef}
        src={track?.src}
        preload="metadata"
        onEnded={nextTrack}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => { if (track) setLoadError(true); }}
      />

      {isOpen ? (
        <section className="w-[min(21rem,calc(100vw-2.5rem))] overflow-hidden rounded-3xl border border-white/10 bg-[#101116]/90 p-5 shadow-[0_24px_80px_-20px_rgba(0,0,0,.8)] backdrop-blur-2xl">
          <header className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.2em] text-white/55">
              <span className={`h-1.5 w-1.5 rounded-full ${isPlaying ? 'animate-pulse bg-emerald-400' : 'bg-white/30'}`} />
              Now playing
            </div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Minimize player" title="Minimize" className="rounded-full p-2 text-white/60 transition hover:bg-white/10 hover:text-white">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4"><path d="M5 12h14"/></svg>
            </button>
          </header>

          <div className="mb-5 flex items-center gap-4">
            <div className={`relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl shadow-lg ${track?.artwork ? 'bg-black' : 'bg-linear-to-br from-[#18ACC2] via-indigo-500 to-fuchsia-500'} ${isPlaying && !track?.artwork ? 'animate-[spin_8s_linear_infinite]' : ''}`}>
              {track?.artwork ? (
                <Image src={track.artwork} alt={`${track.title} album art`} width={64} height={64} unoptimized className="h-full w-full object-cover" />
              ) : (
                <VinylRecord className="h-14 w-14 drop-shadow-[0_2px_10px_rgba(0,0,0,.5)]" />
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate text-base font-semibold tracking-tight">{track?.title ?? (loadError ? 'Music unavailable' : tracks.length ? 'Choose a track' : 'Finding music…')}</p>
              <p className="mt-1 truncate text-xs text-white/45">{track ? `Track ${currentIndex + 1} of ${tracks.length}` : 'Audio from public/'}</p>
            </div>
          </div>

          <div role="img" className="relative mb-5 overflow-hidden rounded-xl border border-[#18ACC2]/15 bg-slate-950/50 px-2 pb-1 pt-5" aria-label={isPlaying ? 'Live audio frequency visualization' : 'Audio frequency visualization'}>
            <span className="pointer-events-none absolute left-3 top-2 font-mono text-[8px] uppercase tracking-[.2em] text-[#18ACC2]/75">Signal / Frequency</span>
            <canvas ref={visualizerCanvasRef} className="block h-19 w-full" aria-hidden="true" />
          </div>

          <div className="mb-5 flex items-center justify-center gap-5">
            <button type="button" onClick={previousTrack} disabled={!tracks.length} aria-label="Previous track" className="rounded-full p-2 text-white/65 transition hover:scale-110 hover:text-white disabled:opacity-30"><SkipIcon previous /></button>
            <button type="button" onClick={togglePlayback} disabled={!track} aria-label={isPlaying ? 'Pause' : 'Play'} className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-zinc-950 shadow-lg transition hover:scale-105 active:scale-95 disabled:opacity-40">
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>
            <button type="button" onClick={nextTrack} disabled={!tracks.length} aria-label="Next track" className="rounded-full p-2 text-white/65 transition hover:scale-110 hover:text-white disabled:opacity-30"><SkipIcon /></button>
          </div>

          <label className="flex items-center gap-3 text-white/55" aria-label="Volume">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>
            <input
              className="elastic-volume-slider min-w-0 flex-1"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              style={{ '--volume-progress': `${volume * 100}%` } as CSSProperties}
              onChange={(event) => setVolume(Number(event.target.value))}
              aria-label="Volume level"
              aria-valuetext={`${Math.round(volume * 100)} percent`}
            />
            <span className="w-8 text-right text-[10px] tabular-nums">{Math.round(volume * 100)}%</span>
          </label>
          {loadError && track && <p role="status" className="mt-3 text-center text-xs text-rose-300">Could not play this audio file.</p>}
          {loadError && !tracks.length && <p role="status" className="mt-3 text-center text-xs text-rose-300">Could not read audio files from public/.</p>}
        </section>
      ) : (
        <button type="button" onClick={() => setIsOpen(true)} aria-label="Open music player" title="Open music player" className="group flex h-14 items-center gap-3 rounded-full border border-white/10 bg-[#101116]/90 px-4 shadow-[0_16px_50px_-15px_rgba(0,0,0,.85)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-white/20">
          <span className={`flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/5 text-[#18ACC2] ${isPlaying ? 'animate-pulse' : ''}`}>
            {track?.artwork
              ? <Image src={track.artwork} alt={`${track.title} album art`} width={32} height={32} unoptimized className="h-full w-full object-cover" />
              : track ? <VinylRecord className="h-7 w-7" /> : <MusicNote />}
          </span>
          <span className="max-w-36 truncate text-left text-xs font-medium text-white/80">{track?.title ?? 'Open player'}</span>
          {isPlaying && <span className="flex h-4 items-end gap-0.5" aria-hidden="true"><i className="h-2 w-0.5 animate-pulse rounded bg-[#18ACC2]"/><i className="h-4 w-0.5 animate-pulse rounded bg-[#18ACC2] [animation-delay:120ms]"/><i className="h-3 w-0.5 animate-pulse rounded bg-[#18ACC2] [animation-delay:240ms]"/></span>}
        </button>
      )}
    </aside>
  );
}
