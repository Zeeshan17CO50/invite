import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AudioService {
  readonly isPlaying = signal<boolean>(false);
  readonly isMuted = signal<boolean>(false);
  readonly volume = signal<number>(0.75);

  private audioCtx: AudioContext | null = null;
  private isSynthesizing = false;
  private intervalId: any = null;
  private duffIntervalId: any = null;
  private audioTag: HTMLAudioElement | null = null;
  
  // Primary Islamic wedding nasheed audio track
  private audioSrc: string = 'assets/audio/wedding-nasheed.mp3';

  constructor() {
    this.setupAudioElement();
  }

  private setupAudioElement(): void {
    if (typeof window !== 'undefined') {
      this.audioTag = new Audio();
      this.audioTag.src = this.audioSrc;
      this.audioTag.loop = true;
      this.audioTag.volume = this.volume();

      this.audioTag.addEventListener('play', () => {
        this.isPlaying.set(true);
      });
      this.audioTag.addEventListener('pause', () => {
        if (!this.isSynthesizing) {
          this.isPlaying.set(false);
        }
      });
      this.audioTag.addEventListener('error', () => {
        // Fallback to soothing Islamic wedding nasheed synth if MP3 file fails to load
        if (this.isPlaying()) {
          this.startSynthesizedNasheed();
        }
      });
    }
  }

  setCustomAudioUrl(url: string): void {
    this.audioSrc = url;
    if (this.audioTag) {
      this.audioTag.src = url;
      if (this.isPlaying()) {
        this.audioTag.play().catch(() => this.startSynthesizedNasheed());
      }
    }
  }

  play(): void {
    if (this.isPlaying()) return;

    if (this.audioTag && this.audioSrc) {
      this.audioTag.play().then(() => {
        this.isPlaying.set(true);
      }).catch(() => {
        // Browser gesture policy or network constraint: fallback to Web Audio wedding nasheed
        this.startSynthesizedNasheed();
      });
    } else {
      this.startSynthesizedNasheed();
    }
  }

  pause(): void {
    if (this.audioTag) {
      this.audioTag.pause();
    }
    this.stopSynthesizedNasheed();
    this.isPlaying.set(false);
  }

  togglePlay(): void {
    if (this.isPlaying()) {
      this.pause();
    } else {
      this.play();
    }
  }

  toggleMute(): void {
    const newMuted = !this.isMuted();
    this.isMuted.set(newMuted);
    if (this.audioTag) {
      this.audioTag.muted = newMuted;
    }
  }

  /**
   * Realtime Web Audio Islamic Wedding Nasheed Synthesizer:
   * Authentic acoustic Duff (frame drum) rhythm with spiritual Maqam Hijaz/Bayati melody
   * evoking "Baraka Allahu Lakuma" (May Allah Bless You Both).
   */
  private startSynthesizedNasheed(): void {
    if (typeof window === 'undefined') return;
    this.stopSynthesizedNasheed();

    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.audioCtx = new AudioContextClass();
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }

      this.isSynthesizing = true;
      this.isPlaying.set(true);

      // 1. Acoustic Duff Frame Drum (Soft Dum & Tak rhythm)
      const playDuffBeat = (isDum: boolean) => {
        if (!this.isSynthesizing || !this.audioCtx || this.isMuted()) return;
        const now = this.audioCtx.currentTime;

        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        if (isDum) {
          // Warm resonant Dum (base thump)
          osc.type = 'sine';
          osc.frequency.setValueAtTime(85, now);
          osc.frequency.exponentialRampToValueAtTime(45, now + 0.18);

          gain.gain.setValueAtTime(0.08 * this.volume(), now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        } else {
          // Crisp acoustic Tak (rim strike)
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.exponentialRampToValueAtTime(120, now + 0.08);

          gain.gain.setValueAtTime(0.04 * this.volume(), now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        }

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.4);
      };

      // Traditional Duff 4/4 Wedding rhythm: Dum - Tak - Tak - Dum
      let duffStep = 0;
      this.duffIntervalId = setInterval(() => {
        if (duffStep % 4 === 0) playDuffBeat(true);       // Dum
        else if (duffStep % 4 === 1) playDuffBeat(false);  // Tak
        else if (duffStep % 4 === 2) playDuffBeat(false);  // Tak
        else playDuffBeat(true);                           // Dum
        duffStep++;
      }, 700);

      // 2. Spiritual Maqam Hijaz / Nasheed melody notes (in D: D4, Eb4, F#4, G4, A4, Bb4, C5, D5)
      const nasheedScale = [
        293.66, // D4
        311.13, // Eb4
        369.99, // F#4
        392.00, // G4
        440.00, // A4
        466.16, // Bb4
        523.25, // C5
        587.33  // D5
      ];

      // Melodic phrase motifs inspired by Baraka Allahu Lakuma
      const playNasheedMelodyNote = () => {
        if (!this.isSynthesizing || !this.audioCtx || this.isMuted()) return;
        const note = nasheedScale[Math.floor(Math.random() * nasheedScale.length)];
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        const now = this.audioCtx.currentTime;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(note, now);

        // Warm acoustic spiritual vocal/reed envelope
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.06 * this.volume(), now + 0.35);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start(now);
        osc.stop(now + 2.6);
      };

      // Initial melody note & loop
      playNasheedMelodyNote();
      this.intervalId = setInterval(() => {
        playNasheedMelodyNote();
      }, 1400);

    } catch (err) {
      console.warn('Web Audio nasheed error:', err);
    }
  }

  private stopSynthesizedNasheed(): void {
    this.isSynthesizing = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.duffIntervalId) {
      clearInterval(this.duffIntervalId);
      this.duffIntervalId = null;
    }
    if (this.audioCtx) {
      try {
        this.audioCtx.close();
      } catch (e) {}
      this.audioCtx = null;
    }
  }
}
