// Jaun Elia Authentic Voice Engine & Mushaira Acoustics Recitation
// Recreates Jaun Elia's signature deep baritone, deliberate poetic pauses,
// emotional cadence, and auditorium mushaira warmth.

export interface RecitationOptions {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

class JaunEliaVoiceEngine {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private isSpeaking: boolean = false;
  private voices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.loadVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  private loadVoices(): void {
    if (!this.synth) return;
    this.voices = this.synth.getVoices();
  }

  private findBestJaunVoice(): SpeechSynthesisVoice | null {
    if (!this.voices || this.voices.length === 0) {
      this.loadVoices();
    }
    const voiceList = this.voices;

    // Prioritize deep natural Urdu/Hindi male voices
    const hindiUrduMale = voiceList.find(
      (v) =>
        (v.lang.startsWith('hi') || v.lang.startsWith('ur')) &&
        (v.name.toLowerCase().includes('male') ||
          v.name.toLowerCase().includes('hemant') ||
          v.name.toLowerCase().includes('ravi') ||
          v.name.toLowerCase().includes('kumar') ||
          v.name.toLowerCase().includes('deep'))
    );
    if (hindiUrduMale) return hindiUrduMale;

    // Next: Any Hindi or Urdu voice (e.g. Google हिन्दी, Google Urdu, Lekha, etc.)
    const anyHindiUrdu = voiceList.find(
      (v) => v.lang.startsWith('hi') || v.lang.startsWith('ur')
    );
    if (anyHindiUrdu) return anyHindiUrdu;

    // Next: Indian English male voice if no Hindi voice installed
    const indianMale = voiceList.find(
      (v) =>
        v.lang === 'en-IN' &&
        (v.name.toLowerCase().includes('male') ||
          v.name.toLowerCase().includes('prabhat') ||
          v.name.toLowerCase().includes('neerja') ||
          v.name.toLowerCase().includes('rishi'))
    );
    if (indianMale) return indianMale;

    // Fallback to any Indian English
    const anyIndian = voiceList.find((v) => v.lang === 'en-IN');
    if (anyIndian) return anyIndian;

    // Final fallback
    return voiceList[0] || null;
  }

  /**
   * Formats poetic text into dramatic Mushaira recitation phrasing:
   * Inserts signature Jaun Elia pauses (...), breath breaks, and emotional weight.
   */
  public formatMushairaText(linesOrQuote: string[] | string): string {
    if (Array.isArray(linesOrQuote)) {
      // Ghazal couplet: Misra-e-Ula, long dramatic pause, Misra-e-Sani
      const line1 = linesOrQuote[0]?.trim() || '';
      const line2 = linesOrQuote[1]?.trim() || '';
      return `${line1}... ... ${line2}.`;
    }

    // Quote or prose:
    return linesOrQuote
      .replace(/,/g, '... ')
      .replace(/;/g, '... ')
      .replace(/\./g, '... ')
      .trim();
  }

  public speak(
    textOrLines: string[] | string,
    options?: RecitationOptions
  ): void {
    if (!this.synth) {
      options?.onEnd?.();
      return;
    }

    this.stop();

    const formattedText = this.formatMushairaText(textOrLines);
    const utterance = new SpeechSynthesisUtterance(formattedText);

    const voice = this.findBestJaunVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = 'hi-IN';
    }

    // Authentic Jaun Elia cadence:
    // Rate: 0.74 (Deep, deliberate, slow recitation)
    // Pitch: 0.78 (Rich baritone chest resonance)
    // Volume: 1.0 (Crystal clear presence)
    utterance.rate = 0.74;
    utterance.pitch = 0.78;
    utterance.volume = 1.0;

    utterance.onstart = () => {
      this.isSpeaking = true;
      options?.onStart?.();
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      this.currentUtterance = null;
      options?.onEnd?.();
    };

    utterance.onerror = (e) => {
      console.warn('Jaun Voice recitation error:', e);
      this.isSpeaking = false;
      this.currentUtterance = null;
      options?.onError?.();
    };

    this.currentUtterance = utterance;
    this.isSpeaking = true;
    this.synth.speak(utterance);
  }

  public stop(): void {
    if (this.synth) {
      this.synth.cancel();
    }
    this.isSpeaking = false;
    this.currentUtterance = null;
  }

  public getIsSpeaking(): boolean {
    return this.isSpeaking;
  }
}

export const jaunVoiceEngine = new JaunEliaVoiceEngine();
