import React, { useState, useRef, useCallback } from 'react';
import { Track, PlaybackStatus } from '../types';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, ListMusic } from 'lucide-react';

interface DesktopPlayerProps {
  currentTrack: Track;
  isPlaying: boolean;
  playbackStatus: PlaybackStatus;
  currentTime: number;
  duration: number;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onSeek: (timestamp: number) => void;
  volume: number;
  isMuted: boolean;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
  onOpenPlaylistDrawer: () => void;
}

// Module-level time formatter to avoid memory allocations in render loops
const formatTime = (totalSeconds: number): string => {
  if (isNaN(totalSeconds) || totalSeconds < 0) return '0:00';
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

// Module-level subcomponent for the Spinning Vinyl
const SpinningVinyl: React.FC<{
  coverUrl: string;
  title: string;
  isPlaying: boolean;
  onClick: () => void;
}> = ({ coverUrl, title, isPlaying, onClick }) => {
  return (
    <div
      onClick={onClick}
      title={isPlaying ? 'Click to pause' : 'Click to play'}
      className="relative w-20 h-20 shrink-0 cursor-pointer select-none group"
    >
      {/* Vinyl Disc Body with concentric grooved rings */}
      <div
        className="w-full h-full rounded-full overflow-hidden shadow-2xl relative border border-white/20 bg-stone-900 animate-vinyl-spin"
        style={{
          animationPlayState: isPlaying ? 'running' : 'paused',
        }}
      >
        {/* Subtle grooved texture overlay */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.85)_95%)] pointer-events-none z-10" />

        {/* High-res artwork / cover */}
        <img
          src={coverUrl}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover select-none"
        />

        {/* Center label ring */}
        <div className="absolute inset-0 m-auto w-7 h-7 rounded-full border border-amber-400/40 bg-amber-500/10 backdrop-blur-xs pointer-events-none z-20" />

        {/* Absolutely center 12px spindle hole with ring-2 ring-white/40 */}
        <div className="absolute inset-0 m-auto w-3 h-3 rounded-full bg-black/70 ring-2 ring-white/40 shadow-inner pointer-events-none z-30" />
      </div>
    </div>
  );
};

// Module-level subcomponent for the Track Seek Rail
const TrackSeekBar: React.FC<{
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
    const clampedProgress = Math.max(0, Math.min(1, clickX / rect.width));
    return clampedProgress;
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    const progress = calculateProgressFromPointer(e);
    setDragProgress(progress);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const progress = calculateProgressFromPointer(e);
    setDragProgress(progress);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    const progress = calculateProgressFromPointer(e);
    const targetTimestamp = progress * (duration || 1);
    onSeek(targetTimestamp);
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
      className="relative w-full h-6 flex items-center cursor-pointer group touch-none"
    >
      {/* 3px visible rail */}
      <div className="w-full h-[3px] bg-white/15 rounded-full overflow-hidden relative">
        <div
          className="h-full rounded-full transition-all duration-75"
          style={{
            width: `${activePercent}%`,
            backgroundColor: accentColor || '#f59e0b',
            boxShadow: `0 0 10px ${accentColor || '#f59e0b'}`,
          }}
        />
      </div>

      {/* Knob: Visible on Hover or Dragging */}
      <div
        className={`absolute top-1/2 -translate-y-1/2 -ml-1.5 w-3 h-3 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] border border-stone-800 transition-opacity duration-150 pointer-events-none ${
          isDragging ? 'opacity-100 scale-125' : 'opacity-0 group-hover:opacity-100'
        }`}
        style={{
          left: `${activePercent}%`,
        }}
      />
    </div>
  );
};

