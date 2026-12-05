import { Component, ElementRef, EventEmitter, HostListener, OnDestroy, Output, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WEDDING_CONFIG } from '../../core/wedding-data';
import { AudioService } from '../../core/audio.service';

interface FirecrackerParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
  drag: number;
  size: number;
  sparkle: boolean;
  history: { x: number; y: number }[];
}

@Component({
  selector: 'app-royal-envelope',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './royal-envelope.component.html',
  styleUrls: ['./royal-envelope.component.scss']
})
export class RoyalEnvelopeComponent implements OnDestroy {
  @Output() envelopeOpened = new EventEmitter<void>();
  @ViewChild('fireworksCanvas') fireworksCanvas?: ElementRef<HTMLCanvasElement>;

  readonly config = WEDDING_CONFIG;
  readonly isOpened = signal<boolean>(false);
  readonly isDismissed = signal<boolean>(false);
  readonly isBurstActive = signal<boolean>(false);

  tiltTransform = 'rotateX(0deg) rotateY(0deg)';

  private animFrameId: number | null = null;
  private particles: FirecrackerParticle[] = [];
  private burstTimers: any[] = [];

  constructor(private audioService: AudioService) {}

  ngOnDestroy(): void {
    this.stopFirecrackers();
  }

  onMouseMove(event: MouseEvent): void {
    if (this.isOpened()) return; // Keep stable once opened

    const target = event.currentTarget as HTMLElement;
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Subtle 3D tilt angle (max +- 7 deg)
    const rotateY = ((x - centerX) / centerX) * 7;
    const rotateX = -((y - centerY) / centerY) * 7;

    this.tiltTransform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  }

  onMouseLeave(): void {
    this.tiltTransform = 'rotateX(0deg) rotateY(0deg)';
  }

  openEnvelope(): void {
    if (this.isOpened()) return;

    // Trigger golden stardust burst animation
    this.isBurstActive.set(true);

    // Play subtle royal chime haptic feedback
    this.playSealBreakChime();

    // Set opened state
    this.isOpened.set(true);
    this.tiltTransform = 'rotateX(0deg) rotateY(0deg)';

    // Play wedding nasheed audio
    this.audioService.play();

    // Launch natural celebratory firecrackers explosion display
    this.launchFirecrackers();

    // Reset burst particles after animation
    setTimeout(() => {
      this.isBurstActive.set(false);
    }, 1200);

    // Notify parent component
    setTimeout(() => {
      this.envelopeOpened.emit();
    }, 1400);
  }

  closeEnvelope(): void {
    if (!this.isOpened()) return;
    this.isOpened.set(false);
    this.tiltTransform = 'rotateX(0deg) rotateY(0deg)';

    // Stop playing the wedding nasheed when the envelope is closed
    this.audioService.pause();

    // Clean up firecrackers
    this.stopFirecrackers();
  }

  onOverlayClick(event: MouseEvent): void {
    // If envelope is open, clicking outside closes the envelope
    if (this.isOpened()) {
      this.closeEnvelope();
    }
  }

