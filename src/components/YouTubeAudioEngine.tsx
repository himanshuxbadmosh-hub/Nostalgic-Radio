import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Track, Playlist, PlaybackStatus } from '../types';
import { radioSynthesizer } from '../utils/radioMusicEngine';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

interface YouTubeAudioEngineProps {
  currentTrack: Track;
  currentPlaylist?: Playlist;
  isPlaying: boolean;
  onStateChange?: (status: PlaybackStatus) => void;
  onTimeUpdate: (currentTime: number, duration: number) => void;
  onTrackEnd: () => void;
  onError?: (errorCode: number, videoId: string) => void;
  onVideoDataFetched?: (data: { title: string; artist: string; videoId: string }) => void;
  volume: number; // 0 - 100
  isMuted: boolean;
  seekTarget: number | null; // seek request timestamp in seconds
  onSeekComplete: () => void;
  nextTrigger?: number;
  prevTrigger?: number;
}

export const YouTubeAudioEngine: React.FC<YouTubeAudioEngineProps> = ({
  currentTrack,
  currentPlaylist,
  isPlaying,
  onTimeUpdate,
  onTrackEnd,
  onError,
  onVideoDataFetched,
  volume,
  isMuted,
  seekTarget,
  onSeekComplete,
  nextTrigger,
  prevTrigger,
}) => {
  const containerId = 'youtube-engine-iframe-slot';
  const playerRef = useRef<any>(null);
  const isPlayerReadyRef = useRef<boolean>(false);
  const currentVideoIdRef = useRef<string>(currentTrack.videoId || 'B8MSjHTo154');
  const isPlayingRef = useRef<boolean>(isPlaying);
  const [usingFallbackSynth, setUsingFallbackSynth] = useState<boolean>(false);
  const synthTimeRef = useRef<number>(0);

  // Keep refs in sync
  isPlayingRef.current = isPlaying;

  // 1. Initialize YouTube Player
  const initializePlayer = useCallback(() => {
    if (!window.YT || !window.YT.Player) return;
    if (playerRef.current) return;

    try {
      playerRef.current = new window.YT.Player(containerId, {
        height: '180',
        width: '320',
        videoId: currentTrack.videoId || 'B8MSjHTo154',
        playerVars: {
          autoplay: isPlaying ? 1 : 0,
          controls: 0,
          disablekb: 1,
          enablejsapi: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
        },
        events: {
          onReady: (event: any) => {
            isPlayerReadyRef.current = true;
            try {
              event.target.setVolume(volume);
              if (isMuted) {
                event.target.mute();
              } else {
                event.target.unMute();
              }
              if (isPlayingRef.current) {
                event.target.playVideo();
              }
            } catch (e) {
              console.warn('YouTube onReady setup notice:', e);
            }
          },
          onStateChange: (event: any) => {
            // 0 = ENDED, 1 = PLAYING, 2 = PAUSED, 3 = BUFFERING
            if (event.data === window.YT.PlayerState.ENDED) {
              onTrackEnd();
            } else if (event.data === window.YT.PlayerState.PLAYING) {
              setUsingFallbackSynth(false);
              radioSynthesizer.pause();
              try {
                const duration = event.target.getDuration();
                const currentTime = event.target.getCurrentTime();
                if (typeof duration === 'number' && duration > 0) {
                  onTimeUpdate(Math.floor(currentTime), Math.floor(duration));
                }
                const videoData = event.target.getVideoData();
                if (videoData && videoData.title && onVideoDataFetched) {
                  onVideoDataFetched({
                    title: videoData.title,
                    artist: videoData.author || currentTrack.artist,
                    videoId: currentTrack.videoId,
                  });
                }
              } catch (e) {
                // Ignore transient cross-frame access
              }
            }
          },
          onError: (event: any) => {
            console.warn(`YouTube Player reported code ${event.data} on video ${currentTrack.videoId}. Activating audio engine.`);
            onError?.(event.data, currentTrack.videoId);
            setUsingFallbackSynth(true);
            if (isPlayingRef.current) {
              radioSynthesizer.playTrack(currentTrack.id);
            }
          },
        },
      });
    } catch (err) {
      console.warn('YouTube Player initialization exception:', err);
      setUsingFallbackSynth(true);
      if (isPlayingRef.current) {
        radioSynthesizer.playTrack(currentTrack.id);
      }
    }
  }, [currentTrack.videoId, currentTrack.artist, currentTrack.id, isPlaying, isMuted, volume, onTrackEnd, onTimeUpdate, onVideoDataFetched, onError]);

  // Load YouTube API script if needed and trigger initialization
  useEffect(() => {
    if (window.YT && window.YT.Player) {
      initializePlayer();
      return;
    }

    const existingTag = document.querySelector('script[src*="youtube.com/iframe_api"]');
    if (!existingTag) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);
    }

    const prevOnReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevOnReady) prevOnReady();
      initializePlayer();
    };

    const pollInterval = window.setInterval(() => {
      if (window.YT && window.YT.Player) {
        window.clearInterval(pollInterval);
        initializePlayer();
      }
    }, 200);

    // Watchdog: If YouTube API takes more than 3 seconds to load and user pressed play, activate fallback audio
    const watchdog = window.setTimeout(() => {
      if (!isPlayerReadyRef.current && isPlayingRef.current) {
        console.info('YouTube API initializing slowly, starting ambient audio track.');
        setUsingFallbackSynth(true);
        radioSynthesizer.playTrack(currentTrack.id);
      }
    }, 3000);

    return () => {
      window.clearInterval(pollInterval);
      window.clearTimeout(watchdog);
    };
  }, [initializePlayer, currentTrack.id]);

  // 2. Track Change: Load new video
  useEffect(() => {
    const videoId = currentTrack.videoId || 'B8MSjHTo154';
    if (currentVideoIdRef.current !== videoId) {
      currentVideoIdRef.current = videoId;
      synthTimeRef.current = 0;
      if (isPlayerReadyRef.current && playerRef.current) {
        try {
          if (typeof playerRef.current.loadVideoById === 'function') {
            if (isPlaying) {
              playerRef.current.loadVideoById(videoId);
            } else {
              playerRef.current.cueVideoById(videoId);
            }
          }
        } catch (e) {
          console.warn('Error loading new video into player:', e);
        }
      }

      if (usingFallbackSynth && isPlaying) {
        radioSynthesizer.playTrack(currentTrack.id);
      }
    }
  }, [currentTrack.videoId, currentTrack.id, isPlaying, usingFallbackSynth]);

  // 3. Play / Pause Control
  useEffect(() => {
    if (usingFallbackSynth) {
      radioSynthesizer.setVolume(volume);
      radioSynthesizer.setMute(isMuted);
      if (isPlaying) {
        radioSynthesizer.playTrack(currentTrack.id);
      } else {
        radioSynthesizer.pause();
      }
      return;
    }

    if (isPlayerReadyRef.current && playerRef.current) {
      try {
        if (isPlaying) {
          if (typeof playerRef.current.playVideo === 'function') {
            playerRef.current.playVideo();
          }
        } else {
          if (typeof playerRef.current.pauseVideo === 'function') {
            playerRef.current.pauseVideo();
          }
        }
      } catch (e) {
        console.warn('Error toggling play/pause in YouTube player:', e);
      }
    } else if (isPlaying) {
      // If player not ready yet when play is pressed, also trigger fallback audio to prevent silence
      radioSynthesizer.setVolume(volume);
      radioSynthesizer.setMute(isMuted);
      radioSynthesizer.playTrack(currentTrack.id);
    }
  }, [isPlaying, usingFallbackSynth, currentTrack.id, volume, isMuted]);

  // 4. Volume & Mute Sync
  useEffect(() => {
    radioSynthesizer.setVolume(volume);
    radioSynthesizer.setMute(isMuted);

    if (isPlayerReadyRef.current && playerRef.current) {
      try {
        if (typeof playerRef.current.setVolume === 'function') {
          playerRef.current.setVolume(volume);
        }
        if (isMuted && typeof playerRef.current.mute === 'function') {
          playerRef.current.mute();
        } else if (!isMuted && typeof playerRef.current.unMute === 'function') {
          playerRef.current.unMute();
        }
      } catch (e) {
        console.warn('Volume sync notice:', e);
      }
    }
  }, [volume, isMuted]);

  // 5. Seek Synchronization
  useEffect(() => {
    if (seekTarget !== null) {
      if (isPlayerReadyRef.current && playerRef.current && typeof playerRef.current.seekTo === 'function') {
        try {
          playerRef.current.seekTo(seekTarget, true);
        } catch (e) {
          console.warn('Seek error:', e);
        }
      }
      synthTimeRef.current = seekTarget;
      onSeekComplete();
    }
  }, [seekTarget, onSeekComplete]);

  // 6. Polling Progress & Time Loop
  useEffect(() => {
    if (!isPlaying) return;

    const intervalId = window.setInterval(() => {
      if (usingFallbackSynth) {
        synthTimeRef.current += 1;
        onTimeUpdate(synthTimeRef.current, currentTrack.duration || 300);
        if (synthTimeRef.current >= (currentTrack.duration || 300)) {
          synthTimeRef.current = 0;
          onTrackEnd();
        }
        return;
      }

      if (isPlayerReadyRef.current && playerRef.current) {
        try {
          if (typeof playerRef.current.getCurrentTime === 'function' && typeof playerRef.current.getDuration === 'function') {
            const current = playerRef.current.getCurrentTime();
            const dur = playerRef.current.getDuration();
            if (typeof current === 'number' && typeof dur === 'number' && dur > 0) {
              onTimeUpdate(Math.floor(current), Math.floor(dur));
            }
          }
        } catch (e) {
          // ignore
        }
      }
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isPlaying, usingFallbackSynth, onTimeUpdate, onTrackEnd, currentTrack.duration]);

  return (
    <div
      id="nostalgia-audio-engine-core"
      aria-hidden="true"
      className="fixed pointer-events-none opacity-0 overflow-hidden w-6 h-6 bottom-1 right-1 z-0"
    >
      <div id={containerId} className="w-full h-full" />
    </div>
  );
};

export default YouTubeAudioEngine;
