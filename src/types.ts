export interface Track {
  id: string;
  title: string;
  artist: string;
  film: string;
  year: number;
  duration: number; // in seconds
  videoId: string; // YouTube official video ID
  audioUrl?: string; // Direct high-fidelity HTML5 audio stream or recording
  coverUrl?: string; // High-res poster or artwork
  accentColor?: string; // Hex or tailwind accent color
  trivia?: string;
}

export interface Playlist {
  id: string;
  name: string;
  subtitle: string;
  iconName: string;
  youtubePlaylistId?: string;
  youtubeUrl?: string;
  tracks: Track[];
}

export type PlaybackStatus = 'unstarted' | 'buffering' | 'playing' | 'paused' | 'ended' | 'error';
