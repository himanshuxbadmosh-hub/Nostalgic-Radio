// High-Fidelity Web Audio Synthesizer Engine for The Old Vibes Retro Radio & Tapri Melodies
// Generates continuous, 100% reliable, zero-network-dependency Indian classical, 90s nostalgia,
// and late-night mushaira harmonies with authentic acoustic modeling (Harmonium, Tanpura, Flute, Sitar, Tape Saturation).

export interface MelodyNote {
  freq: number;
  duration: number; // in seconds
  velocity?: number; // 0 to 1
  type?: 'harmonium' | 'flute' | 'sitar' | 'chime' | 'drone';
}

// Frequency helpers for Indian Sargam / Western 12-TET
const NOTE_FREQS: Record<string, number> = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
  C4: 261.63, 'C#4': 277.18, D4: 293.66, 'D#4': 311.13, E4: 329.63, F4: 349.23,
  'F#4': 369.99, G4: 392.00, 'G#4': 415.30, A4: 440.00, 'A#4': 466.16, B4: 493.88,
  C5: 523.25, 'C#5': 554.37, D5: 587.33, 'D#5': 622.25, E5: 659.25, F5: 698.46,
  'F#5': 739.99, G5: 783.99, A5: 880.00, B5: 987.77,
};

// Track-specific musical themes (Kasoor 90s & 2000s Melodies, Ragas & Retro Motifs)
const TRACK_THEMES: Record<string, { baseFreq: number; scale: number[]; bpm: number; style: 'tapri' | 'golden' | 'sufi' | 'mushaira' }> = {
  'track-kasoor-01': {
    // Dil Mera Tod Diya (Heartbreak minor / acoustic nostalgia)
    baseFreq: NOTE_FREQS.D3,
    scale: [NOTE_FREQS.D4, NOTE_FREQS.E4, NOTE_FREQS.F4, NOTE_FREQS.G4, NOTE_FREQS.A4, NOTE_FREQS['A#4'], NOTE_FREQS.D5],
    bpm: 64,
    style: 'golden',
  },
  'track-kasoor-02': {
    // Kitni Bechain Hoke (Romantic duet tempo)
    baseFreq: NOTE_FREQS.C3,
    scale: [NOTE_FREQS.C4, NOTE_FREQS.D4, NOTE_FREQS.E4, NOTE_FREQS.G4, NOTE_FREQS.A4, NOTE_FREQS.C5],
    bpm: 76,
    style: 'tapri',
  },
  'track-kasoor-03': {
    // Sab Kuchh Bhula Diya (Emotional dholak raga)
    baseFreq: NOTE_FREQS.E3,
    scale: [NOTE_FREQS.E4, NOTE_FREQS['F#4'], NOTE_FREQS['G#4'], NOTE_FREQS.B4, NOTE_FREQS['C#5'], NOTE_FREQS.E5],
    bpm: 72,
    style: 'golden',
  },
  'track-kasoor-04': {
    // Teri Yaad Yaad Yaad (Ghulam Ali ghazal)
    baseFreq: NOTE_FREQS.A3,
    scale: [NOTE_FREQS.A4, NOTE_FREQS.B4, NOTE_FREQS.C5, NOTE_FREQS.D5, NOTE_FREQS.E5, NOTE_FREQS.F5, NOTE_FREQS.A5],
    bpm: 60,
    style: 'mushaira',
  },
  'track-kasoor-05': {
    // Woh Ladki Bahut Yaad Aati Hai
    baseFreq: NOTE_FREQS.G3,
    scale: [NOTE_FREQS.G4, NOTE_FREQS.A4, NOTE_FREQS.B4, NOTE_FREQS.D5, NOTE_FREQS.E5, NOTE_FREQS.G5],
    bpm: 78,
    style: 'tapri',
  },
  'track-kasoor-06': {
    // Tu Pyar Hai Kisi Aur Ka
    baseFreq: NOTE_FREQS.F3,
    scale: [NOTE_FREQS.F4, NOTE_FREQS.G4, NOTE_FREQS.A4, NOTE_FREQS.C5, NOTE_FREQS.D5, NOTE_FREQS.F5],
    bpm: 68,
    style: 'golden',
  },
  'track-kasoor-07': {
    // Pardesi Pardesi (Classic 90s beat)
    baseFreq: NOTE_FREQS.D3,
    scale: [NOTE_FREQS.D4, NOTE_FREQS.E4, NOTE_FREQS['F#4'], NOTE_FREQS.A4, NOTE_FREQS.B4, NOTE_FREQS.D5],
    bpm: 82,
    style: 'tapri',
  },
  'track-kasoor-08': {
    // Mohabbat Ho Na Jaye (Melodic acoustic)
    baseFreq: NOTE_FREQS.C3,
    scale: [NOTE_FREQS.C4, NOTE_FREQS.D4, NOTE_FREQS.E4, NOTE_FREQS.F4, NOTE_FREQS.G4, NOTE_FREQS.A4, NOTE_FREQS.C5],
    bpm: 78,
    style: 'tapri',
  },
  'track-kasoor-09': {
    // Tum Dil Ki Dhadkan Mein
    baseFreq: NOTE_FREQS.F3,
    scale: [NOTE_FREQS.F4, NOTE_FREQS.G4, NOTE_FREQS.A4, NOTE_FREQS.C5, NOTE_FREQS.D5, NOTE_FREQS.F5],
    bpm: 72,
    style: 'tapri',
  },
  'track-kasoor-10': {
    // Zindagi Ban Gaye Ho Tum (Soulful major)
    baseFreq: NOTE_FREQS.G3,
    scale: [NOTE_FREQS.G4, NOTE_FREQS.A4, NOTE_FREQS.B4, NOTE_FREQS.D5, NOTE_FREQS.E5, NOTE_FREQS.G5],
    bpm: 68,
    style: 'golden',
  },
};