export const DesktopPlayer: React.FC<DesktopPlayerProps> = ({
  currentTrack,
  isPlaying,
  playbackStatus,
  currentTime,
  duration,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  onSeek,
  volume,
  isMuted,
  onVolumeChange,
  onToggleMute,
  onOpenPlaylistDrawer,
}) => {
  const [showVolumePopup, setShowVolumePopup] = useState<boolean>(false);
  const accent = currentTrack.accentColor || '#f59e0b';

  return (
    <div
      id="desktop-glass-player-centerpiece"
      className="hidden sm:flex items-center gap-4.5 rounded-full p-3 pr-5 w-full max-w-xl glass-pill transition-all duration-300 relative z-20 pointer-events-auto shadow-2xl"
    >
      {/* 1. Left: 80px Spinning Vinyl */}
      <SpinningVinyl
        coverUrl={currentTrack.coverUrl || 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=600&auto=format&fit=crop'}
        title={currentTrack.title}
        isPlaying={isPlaying}
        onClick={onTogglePlay}
      />

      {/* 2. Middle: Title, Artist, Seekbar, Timestamps */}
      <div className="flex-1 min-w-0 flex flex-col justify-center">
        {/* Title and Film Details */}
        <div className="flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2 truncate">
            <h3
              className="text-[15px] font-semibold text-white tracking-tight truncate hover:text-amber-300 transition-colors"
              title={`${currentTrack.title} (${currentTrack.film})`}
            >
              {currentTrack.title}
            </h3>
            <span className="text-[11px] font-medium text-amber-400/90 font-mono shrink-0">
              {currentTrack.film} ’{String(currentTrack.year).slice(-2)}
            </span>
          </div>

          {/* Tabular Timestamps: Elapsed / Duration */}
          <div className="text-[10.5px] font-mono tabular-nums text-white/70 shrink-0 font-medium">
            <span>{formatTime(currentTime)}</span>
            <span className="text-white/40 mx-1">/</span>
            <span>{formatTime(duration || currentTrack.duration)}</span>
          </div>
        </div>

        {/* Artist */}
        <p className="text-[12.5px] text-white/70 truncate font-normal leading-tight mt-0.5">
          {currentTrack.artist}
        </p>

        {/* 24px Hit Area Seekbar with 3px Visible Rail */}
        <div className="mt-0.5 -mb-1">
          <TrackSeekBar
            currentTime={currentTime}
            duration={duration || currentTrack.duration}
            accentColor={accent}
            onSeek={onSeek}
          />
        </div>
      </div>

      {/* 3. Right: Transport Controls */}
      <div className="flex items-center gap-1.5 shrink-0 pl-1">
        {/* Previous Track */}
        <button
          id="desktop-prev-btn"
          onClick={onPrevTrack}
          title="Previous Melody"
          className="w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 active:scale-95 transition-all"
        >
          <SkipBack className="w-4 h-4 fill-white/60 text-white/60 hover:fill-white hover:text-white transition-colors" />
        </button>

        {/* Play / Pause 52px Button */}
        <button
          id="desktop-play-btn"
          onClick={onTogglePlay}
          title={isPlaying ? 'Pause' : 'Play'}
          className="w-13 h-13 rounded-full flex items-center justify-center text-stone-950 font-semibold ring-1 ring-white/25 active:scale-95 transition-all relative group"
          style={{
            background: `linear-gradient(180deg, ${accent} 0%, #b45309 100%)`,
            boxShadow: `0 8px 24px -4px ${accent}88, inset 0 1px 1px rgba(255,255,255,0.4)`,
          }}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 fill-stone-950 text-stone-950" />
          ) : (
            <Play className="w-5 h-5 fill-stone-950 text-stone-950 translate-x-0.5" />
          )}

          {/* Buffering Indicator */}
          {playbackStatus === 'buffering' && (
            <span className="absolute inset-0 rounded-full border-2 border-white border-t-transparent animate-spin" />
          )}
        </button>

        {/* Next Track */}
        <button
          id="desktop-next-btn"
          onClick={onNextTrack}
          title="Next Melody"
          className="w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 active:scale-95 transition-all"
        >
          <SkipForward className="w-4 h-4 fill-white/60 text-white/60 hover:fill-white hover:text-white transition-colors" />
        </button>

        {/* Volume Popover Control */}
        <div className="relative">
          <button
            id="desktop-volume-btn"
            onClick={() => setShowVolumePopup(!showVolumePopup)}
            onMouseEnter={() => setShowVolumePopup(true)}
            title={isMuted ? 'Unmute' : `Volume: ${volume}%`}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4 text-red-400" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          {/* Volume slider tooltip popup */}
          {showVolumePopup && (
            <div
              onMouseLeave={() => setShowVolumePopup(false)}
              className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 glass-pill rounded-xl px-3 py-2.5 flex flex-col items-center gap-2 shadow-2xl z-30 w-32 border border-white/20 animate-fade-in"
            >
              <div className="flex items-center justify-between w-full text-[10px] font-mono text-white/80">
                <button
                  onClick={onToggleMute}
                  className="hover:text-amber-300 font-semibold"
                >
                  {isMuted ? 'UNMUTE' : 'MUTE'}
                </button>
                <span>{isMuted ? '0%' : `${volume}%`}</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>
          )}
        </div>

        {/* Playlist Drawer Button */}
        <button
          id="desktop-drawer-btn"
          onClick={onOpenPlaylistDrawer}
          title="View Tracklist"
          className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-amber-300 hover:bg-white/10 transition-all"
        >
          <ListMusic className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
