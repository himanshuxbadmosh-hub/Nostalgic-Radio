import React, { useState, useEffect } from 'react';
import { Radio, Volume2, VolumeX, ListMusic, Info, Share2 } from 'lucide-react';
import { ambientAudio } from '../utils/ambientAudio';
import { Playlist } from '../types';

interface TopBarProps {
  currentPlaylist: Playlist;
  playlists: Playlist[];
  onSelectPlaylist: (playlist: Playlist) => void;
  onOpenPlaylistDrawer: () => void;
  onOpenInfoModal: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentPlaylist,
  playlists,
  onSelectPlaylist,
  onOpenPlaylistDrawer,
  onOpenInfoModal,
}) => {
  // Clock state (IST Asia/Kolkata)
  const [timeState, setTimeState] = useState<{ hours: string; minutes: string; period: string }>({
    hours: '12',
    minutes: '00',
    period: 'PM',
  });

  // Listener count state with subtle live jitter
  const [listenerCount, setListenerCount] = useState<number>(1482);
  const [ambientActive, setAmbientActive] = useState<boolean>(false);
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatter = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        });
        const parts = formatter.formatToParts(new Date());
        let hours = '';
        let minutes = '';
        let period = '';

        for (const part of parts) {
          if (part.type === 'hour') hours = part.value;
          if (part.type === 'minute') minutes = part.value;
          if (part.type === 'dayPeriod') period = part.value.toUpperCase();
        }

        setTimeState({ hours, minutes, period });
      } catch {
        const d = new Date();
        setTimeState({
          hours: String(d.getHours() % 12 || 12),
          minutes: String(d.getMinutes()).padStart(2, '0'),
          period: d.getHours() >= 12 ? 'PM' : 'AM',
        });
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Jitter listener count subtly every 7-12 seconds
  useEffect(() => {
    const jitterInterval = setInterval(() => {
      setListenerCount((prev) => {
        const delta = Math.floor(Math.random() * 9) - 4; // -4 to +4
        return Math.max(1200, prev + delta);
      });
    }, 9000);
    return () => clearInterval(jitterInterval);
  }, []);

  const handleToggleAmbient = () => {
    const isNowActive = ambientAudio.toggle();
    setAmbientActive(isNowActive);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'The Old Vibes • Retro Bollywood Radio',
        text: 'Listening to timeless 90s & 2000s Bollywood melodies on The Old Vibes Radio!',
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 2400);
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-30 pointer-events-none safe-top-corner px-4 sm:px-8 py-3 flex items-center justify-between">
      {/* Top-Left: Kolkata Live Clock & The Old Vibes Station Badge */}
      <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
        <div
          id="station-clock-badge"
          className="glass-pill-subtle rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 flex items-center gap-2.5 transition-all duration-300 hover:border-amber-400/40"
        >
          <div className="flex items-center gap-1.5 text-amber-400">
            <Radio className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="text-[10px] tracking-wider uppercase font-semibold text-amber-300/90 hidden md:inline">
              The Old Vibes • 1988
            </span>
          </div>

          <div className="h-3 w-px bg-white/15" />

          {/* Clock with Blinking Colon */}
          <div className="font-mono text-xs sm:text-sm font-semibold tracking-tight text-white flex items-center">
            <span>{timeState.hours}</span>
            <span className="animate-colon text-amber-400 mx-[1px] font-bold">:</span>
            <span>{timeState.minutes}</span>
            <span className="text-[10px] text-white/60 ml-1.5 font-normal tracking-wide">
              {timeState.period} <span className="text-white/40 hidden sm:inline">IST</span>
            </span>
          </div>
        </div>
      </div>

      {/* Top-Center: Live Listener Count */}
      <div className="pointer-events-auto hidden md:flex items-center">
        <div
          id="listener-count-badge"
          className="glass-pill-subtle rounded-full px-4 py-1.5 flex items-center gap-2 text-xs font-medium text-white/90 shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>
            <strong className="text-emerald-300 font-semibold font-mono">
              {listenerCount.toLocaleString()}
            </strong>{' '}
            listening to The Old Vibes
          </span>
        </div>
      </div>

      {/* Top-Right: Quick Actions & Ambient Sounds */}
      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2">
        {/* Ambient Stall Rain/Hiss Sound Button */}
        <button
          id="ambient-sound-toggle-btn"
          onClick={handleToggleAmbient}
          title={ambientActive ? 'Turn off monsoon rain & tape hiss' : 'Turn on chai stall monsoon rain & tape hiss'}
          className={`glass-pill-subtle rounded-full px-3 py-1.5 sm:px-3.5 sm:py-2 flex items-center gap-1.5 text-xs font-medium transition-all duration-200 ${
            ambientActive
              ? 'border-amber-400/60 bg-amber-500/20 text-amber-200 shadow-amber-500/10'
              : 'text-white/80 hover:text-white hover:border-white/20'
          }`}
        >
          {ambientActive ? (
            <Volume2 className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-white/60" />
          )}
          <span className="hidden sm:inline">
            {ambientActive ? 'Rain & Hiss On' : 'Rain & Hiss'}
          </span>
        </button>

        {/* Playlist Drawer Button */}
        <button
          id="open-playlist-drawer-btn"
          onClick={onOpenPlaylistDrawer}
          title="Open Tracklist & Playlists"
          className="glass-pill-subtle rounded-full px-3 py-1.5 sm:px-3.5 sm:py-2 flex items-center gap-1.5 text-xs font-medium text-white/90 hover:text-white hover:border-white/25 transition-all duration-200"
        >
          <ListMusic className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">Playlists</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono border border-amber-500/30">
            {playlists.length}
          </span>
        </button>

        {/* The Old Vibes Info Modal */}
        <button
          id="open-nostalgia-info-btn"
          onClick={onOpenInfoModal}
          title="About The Old Vibes Radio"
          className="glass-pill-subtle rounded-full p-2 text-white/80 hover:text-white hover:border-white/25 transition-all duration-200"
        >
          <Info className="w-4 h-4" />
        </button>

        {/* Share Button */}
        <button
          id="share-app-btn"
          onClick={handleShare}
          title="Share The Old Vibes Radio"
          className="glass-pill-subtle rounded-full p-2 text-white/80 hover:text-white hover:border-white/25 transition-all duration-200 relative"
        >
          <Share2 className="w-4 h-4" />
          {copiedNotification && (
            <span className="absolute top-full mt-2 right-0 bg-stone-900 border border-white/20 text-[11px] font-sans text-amber-300 px-2.5 py-1 rounded-md shadow-xl whitespace-nowrap animate-fade-in">
              Link Copied!
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
