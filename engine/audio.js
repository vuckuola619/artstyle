/**
 * ArtStyle Studio — Procedural Web Audio Synthesizer
 * Zero external audio files: synthesizes real-time Gamelan,
 * ambient meditative drones, and rhythmic pulses via Web Audio API.
 */

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.masterGain = null;
    this.intervalId = null;
    this.step = 0;
  }

  init() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioContext();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
  }

  start(tempoBpm = 76) {
    this.init();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.isPlaying = true;
    const intervalMs = (60 / tempoBpm / 2) * 1000; // Eighth notes
    this.step = 0;

    if (this.intervalId) clearInterval(this.intervalId);
    this.intervalId = setInterval(() => {
      if (!this.isPlaying || this.isMuted) return;
      this.tick();
    }, intervalMs);
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.35, this.ctx.currentTime);
    }
    return this.isMuted;
  }

  tick() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const s = this.step % 16;

    // Gong Ageng on beat 0 (every 16 steps)
    if (s === 0) {
      this.playGong(55, 3.8);
    }

    // Kempul / Kenong on beat 8
    if (s === 8) {
      this.playBronze(165, 1.8);
    }

    // Bonang Ostinato (Slendro Pentatonic: 261.6, 293.7, 329.6, 392.0, 440.0)
    const slendro = [261.6, 293.7, 329.6, 392.0, 440.0, 523.2];
    if (s % 2 === 0) {
      const noteIdx = [0, 2, 4, 3, 1, 4, 2, 5][(s / 2) % 8];
      this.playBronze(slendro[noteIdx], 0.85, 0.15);
    }

    // Kendang pulse (Subtle low tap)
    if (s % 4 === 2) {
      this.playMembrane(110, 0.2);
    }

    this.step++;
  }

  playGong(freq = 55, decay = 3.5) {
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    // Non-harmonic overtones characteristic of Javanese bronze
    osc.frequency.exponentialRampToValueAtTime(freq * 0.98, t + decay);

    gain.gain.setValueAtTime(0.7, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + decay);
  }

  playBronze(freq, decay = 1.0, vol = 0.25) {
    const t = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, t);

    // Detuned metallic shimmer
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2.76, t);

    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + decay);
    osc2.stop(t + decay);
  }

  playMembrane(freq, decay = 0.25) {
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(40, t + decay);

    gain.gain.setValueAtTime(0.4, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + decay);
  }
}

export const sound = new AudioEngine();
