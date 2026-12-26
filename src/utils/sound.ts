import { TierId } from '../types/game';

class RetroSoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(freq: number, duration: number, type: OscillatorType = 'square', gainVal = 0.06, delay = 0) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  tick(urgent = false) {
    this.playTone(urgent ? 880 : 520, 0.045, 'square', urgent ? 0.05 : 0.025);
  }

  countdown(num: number) {
    this.playTone(num === 0 ? 784 : 440, num === 0 ? 0.14 : 0.08, 'triangle', 0.06);
  }

  tierPass(stepIndex: number) {
    const freqs = [330, 392, 494, 587, 740, 880];
    this.playTone(freqs[Math.min(stepIndex, freqs.length - 1)], 0.09, 'sine', 0.045);
  }

  submit() {
    this.playTone(392, 0.06, 'square', 0.05, 0);
    this.playTone(587, 0.08, 'square', 0.05, 0.05);
  }

  invalid() {
    this.playTone(180, 0.12, 'sawtooth', 0.06, 0);
    this.playTone(140, 0.16, 'sawtooth', 0.06, 0.1);
  }

  tierReveal(tier: TierId) {
    switch (tier) {
      case 'krillion':
        [523, 659, 784, 1046, 1318].forEach((f, i) => this.playTone(f, 0.16, 'triangle', 0.08, i * 0.07));
        break;
      case 'deepcut':
        [440, 554, 659, 880].forEach((f, i) => this.playTone(f, 0.14, 'triangle', 0.07, i * 0.07));
        break;
      case 'rare':
        [392, 493, 587, 784].forEach((f, i) => this.playTone(f, 0.12, 'triangle', 0.06, i * 0.07));
        break;
      case 'schooler':
        this.playTone(392, 0.1, 'sine', 0.06, 0);
        this.playTone(493, 0.12, 'sine', 0.06, 0.08);
        break;
      case 'tooclever':
      case 'plankton':
        this.playTone(330, 0.1, 'sine', 0.05, 0);
        this.playTone(293, 0.12, 'sine', 0.04, 0.08);
        break;
      case 'miss':
        this.playTone(196, 0.2, 'sawtooth', 0.05, 0);
        break;
    }
  }

  surface() {
    [392, 493, 587, 784, 987].forEach((f, i) => this.playTone(f, 0.18, 'sine', 0.06, i * 0.08));
  }
}

export const soundEngine = new RetroSoundEngine();