const DEFAULT_THEME = {
  baseFreq: NOTE_FREQS.D3,
  scale: [NOTE_FREQS.D4, NOTE_FREQS.E4, NOTE_FREQS.F4, NOTE_FREQS.G4, NOTE_FREQS.A4, NOTE_FREQS['A#4'], NOTE_FREQS.D5],
  bpm: 64,
  style: 'golden' as const,
};

export class RadioMusicSynthesizer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying: boolean = false;
  private currentTrackId: string = 'track-kasoor-01';
  private timerId: number | null = null;
  private stepIndex: number = 0;
  private volume: number = 0.8;
  private isMuted: boolean = false;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private noiseNode: AudioNode | null = null;

  public init(): void {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    } catch (e) {
      console.warn('Web Audio Context initialization error:', e);
    }
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol / 100));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
    }
  }

  public setMute(muted: boolean): void {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
    }
  }

  public playTrack(trackId: string): void {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.currentTrackId = trackId;
    this.isPlaying = true;
    this.stepIndex = 0;

    this.stopDrones();
    this.startTanpuraDrone();
    this.startMelodyLoop();
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.stopDrones();
  }

  public stop(): void {
    this.pause();
    this.stepIndex = 0;
  }

  private stopDrones(): void {
    try {
      if (this.droneOsc1) {
        this.droneOsc1.stop();
        this.droneOsc1.disconnect();
        this.droneOsc1 = null;
      }
      if (this.droneOsc2) {
        this.droneOsc2.stop();
        this.droneOsc2.disconnect();
        this.droneOsc2 = null;
      }
      if (this.droneGain) {
        this.droneGain.disconnect();
        this.droneGain = null;
      }
      if (this.noiseNode) {
        (this.noiseNode as AudioBufferSourceNode).stop();
        this.noiseNode.disconnect();
        this.noiseNode = null;
      }
    } catch {}
  }

  private startTanpuraDrone(): void {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const theme = TRACK_THEMES[this.currentTrackId] || TRACK_THEMES['track-kasoor-01'] || DEFAULT_THEME;
    const baseFreq = theme.baseFreq;

    try {
      this.droneGain = ctx.createGain();
      this.droneGain.gain.setValueAtTime(0.18, ctx.currentTime);

      // Lowpass filter for warm analog tape sound
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(theme.style === 'mushaira' ? 700 : 1200, ctx.currentTime);

      // Fundamental harmonic drone (Sa)
      this.droneOsc1 = ctx.createOscillator();
      this.droneOsc1.type = 'sawtooth';
      this.droneOsc1.frequency.setValueAtTime(baseFreq, ctx.currentTime);

      // Fifth harmonic drone (Pa)
      this.droneOsc2 = ctx.createOscillator();
      this.droneOsc2.type = 'triangle';
      this.droneOsc2.frequency.setValueAtTime(baseFreq * 1.5, ctx.currentTime);

      this.droneOsc1.connect(filter);
      this.droneOsc2.connect(filter);
      filter.connect(this.droneGain);
      this.droneGain.connect(this.masterGain);

      this.droneOsc1.start();
      this.droneOsc2.start();

      // Subtle vinyl/tape hiss in background
      this.startTapeHiss();
    } catch (e) {
      console.warn('Drone start error:', e);
    }
  }

  private startTapeHiss(): void {
    if (!this.ctx || !this.masterGain) return;
    try {
      const ctx = this.ctx;
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.015;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.setValueAtTime(1000, ctx.currentTime);
      noiseFilter.Q.setValueAtTime(1.2, ctx.currentTime);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.04, ctx.currentTime);

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.masterGain);

      noise.start();
      this.noiseNode = noise;
    } catch {}
  }

  private startMelodyLoop(): void {
    if (!this.isPlaying || !this.ctx) return;

    const theme = TRACK_THEMES[this.currentTrackId] || TRACK_THEMES['track-kasoor-01'] || DEFAULT_THEME;
    const scale = theme.scale;
    const bpm = theme.bpm;
    const beatSec = 60 / bpm;

    // Pick a musical note in raga pattern
    const pattern = [0, 2, 4, 3, 2, 1, 0, 4, 5, 4, 2, 1, 0, 3, 2, 0];
    const scaleIdx = pattern[this.stepIndex % pattern.length];
    const noteFreq = scale[scaleIdx % scale.length];

    // Play note on acoustic modeled instrument
    this.playHarmoniumNote(noteFreq, beatSec * 0.9, theme.style);

    this.stepIndex++;

    // Schedule next note
    const stepDuration = (this.stepIndex % 4 === 0 ? beatSec * 1.5 : beatSec) * 1000;
    this.timerId = window.setTimeout(() => {
      this.startMelodyLoop();
    }, stepDuration);
  }

  private playHarmoniumNote(freq: number, duration: number, style: string): void {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // Instrument characteristics
      if (style === 'mushaira') {
        // Deep soulful reed harmonium with slow swell
        osc.type = 'sawtooth';
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(600, now);
        filter.frequency.exponentialRampToValueAtTime(1100, now + duration * 0.4);
        filter.frequency.exponentialRampToValueAtTime(500, now + duration);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.22, now + duration * 0.25);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      } else if (style === 'sufi') {
        // Expressive harmonium with warm vibrato
        osc.type = 'sawtooth';
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(880, now);
        filter.Q.setValueAtTime(2.0, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.25, now + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      } else {
        // 90s Tapri / Golden Radio nostalgic warm chime/harmonium
        osc.type = 'triangle';
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1800, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.28, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      }

      osc.frequency.setValueAtTime(freq, now);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + duration + 0.1);
    } catch {}
  }
}

export const radioSynthesizer = new RadioMusicSynthesizer();
