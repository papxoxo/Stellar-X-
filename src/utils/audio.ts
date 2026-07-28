// Stellar-X Web Audio System
// All sounds synthesized via Web Audio API — no external files needed

class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private muted = false;

  private getCtx(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.35;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  private getMaster(): GainNode {
    this.getCtx();
    return this.masterGain!;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.masterGain) {
      this.masterGain.gain.value = muted ? 0 : 0.35;
    }
  }

  isMuted() { return this.muted; }

  private playTone(
    freq: number, duration: number, type: OscillatorType = 'sine',
    gain = 0.5, delay = 0, fadeOut = true
  ) {
    if (this.muted) return;
    const ctx = this.getCtx();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    gainNode.gain.setValueAtTime(0, ctx.currentTime + delay);
    gainNode.gain.linearRampToValueAtTime(gain, ctx.currentTime + delay + 0.01);
    if (fadeOut) {
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
    }

    osc.connect(gainNode);
    gainNode.connect(this.getMaster());
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.05);
  }

  hover() {
    this.playTone(880, 0.08, 'sine', 0.15);
  }

  click() {
    this.playTone(440, 0.1, 'square', 0.2);
    this.playTone(660, 0.08, 'sine', 0.15, 0.05);
  }

  correct() {
    // Instant bright major chord chime
    [523, 659, 784, 1047].forEach((freq, i) => {
      this.playTone(freq, 0.25, 'sine', 0.45, i * 0.04);
    });
  }

  incorrect() {
    // Instant low double thud
    [330, 247].forEach((freq, i) => {
      this.playTone(freq, 0.2, 'triangle', 0.35, i * 0.05);
    });
  }

  xpReward() {
    [880, 1047, 1318].forEach((freq, i) => {
      this.playTone(freq, 0.2, 'sine', 0.3, i * 0.06);
    });
  }

  milestone() {
    // Level up fanfare
    [523, 659, 784, 1047, 1319].forEach((freq, i) => {
      this.playTone(freq, 0.35, 'triangle', 0.4, i * 0.07);
    });
  }

  badgeUnlock() {
    [784, 988, 1175, 1568].forEach((freq, i) => {
      this.playTone(freq, 0.4, 'sine', 0.45, i * 0.09);
    });
    this.playTone(2093, 0.6, 'sine', 0.35, 0.36);
  }

  missionComplete() {
    const melody = [523, 659, 784, 880, 1047, 880, 1047, 1319];
    melody.forEach((freq, i) => {
      this.playTone(freq, 0.5, 'sine', 0.4, i * 0.12);
    });
    this.noise(0.1, 1.2, 0.2); // fanfare tail
  }

  navigation() {
    this.playTone(660, 0.1, 'sine', 0.2);
    this.playTone(880, 0.1, 'sine', 0.15, 0.07);
  }

  celebrate() {
    // Chord burst
    [523, 659, 784, 1047].forEach((freq) => {
      this.playTone(freq, 0.8, 'sine', 0.3);
    });
    // Short fanfare
    [1047, 1319, 1568].forEach((freq, i) => {
      this.playTone(freq, 0.4, 'sine', 0.35, 0.3 + i * 0.1);
    });
  }

  hint() {
    [440, 554, 659].forEach((freq, i) => {
      this.playTone(freq, 0.2, 'sine', 0.2, i * 0.09);
    });
  }

  private noise(gain: number, duration: number, delay = 0) {
    if (this.muted) return;
    const ctx = this.getCtx();
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(gain, ctx.currentTime + delay);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 800;

    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.getMaster());
    source.start(ctx.currentTime + delay);
    source.stop(ctx.currentTime + delay + duration);
  }
}

export const audio = new AudioEngine();
