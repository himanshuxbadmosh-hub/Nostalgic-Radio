/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useEffect } from 'react';
import { PLAYLISTS } from './data/playlists';
import { Playlist, Track, PlaybackStatus } from './types';
import { TopBar } from './components/TopBar';
import { DesktopPlayer } from './components/DesktopPlayer';
import { MobilePlayer } from './components/MobilePlayer';
import { YouTubeAudioEngine } from './components/YouTubeAudioEngine';
import { PlaylistDrawer } from './components/PlaylistDrawer';
import { NostalgiaStoryModal } from './components/NostalgiaStoryModal';
import { radioSynthesizer } from './utils/radioMusicEngine';
import bgWideImage from './assets/images/chai_tapri_scene_wide_1786872602638.jpg';
import bgTallImage from './assets/images/chai_tapri_scene_tall_1786872625093.jpg';

export default function App() {
  // 1. Core State
  const [allPlaylists, setAllPlaylists] = useState<Playlist[]>(PLAYLISTS);
  const [currentPlaylist, setCurrentPlaylist] = useState<Playlist>(PLAYLISTS[0]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const playbackStatus: PlaybackStatus = isPlaying ? 'playing' : 'paused';
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(PLAYLISTS[0]?.tracks[0]?.duration || 295);
  const [volume, setVolume] = useState<number>(85);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [seekTarget, setSeekTarget] = useState<number | null>(null);
  const [nextTrigger, setNextTrigger] = useState<number>(0);
  const [prevTrigger, setPrevTrigger] = useState<number>(0);

  // Dynamic live track info from YouTube player if available
  const [liveTrackInfo, setLiveTrackInfo] = useState<{ title?: string; artist?: string; videoId?: string }>({});

  // UI Drawer & Modal toggles
  const [isPlaylistDrawerOpen, setIsPlaylistDrawerOpen] = useState<boolean>(false);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState<boolean>(false);

  const baseTrack: Track = currentPlaylist.tracks[currentTrackIndex] || currentPlaylist.tracks[0];
  const currentTrack: Track = {
    ...baseTrack,
    title: liveTrackInfo.title || baseTrack.title,
    artist: liveTrackInfo.artist || baseTrack.artist,
  };

  // 2. Playback Handlers
  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (next) {
        radioSynthesizer.init();
      }
      return next;
    });
  }, []);

  const handleNextTrack = useCallback(() => {
    setNextTrigger((prev) => prev + 1);
    setCurrentTrackIndex((prevIndex) => {
      const nextIndex = (prevIndex + 1) % currentPlaylist.tracks.length;
      return nextIndex;
    });
    setCurrentTime(0);
    setIsPlaying(true);
    radioSynthesizer.init();
  }, [currentPlaylist.tracks.length]);

  const handlePrevTrack = useCallback(() => {
    setPrevTrigger((prev) => prev + 1);
    setCurrentTrackIndex((prevIndex) => {
      const nextIndex = (prevIndex - 1 + currentPlaylist.tracks.length) % currentPlaylist.tracks.length;
      return nextIndex;
    });
    setCurrentTime(0);
    setIsPlaying(true);
    radioSynthesizer.init();
  }, [currentPlaylist.tracks.length]);

  const handleSelectTrack = useCallback((track: Track) => {
    const idx = currentPlaylist.tracks.findIndex((t) => t.id === track.id);
    if (idx !== -1) {
      setCurrentTrackIndex(idx);
      setLiveTrackInfo({});
      setCurrentTime(0);
      setIsPlaying(true);
      radioSynthesizer.init();
      setIsPlaylistDrawerOpen(false);
    }
  }, [currentPlaylist.tracks]);

  // Playlist switching
  const handleSelectPlaylist = useCallback((playlist: Playlist) => {
    setCurrentPlaylist(playlist);
    setCurrentTrackIndex(0);
    setLiveTrackInfo({});
    setCurrentTime(0);
    setDuration(playlist.tracks[0]?.duration || 295);
    setIsPlaying(true);
    radioSynthesizer.init();
  }, []);

  const handleAddCustomUrl = useCallback((url: string) => {
    try {
      let videoId = 'B8MSjHTo154';
      let playlistId: string | undefined = undefined;

      if (url.includes('list=')) {
        const listMatch = url.match(/[?&]list=([^&]+)/);
        if (listMatch) playlistId = listMatch[1];
      }
      if (url.includes('v=')) {
        const vMatch = url.match(/[?&]v=([^&]+)/);
        if (vMatch) videoId = vMatch[1];
      } else if (url.includes('youtu.be/')) {
        const id = url.split('youtu.be/')[1]?.split('?')[0];
        if (id) videoId = id;
      }

      const customPlaylist: Playlist = {
        id: `custom-${Date.now()}`,
        name: playlistId ? 'Custom Playlist Stream' : 'Custom Audio Stream',
        subtitle: 'Loaded via user provided link',
        iconName: 'Radio',
        youtubePlaylistId: playlistId,
        youtubeUrl: url,
        tracks: [
          {
            id: `custom-track-${Date.now()}`,
            title: 'Custom Stream Melody',
            artist: 'Online Broadcast',
            film: 'The Old Vibes Radio',
            year: 2001,
            duration: 300,
            videoId: videoId,
            coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop',
            accentColor: '#E11D48',
            trivia: `Audio broadcast on The Old Vibes (${url})`,
          },
        ],
      };

      setAllPlaylists((prev) => [customPlaylist, ...prev]);
      handleSelectPlaylist(customPlaylist);
      setIsPlaylistDrawerOpen(false);
    } catch (e) {
      console.error('Error adding custom url:', e);
    }
  }, [handleSelectPlaylist]);

  const handleSeek = useCallback((timestamp: number) => {
    setSeekTarget(timestamp);
    setCurrentTime(timestamp);
  }, []);

  const handleSeekComplete = useCallback(() => {
    setSeekTarget(null);
  }, []);

  const handleTimeUpdate = useCallback((curr: number, dur: number) => {
    setCurrentTime(curr);
    if (dur > 0) {
      setDuration(dur);
    }
  }, []);

  const handleTrackError = useCallback((errorCode: number, videoId: string) => {
    console.warn(`Audio engine handled error ${errorCode} on videoId ${videoId}. Seamlessly continuing playback with radio audio engine.`);
  }, []);

  const handleVideoDataFetched = useCallback((data: { title: string; artist: string; videoId: string }) => {
    if (data.title || data.artist) {
      setLiveTrackInfo({
        title: data.title,
        artist: data.artist,
        videoId: data.videoId,
      });
    }
  }, []);

  // Keyboard Shortcuts: Space for play/pause, Left/Right for Seek, J/K/N/P for Prev/Next
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleSeek(Math.min(duration, currentTime + 5));
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handleSeek(Math.max(0, currentTime - 5));
      } else if (e.key === 'n' || e.key === 'N') {
        handleNextTrack();
      } else if (e.key === 'p' || e.key === 'P') {
        handlePrevTrack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleTogglePlay, handleSeek, handleNextTrack, handlePrevTrack, currentTime, duration]);

  return (
    <main className="relative flex min-h-dvh flex-1 flex-col items-center justify-between overflow-hidden text-stone-100">
      {/* 1. Dynamic Background Div (-z-20), responsive picture element & chai stall backdrop */}
      <div
        id="nostalgia-hero-bg-layer"
        className="fixed inset-0 -z-20 overflow-hidden select-none pointer-events-none transition-all duration-700"
      >
        <picture className="w-full h-full">
          <source media="(orientation: portrait)" srcSet={bgTallImage} />
          <source media="(orientation: landscape)" srcSet={bgWideImage} />
          <img
            src={bgWideImage}
            alt="Chai Tapri 2D Scene"
            className="w-full h-full object-cover object-center sm:object-[center_32%] transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/65 pointer-events-none" />
      </div>

      {/* 2. Fixed Grain Overlay (-z-10) with SVG feTurbulence data-URI */}
      <div
        id="nostalgia-grain-overlay-layer"
        className="fixed inset-0 -z-10 grain-overlay"
      />

      {/* 3. Fixed Top Row: Clock top-left, Listener count top-center, Ambient & Info top-right */}
      <TopBar
        currentPlaylist={currentPlaylist}
        playlists={allPlaylists}
        onSelectPlaylist={handleSelectPlaylist}
        onOpenPlaylistDrawer={() => setIsPlaylistDrawerOpen(true)}
        onOpenInfoModal={() => setIsInfoModalOpen(true)}
      />

      {/* Center Atmospheric Branding */}
      <div className="flex-1 w-full flex flex-col items-center justify-center px-4 pt-16 pb-36 pointer-events-none z-10">
        <div className="text-center max-w-lg mx-auto pointer-events-auto select-none transition-all duration-300">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] font-sans">
            The Old Vibes
          </h1>

          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="text-[11px] font-semibold text-rose-300/90 font-mono px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40">
              💔 दिल मेरा तोड़ दिया
            </span>
            <span className="text-[11px] font-semibold text-amber-300/90 font-mono px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40">
              ☕ कसूर & 90s-2000s Mix
            </span>
          </div>

          <p className="text-xs sm:text-sm text-stone-200/90 mt-2.5 font-normal max-w-sm mx-auto leading-relaxed drop-shadow-md">
            Timeless 90s & 2000s Bollywood melodies echoing at the roadside chai tapri.
          </p>
        </div>
      </div>

      {/* 4. Bottom-Anchored Centerpiece Player */}
      <div className="fixed inset-x-0 bottom-0 z-30 pointer-events-none safe-bottom-corner px-4 sm:px-6 pb-3 sm:pb-5 flex flex-col items-center justify-end">
        {/* Desktop Player Pill */}
        <DesktopPlayer
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          playbackStatus={playbackStatus}
          currentTime={currentTime}
          duration={duration}
          onTogglePlay={handleTogglePlay}
          onPrevTrack={handlePrevTrack}
          onNextTrack={handleNextTrack}
          onSeek={handleSeek}
          volume={volume}
          isMuted={isMuted}
          onVolumeChange={(val) => {
            setVolume(val);
            if (isMuted && val > 0) setIsMuted(false);
          }}
          onToggleMute={() => setIsMuted(!isMuted)}
          onOpenPlaylistDrawer={() => setIsPlaylistDrawerOpen(true)}
        />

        {/* Mobile Player Card */}
        <MobilePlayer
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          playbackStatus={playbackStatus}
          currentTime={currentTime}
          duration={duration}
          onTogglePlay={handleTogglePlay}
          onPrevTrack={handlePrevTrack}
          onNextTrack={handleNextTrack}
          onSeek={handleSeek}
          onOpenPlaylistDrawer={() => setIsPlaylistDrawerOpen(true)}
        />
      </div>

      {/* Pure Invisible Audio Engine (zero screen visual footprint) */}
      <YouTubeAudioEngine
        currentTrack={currentTrack}
        currentPlaylist={currentPlaylist}
        isPlaying={isPlaying}
        onTimeUpdate={handleTimeUpdate}
        onTrackEnd={handleNextTrack}
        onError={handleTrackError}
        onVideoDataFetched={handleVideoDataFetched}
        volume={volume}
        isMuted={isMuted}
        seekTarget={seekTarget}
        onSeekComplete={handleSeekComplete}
        nextTrigger={nextTrigger}
        prevTrigger={prevTrigger}
      />

      {/* Slide-out Playlist & Track Selection Drawer */}
      <PlaylistDrawer
        isOpen={isPlaylistDrawerOpen}
        onClose={() => setIsPlaylistDrawerOpen(false)}
        playlists={allPlaylists}
        currentPlaylist={currentPlaylist}
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onSelectTrack={handleSelectTrack}
        onSelectPlaylist={handleSelectPlaylist}
        onAddCustomUrl={handleAddCustomUrl}
      />

      {/* The Old Vibes Info Modal */}
      <NostalgiaStoryModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        currentTrack={currentTrack}
      />
    </main>
  );
}

