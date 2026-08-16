import React, { useState, useRef, useCallback } from 'react';
import { Track, PlaybackStatus } from '../types';
import { Play, Pause, SkipBack, SkipForward, ListMusic } from 'lucide-react';

interface MobilePlayerProps {
  currentTrack: Track;
  isPlaying: boolean;
  playbackStatus: PlaybackStatus;
  currentTime: number;
  duration: number;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onSeek: (timestamp: number) => void;
  onOpenPlaylistDrawer: () => void;
}

// Module-level time formatter
const formatTime = (totalSeconds: number): string => {
  if (isNaN(totalSeconds) || totalSeconds < 0) return '0:00';
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

// Module-level 64px vinyl subcomponent for mobile
const MobileSpinningVinyl: React.FC<{
  coverUrl: string;
  title: string;
  isPlaying: boolean;
  onClick: () => void;
}> = ({ coverUrl, title, isPlaying, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="relative w-16 h-16 shrink-0 cursor-pointer select-none"
    >
      <div
        className="w-full h-full rounded-full overflow-hidden shadow-xl relative border border-white/20 bg-stone-900 animate-vinyl-spin"
        style={{
          animationPlayState: isPlaying ? 'running' : 'paused',
        }}
      >
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.85)_95%)] pointer-events-none z-10" />
        <img
          src={coverUrl}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover select-none"
        />
        <div className="absolute inset-0 m-auto w-5 h-5 rounded-full border border-amber-400/40 bg-amber-500/10 pointer-events-none z-20" />
        <div className="absolute inset-0 m-auto w-2.5 h-2.5 rounded-full bg-black/80 ring-1.5 ring-white/50 pointer-events-none z-30" />
      </div>
    </div>
  );
};

// Module-level mobile seek bar with touch-none and large hit area
const MobileSeekBar: React.FC<{
  currentTime: number;
  duration: number;
  accentColor: string;
  onSeek: (timestamp: number) => void;
}> = ({ currentTime, duration, accentColor, onSeek }) => {
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragProgress, setDragProgress] = useState<number>(0);
  const railRef = useRef<HTMLDivElement>(null);

  const calculateProgressFromPointer = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!railRef.current) return 0;
    const rect = railRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    return Math.max(0, Math.min(1, clickX / rect.width));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    setDragProgress(calculateProgressFromPointer(e));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setDragProgress(calculateProgressFromPointer(e));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    const progress = calculateProgressFromPointer(e);
    onSeek(progress * (duration || 1));
  };

  const currentPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  const activePercent = isDragging ? dragProgress * 100 : currentPercent;

  return (
    <div
      ref={railRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative w-full h-7 flex items-center cursor-pointer touch-none"
    >
      <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden relative">
        <div
          className="h-full rounded-full transition-all duration-75"
          style={{
            width: `${activePercent}%`,
            backgroundColor: accentColor || '#f59e0b',
            boxShadow: `0 0 8px ${accentColor || '#f59e0b'}`,
          }}
        />
      </div>
      <div
        className="absolute top-1/2 -translate-y-1/2 -ml-2 w-4 h-4 rounded-full bg-white shadow-md border border-stone-800 pointer-events-none"
        style={{
          left: `${activePercent}%`,
        }}
      />
    </div>
  );
};

export const MobilePlayer: React.FC<MobilePlayerProps> = ({
  currentTrack,
  isPlaying,
  playbackStatus,
  currentTime,
  duration,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  onSeek,
  onOpenPlaylistDrawer,
}) => {
  const accent = currentTrack.accentColor || '#f59e0b';

  return (
    <div
      id="mobile-stacked-card-player"
      className="sm:hidden w-full rounded-[26px] p-4 glass-pill flex flex-col gap-3 shadow-2xl relative z-20 pointer-events-auto border border-white/15"
    >
      {/* Row 1: 64px Vinyl + Title / Artist & Film Badge */}
      <div className="flex items-center gap-3.5">
        <MobileSpinningVinyl
          coverUrl={currentTrack.coverUrl || 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=600&auto=format&fit=crop'}
          title={currentTrack.title}
          isPlaying={isPlaying}
          onClick={onTogglePlay}
        />

        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase font-bold text-amber-400 font-mono tracking-wider">
              {currentTrack.film}
            </span>
            <span className="text-[10px] text-white/40 font-mono">• {currentTrack.year}</span>
          </div>

          <h3 className="text-base font-semibold text-white tracking-tight truncate leading-snug mt-0.5">
            {currentTrack.title}
          </h3>

          <p className="text-xs text-white/70 truncate mt-0.5 font-normal">
            {currentTrack.artist}
          </p>
        </div>

        {/* Playlist Drawer Button */}
        <button
          id="mobile-open-drawer-btn"
          onClick={onOpenPlaylistDrawer}
          className="w-10 h-10 rounded-full flex items-center justify-center text-amber-300 bg-white/10 hover:bg-white/20 active:scale-95 transition-all shrink-0"
        >
          <ListMusic className="w-5 h-5" />
        </button>
      </div>

      {/* Row 2: Full-width Seek Bar */}
      <div className="px-0.5">
        <MobileSeekBar
          currentTime={currentTime}
          duration={duration || currentTrack.duration}
          accentColor={accent}
          onSeek={onSeek}
        />
      </div>

      {/* Row 3: Elapsed/Duration on the Left, Transport Centered (44px min targets) */}
      <div className="flex items-center justify-between pt-0.5">
        {/* Left: Tabular Elapsed / Duration */}
        <div className="text-[11px] font-mono tabular-nums text-white/70 font-medium">
          <span>{formatTime(currentTime)}</span>
          <span className="text-white/40 mx-1">/</span>
          <span>{formatTime(duration || currentTrack.duration)}</span>
        </div>

        {/* Center / Right: Transport Controls (>=44px touch targets) */}
        <div className="flex items-center gap-2">
          <button
            id="mobile-prev-btn"
            onClick={onPrevTrack}
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-white/80 active:scale-90 transition-transform"
          >
            <SkipBack className="w-5 h-5 fill-white/70 text-white/70" />
          </button>

          {/* 52px Play Button Circle */}
          <button
            id="mobile-play-btn"
            onClick={onTogglePlay}
            className="w-13 h-13 min-w-[52px] min-h-[52px] rounded-full flex items-center justify-center text-stone-950 font-semibold ring-1 ring-white/25 active:scale-90 transition-transform relative"
            style={{
              background: `linear-gradient(180deg, ${accent} 0%, #b45309 100%)`,
              boxShadow: `0 8px 24px -4px ${accent}99, inset 0 1px 1px rgba(255,255,255,0.4)`,
            }}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-stone-950 text-stone-950" />
            ) : (
              <Play className="w-6 h-6 fill-stone-950 text-stone-950 translate-x-0.5" />
            )}

            {playbackStatus === 'buffering' && (
              <span className="absolute inset-0 rounded-full border-2 border-white border-t-transparent animate-spin" />
            )}
          </button>

          <button
            id="mobile-next-btn"
            onClick={onNextTrack}
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-white/80 active:scale-90 transition-transform"
          >
            <SkipForward className="w-5 h-5 fill-white/70 text-white/70" />
          </button>
        </div>
      </div>
    </div>
  );
};
