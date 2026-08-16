import React, { useState } from 'react';
import { Playlist, Track } from '../types';
import { X, Play, Pause, Disc3, Radio, Plus, ExternalLink } from 'lucide-react';

interface PlaylistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  playlists: Playlist[];
  currentPlaylist: Playlist;
  currentTrack: Track;
  isPlaying: boolean;
  onSelectTrack: (track: Track) => void;
  onSelectPlaylist: (playlist: Playlist) => void;
  onAddCustomUrl?: (url: string) => void;
}

export const PlaylistDrawer: React.FC<PlaylistDrawerProps> = ({
  isOpen,
  onClose,
  playlists,
  currentPlaylist,
  currentTrack,
  isPlaying,
  onSelectTrack,
  onSelectPlaylist,
  onAddCustomUrl,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [customInputUrl, setCustomInputUrl] = useState<string>('');
  const [showAddUrlInput, setShowAddUrlInput] = useState<boolean>(false);

  if (!isOpen) return null;

  const filteredTracks = currentPlaylist.tracks.filter((t) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.film.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInputUrl.trim() || !onAddCustomUrl) return;
    onAddCustomUrl(customInputUrl.trim());
    setCustomInputUrl('');
    setShowAddUrlInput(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-md transition-opacity">
      {/* Backdrop click to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Drawer Body */}
      <div
        id="playlist-drawer-panel"
        className="w-full max-w-md h-full bg-stone-900/95 border-l border-white/15 p-5 sm:p-6 flex flex-col shadow-2xl overflow-hidden animate-slide-left text-stone-100"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center border border-amber-500/30">
              <Disc3 className="w-4 h-4 animate-spin-slow" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">The Old Vibes Radio</h2>
              <p className="text-[11px] text-white/60">Live Retro Melodies Stream</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Playlist Selector Pills */}
        <div className="py-3 flex gap-2 overflow-x-auto no-scrollbar items-center">
          {playlists.map((pl) => {
            const isSelected = pl.id === currentPlaylist.id;
            return (
              <button
                key={pl.id}
                onClick={() => onSelectPlaylist(pl)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                  isSelected
                    ? 'bg-amber-500 text-stone-950 font-semibold shadow-md'
                    : 'bg-white/10 text-white/70 hover:bg-white/15 hover:text-white'
                }`}
              >
                <Radio className="w-3.5 h-3.5" />
                <span>{pl.name}</span>
                <span className="text-[10px] opacity-75 font-mono">({pl.tracks.length})</span>
              </button>
            );
          })}

          {onAddCustomUrl && (
            <button
              onClick={() => setShowAddUrlInput((prev) => !prev)}
              className="px-2.5 py-1.5 rounded-full text-xs font-medium bg-white/5 border border-white/10 hover:border-amber-400/40 text-white/70 hover:text-amber-300 transition-all flex items-center gap-1 shrink-0"
              title="Load custom playlist URL"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Load URL</span>
            </button>
          )}
        </div>

        {/* Custom YouTube URL Form */}
        {showAddUrlInput && (
          <form onSubmit={handleAddUrlSubmit} className="mb-3 p-2.5 bg-stone-950/70 border border-amber-400/30 rounded-xl space-y-2">
            <div className="text-[11px] text-amber-300 font-medium">Paste YouTube Video or Playlist Link:</div>
            <div className="flex gap-2">
              <input
                type="text"
                value={customInputUrl}
                onChange={(e) => setCustomInputUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=...&list=..."
                className="flex-1 bg-white/5 border border-white/15 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-xs rounded-lg shadow"
              >
                Add
              </button>
            </div>
          </form>
        )}

        {/* Playlist Description */}
        <div className="text-xs text-white/60 italic pb-2 px-1 flex items-center justify-between">
          <span>"{currentPlaylist.subtitle}"</span>
        </div>

        {/* Search Filter */}
        <div className="relative my-2">
          <input
            type="text"
            placeholder="Search song or film title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-amber-400/50 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white text-xs"
            >
              Clear
            </button>
          )}
        </div>

        {/* Track List Items */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-2 mt-2">
          {filteredTracks.map((track) => {
            const isCurrent = track.id === currentTrack.id;
            return (
              <div
                key={track.id}
                onClick={() => onSelectTrack(track)}
                className={`group p-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3.5 ${
                  isCurrent
                    ? 'bg-amber-500/15 border-amber-400/50 shadow-md'
                    : 'bg-white/[0.04] border-white/5 hover:bg-white/[0.08] hover:border-white/15'
                }`}
              >
                {/* Index / Playing icon / Vinyl thumbnail */}
                <div className="relative w-11 h-11 shrink-0 rounded-full overflow-hidden border border-white/20 bg-stone-950">
                  <img
                    src={track.coverUrl}
                    alt={track.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {isCurrent && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      {isPlaying ? (
                        <span className="flex items-end gap-0.5 h-3">
                          <span className="w-1 bg-amber-400 h-full animate-bounce" />
                          <span className="w-1 bg-amber-400 h-2/3 animate-bounce delay-75" />
                          <span className="w-1 bg-amber-400 h-4/5 animate-bounce delay-150" />
                        </span>
                      ) : (
                        <Pause className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                      )}
                    </div>
                  )}
                </div>

                {/* Track Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4
                      className={`text-sm font-semibold truncate ${
                        isCurrent ? 'text-amber-300' : 'text-white group-hover:text-amber-200'
                      }`}
                    >
                      {track.title}
                    </h4>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/10 text-white/70 shrink-0">
                      {track.year}
                    </span>
                  </div>

                  <p className="text-xs text-white/70 truncate mt-0.5">{track.artist}</p>

                  <div className="flex items-center gap-2 text-[10px] text-white/40 mt-1">
                    <span>{track.film}</span>
                    <span>•</span>
                    <span className="font-mono">
                      {Math.floor(track.duration / 60)}:
                      {(track.duration % 60).toString().padStart(2, '0')}
                    </span>
                  </div>
                </div>

                {/* Play action hint */}
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white/40 group-hover:text-amber-300 group-hover:bg-amber-400/10 transition-all shrink-0">
                  {isCurrent && isPlaying ? (
                    <Pause className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="pt-3 border-t border-white/10 text-[10px] text-white/40 flex items-center justify-between">
          <span>The Old Vibes Audio Broadcast</span>
          <span>Golden Era Melodies</span>
        </div>
      </div>
    </div>
  );
};