  enterCelebration(): void {
    this.isDismissed.set(true);
    this.stopFirecrackers();

    // Smooth scroll down to hero
    const heroEl = document.getElementById('hero');
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  reopen(): void {
    this.isDismissed.set(false);
    this.isOpened.set(true);
    setTimeout(() => {
      this.launchFirecrackers();
    }, 200);
  }

  @HostListener('window:resize')
  onResize(): void {
    const canvas = this.fireworksCanvas?.nativeElement;
    if (canvas && this.isOpened()) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
  }

  /**
   * Natural Celebratory Firecrackers Display:
   * Multi-stage cascading golden willow & champagne embers explosion.
   */
  private launchFirecrackers(): void {
    this.stopFirecrackers();

    const canvas = this.fireworksCanvas?.nativeElement;
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Burst 0 (Immediate 80ms): Wax seal pop & crackle right at center
    this.burstTimers.push(setTimeout(() => {
      this.createNaturalBurst(centerX, centerY, 'gold', 45);
      this.playFirecrackerCrackle();
    }, 80));

    // Burst 1 (450ms): High Golden Willow burst above rising letter
    this.burstTimers.push(setTimeout(() => {
      const topY = Math.max(80, centerY - (canvas.height * 0.24));
      this.createNaturalBurst(centerX, topY, 'gold', 85);
    }, 450));

    // Burst 2 (800ms): Left Champagne Sparkling Burst
    this.burstTimers.push(setTimeout(() => {
      const offsetX = Math.max(70, centerX - (canvas.width > 600 ? 230 : 120));
      const offsetY = Math.max(90, centerY - (canvas.height * 0.16));
      this.createNaturalBurst(offsetX, offsetY, 'champagne', 70);
      this.playFirecrackerCrackle();
    }, 800));

    // Burst 3 (1150ms): Right Rose Gold & Radiant Diamond Embers Burst
    this.burstTimers.push(setTimeout(() => {
      const offsetX = Math.min(canvas.width - 70, centerX + (canvas.width > 600 ? 230 : 120));
      const offsetY = Math.max(90, centerY - (canvas.height * 0.16));
      this.createNaturalBurst(offsetX, offsetY, 'rosegold', 75);
    }, 1150));

    // Burst 4 (1500ms): Grand Imperial Gold Finale Crown
    this.burstTimers.push(setTimeout(() => {
      const topY = Math.max(70, centerY - (canvas.height * 0.28));
      this.createNaturalBurst(centerX, topY, 'gold', 105);
      this.playFirecrackerCrackle();
    }, 1500));
  }

  private createNaturalBurst(x: number, y: number, paletteType: 'gold' | 'champagne' | 'rosegold', count: number): void {
    const palettes = {
      gold: ['#FFF0BE', '#F5D77F', '#D4AF37', '#FFCC00', '#FFE680', '#FFFFFF', '#FFB703', '#FFA500'],
      champagne: ['#FFFFFF', '#FDFBF7', '#F7EDB8', '#E6C687', '#FFF4D0', '#F5D77F'],
      rosegold: ['#FFD1DC', '#FFAAA6', '#F5D77F', '#FF8DA1', '#FFF0BE', '#FFFFFF', '#E0A96D']
    };
    const colors = palettes[paletteType];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      // Realistic speed variation for natural willow bloom
      const speed = Math.pow(Math.random(), 0.72) * 6.5 + 1.6;
      const color = colors[Math.floor(Math.random() * colors.length)];

      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (Math.random() * 1.4), // upward lift
        color,
        alpha: 1,
        decay: Math.random() * 0.012 + 0.007, // lifespan ~1.8 - 2.5s for long elegant trails
        gravity: Math.random() * 0.04 + 0.07,  // natural downward arc
        drag: Math.random() * 0.015 + 0.962,    // air drag
        size: Math.random() * 2.5 + 1.8,       // 1.8px - 4.3px radius
        sparkle: Math.random() > 0.2,
        history: []
      });
    }

    // Always ensure animation loop is actively running
    this.startAnimationLoop();
  }

  private startAnimationLoop(): void {
    if (this.animFrameId !== null) return;

    const canvas = this.fireworksCanvas?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];

        // Store past positions for curved golden ember trails
        p.history.push({ x: p.x, y: p.y });
        if (p.history.length > 5) {
          p.history.shift();
        }

        // Physics updates
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          this.particles.splice(i, 1);
          continue;
        }

        // Draw glowing ember comet trail
        if (p.history.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.history[0].x, p.history[0].y);
          for (let h = 1; h < p.history.length; h++) {
            ctx.lineTo(p.history[h].x, p.history[h].y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = p.alpha * 0.65;
          ctx.lineWidth = p.size * 0.8;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Draw particle spark head with natural twinkling and glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = (p.sparkle && Math.random() > 0.3) ? '#FFFFFF' : p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }

      ctx.globalAlpha = 1;

      if (this.particles.length > 0) {
        this.animFrameId = requestAnimationFrame(render);
      } else {
        this.animFrameId = null;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    this.animFrameId = requestAnimationFrame(render);
  }

  private stopFirecrackers(): void {
    this.burstTimers.forEach(t => clearTimeout(t));
    this.burstTimers = [];

    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    this.particles = [];

    const canvas = this.fireworksCanvas?.nativeElement;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  }

  private playFirecrackerCrackle(): void {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // Synthesize realistic festive sparkler crackling pops
      for (let i = 0; i < 4; i++) {
        const delay = Math.random() * 0.35;
        const bufferSize = Math.floor(ctx.sampleRate * 0.04);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let j = 0; j < bufferSize; j++) {
          data[j] = (Math.random() * 2 - 1) * Math.exp(-j / (bufferSize * 0.2));
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 900 + Math.random() * 1400;
        filter.Q.value = 2.5;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.06, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.05);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        noise.start(ctx.currentTime + delay);
      }
    } catch {
      // AudioContext unavailable or restricted, safely ignore
    }
  }

  private playSealBreakChime(): void {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // Royal sparkling chime chord (Harmonics: D5, A5, F#6)
      const notes = [587.33, 880, 1479.98];
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.18, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
      masterGain.connect(ctx.destination);

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.04);
        osc.connect(masterGain);
        osc.start(ctx.currentTime + idx * 0.04);
        osc.stop(ctx.currentTime + 0.8);
      });
    } catch {
      // AudioContext might be unavailable or restricted, safely ignore
    }
  }
}
