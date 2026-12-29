import { type SacredFrequency } from '../types/shiva';
import { resonanceControl } from '../three/resonanceState';

export class SacredAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private lfoOsc: OscillatorNode | null = null;
  private damaruInterval: number | null = null;
  private tanpuraInterval: number | null = null;
  private rainSource: AudioBufferSourceNode | null = null;
  private rainGain: GainNode | null = null;
  private windSource: AudioBufferSourceNode | null = null;
  private windGain: GainNode | null = null;
  private windLfo: OscillatorNode | null = null;
  private autoBellTimer: number | null = null;
  private isPlaying = false;
  private currentFreq: SacredFrequency = 136.1;
  private volume = 0.45;
  private tanpuraLevel = 0.6;
  private rainLevel = 0;
  private windLevel = 0;
  private autoBellIntervalSec = 0;
  private damaruEnabled = false;
  private tanpuraEnabled = true;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public isAnySacredAudioActive(): boolean {
    return this.isPlaying || this.rainLevel > 0.01 || this.windLevel > 0.01;
  }

  private syncResonanceAudio(): void {
    resonanceControl.setAudioPlaying(this.isAnySacredAudioActive());
  }

  public setVolume(nextVol: number): void {
    this.volume = Math.max(0, Math.min(1, nextVol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public setFrequency(freq: SacredFrequency): void {
    this.currentFreq = freq;
    if (this.isPlaying && this.ctx && this.droneOscs.length >= 4) {
      const now = this.ctx.currentTime;
      const ratios = [0.5, 1, 1.003, 1.498]; // Sub-octave Om, fundamental, gentle chorus, pure Fifth (Pa)
      this.droneOscs.forEach((osc, i) => {
        if (ratios[i] !== undefined) {
          osc.frequency.setTargetAtTime(freq * ratios[i], now, 0.6);
        }
      });
    }
  }

  public setDamaruEnabled(enabled: boolean): void {
    this.damaruEnabled = enabled;
    if (this.isPlaying) {
      if (enabled) {
        this.startDamaruLoop();
      } else {
        this.stopDamaruLoop();
      }
    }
  }

  public setTanpuraEnabled(enabled: boolean): void {
    this.tanpuraEnabled = enabled;
    if (this.isPlaying) {
      if (enabled) {
        this.startTanpuraLoop();
      } else {
        this.stopTanpuraLoop();
      }
    }
  }

  public setTanpuraLevel(level: number): void {
    this.tanpuraLevel = Math.max(0, Math.min(1, level));
    if (this.droneGain && this.ctx && this.isPlaying) {
      this.droneGain.gain.setTargetAtTime(0.65 * this.tanpuraLevel, this.ctx.currentTime, 0.12);
    }
  }

  public setRainLevel(level: number): void {
    this.rainLevel = Math.max(0, Math.min(1, level));
    if (this.rainLevel > 0.01 && !this.rainSource) {
      this.ensureContext();
      this.startRainLayer();
    }
    if (this.rainGain && this.ctx) {
      this.rainGain.gain.setTargetAtTime(this.rainLevel * 0.28, this.ctx.currentTime, 0.2);
    }
    if (this.rainLevel <= 0.01 && this.rainSource) {
      window.setTimeout(() => {
        if (this.rainLevel <= 0.01) this.stopRainLayer();
      }, 650);
    }
    this.syncResonanceAudio();
  }

  public setWindLevel(level: number): void {
    this.windLevel = Math.max(0, Math.min(1, level));
    if (this.windLevel > 0.01 && !this.windSource) {
      this.ensureContext();
      this.startWindLayer();
    }
    if (this.windGain && this.ctx) {
      this.windGain.gain.setTargetAtTime(this.windLevel * 0.26, this.ctx.currentTime, 0.25);
    }
    if (this.windLevel <= 0.01 && this.windSource) {
      window.setTimeout(() => {
        if (this.windLevel <= 0.01) this.stopWindLayer();
      }, 750);
    }
    this.syncResonanceAudio();
  }

  public setAutoBellInterval(seconds: number): void {
    this.autoBellIntervalSec = Math.max(0, seconds);
    this.stopAutoBellTimer();
    if (this.autoBellIntervalSec > 0) {
      this.autoBellTimer = window.setInterval(() => {
        this.playBell();
      }, this.autoBellIntervalSec * 1000);
    }
  }

  public stopAllAmbient(): void {
    this.stopDrone();
    this.rainLevel = 0;
    this.windLevel = 0;
    this.stopRainLayer();
    this.stopWindLayer();
    this.stopAutoBellTimer();
    this.syncResonanceAudio();
  }

  private createNoiseBuffer(ctx: AudioContext, kind: 'pink' | 'brown'): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * 4;
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    if (kind === 'brown') {
      let lastOut = 0;
      for (let i = 0; i < length; i += 1) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 3.2;
      }
    } else {
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let b3 = 0;
      let b4 = 0;
      let b5 = 0;
      let b6 = 0;
      for (let i = 0; i < length; i += 1) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      }
    }
    return buffer;
  }

  private startRainLayer(): void {
    const ctx = this.ensureContext();
    if (!this.masterGain || this.rainSource) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.createNoiseBuffer(ctx, 'pink');
    src.loop = true;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(380, now);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(2400, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.setTargetAtTime(this.rainLevel * 0.28, now, 0.4);

    src.connect(hp);
    hp.connect(lp);
    lp.connect(g);
    g.connect(this.masterGain);
    src.start(now);

    this.rainSource = src;
    this.rainGain = g;
  }

  private stopRainLayer(): void {
    if (this.rainSource) {
      try {
        this.rainSource.stop();
        this.rainSource.disconnect();
      } catch {
        // ignore
      }
      this.rainSource = null;
    }
    if (this.rainGain) {
      try {
        this.rainGain.disconnect();
      } catch {
        // ignore
      }
      this.rainGain = null;
    }
  }

  private startWindLayer(): void {
    const ctx = this.ensureContext();
    if (!this.masterGain || this.windSource) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.createNoiseBuffer(ctx, 'brown');
    src.loop = true;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(320, now);
    bp.Q.setValueAtTime(1.6, now);

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.07, now);
    lfoGain.gain.setValueAtTime(150, now);
    lfo.connect(lfoGain);
    lfoGain.connect(bp.frequency);
    lfo.start(now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.setTargetAtTime(this.windLevel * 0.26, now, 0.5);

    src.connect(bp);
    bp.connect(g);
    g.connect(this.masterGain);
    src.start(now);

    this.windSource = src;
    this.windGain = g;
    this.windLfo = lfo;
  }

  private stopWindLayer(): void {
    if (this.windSource) {
      try {
        this.windSource.stop();
        this.windSource.disconnect();
      } catch {
        // ignore
      }
      this.windSource = null;
    }
    if (this.windLfo) {
      try {
        this.windLfo.stop();
        this.windLfo.disconnect();
      } catch {
        // ignore
      }
      this.windLfo = null;
    }
    if (this.windGain) {
      try {
        this.windGain.disconnect();
      } catch {
        // ignore
      }
      this.windGain = null;
    }
  }

  private stopAutoBellTimer(): void {
    if (this.autoBellTimer !== null) {
      window.clearInterval(this.autoBellTimer);
      this.autoBellTimer = null;
    }
  }

  public startDrone(): void {
    const ctx = this.ensureContext();
    if (this.isPlaying || !this.masterGain) return;

    const now = ctx.currentTime;
    const droneGain = ctx.createGain();
    droneGain.gain.setValueAtTime(0.0001, now);

    // Warm vocal formant filter sweeping softly across A-U-M harmonics
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, now);
    filter.Q.setValueAtTime(2.4, now);

    // Slow breath-like LFO modulating formant cutoff
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.08, now); // ~12.5s meditative breath cycle
    lfoGain.gain.setValueAtTime(160, now);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start(now);
    this.lfoOsc = lfo;

    const ratios = [
      { ratio: 0.5, type: 'sine' as OscillatorType, gain: 0.34 },
      { ratio: 1, type: 'sawtooth' as OscillatorType, gain: 0.16 },
      { ratio: 1.003, type: 'triangle' as OscillatorType, gain: 0.2 },
      { ratio: 1.498, type: 'sine' as OscillatorType, gain: 0.14 },
    ];

    this.droneOscs = ratios.map(({ ratio, type, gain }) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(this.currentFreq * ratio, now);
      g.gain.setValueAtTime(gain, now);
      osc.connect(g);
      g.connect(filter);
      osc.start(now);
      return osc;
    });

    filter.connect(droneGain);
    droneGain.connect(this.masterGain);
    droneGain.gain.exponentialRampToValueAtTime(Math.max(0.01, 0.65 * this.tanpuraLevel), now + 1.8);

    this.droneGain = droneGain;
    this.isPlaying = true;
    this.syncResonanceAudio();

    if (this.tanpuraEnabled) {
      this.startTanpuraLoop();
    }
    if (this.damaruEnabled) {
      this.startDamaruLoop();
    }
  }

  public stopDrone(): void {
    if (!this.isPlaying || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.stopDamaruLoop();
    this.stopTanpuraLoop();

    if (this.droneGain) {
      this.droneGain.gain.cancelScheduledValues(now);
      this.droneGain.gain.setTargetAtTime(0.0001, now, 0.25);
    }
    const oscsToStop = [...this.droneOscs];
    const lfoToStop = this.lfoOsc;
    this.droneOscs = [];
    this.lfoOsc = null;
    this.isPlaying = false;
    this.syncResonanceAudio();

    window.setTimeout(() => {
      oscsToStop.forEach((o) => {
        try {
          o.stop();
          o.disconnect();
        } catch {
          // ignore already stopped
        }
      });
      if (lfoToStop) {
        try {
          lfoToStop.stop();
          lfoToStop.disconnect();
        } catch {
          // ignore
        }
      }
    }, 900);
  }

  public toggleDrone(): boolean {
    if (this.isPlaying) {
      this.stopDrone();
      return false;
    }
    this.startDrone();
    return true;
  }

  private startTanpuraLoop(): void {
    this.stopTanpuraLoop();
    const pattern = [1.498, 2, 2, 1]; // Pa - Sa' - Sa' - Sa
    let step = 0;
    const pluck = () => {
      if (!this.ctx || !this.masterGain || !this.isPlaying) return;
      const now = this.ctx.currentTime;
      const freq = this.currentFreq * pattern[step % pattern.length];
      step += 1;

      const osc = this.ctx.createOscillator();
      const over = this.ctx.createOscillator();
      const filt = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      over.type = 'triangle';
      over.frequency.setValueAtTime(freq * 2.002, now);

      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(freq * 3.2, now);
      filt.Q.setValueAtTime(1.8, now);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(Math.max(0.002, 0.13 * this.tanpuraLevel), now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);

      osc.connect(filt);
      over.connect(filt);
      filt.connect(g);
      g.connect(this.masterGain);

      osc.start(now);
      over.start(now);
      osc.stop(now + 4.6);
      over.stop(now + 4.6);
    };
    pluck();
    this.tanpuraInterval = window.setInterval(pluck, 2200);
  }

  private stopTanpuraLoop(): void {
    if (this.tanpuraInterval !== null) {
      window.clearInterval(this.tanpuraInterval);
      this.tanpuraInterval = null;
    }
  }

  private startDamaruLoop(): void {
    this.stopDamaruLoop();
    let beat = 0;
    const strike = () => {
      if (!this.ctx || !this.masterGain || !this.isPlaying) return;
      const now = this.ctx.currentTime;
      const accent = beat % 4 === 0 ? 1 : 0.58;
      const baseHz = beat % 2 === 0 ? 112 : 146;
      beat += 1;

      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseHz * 1.45, now);
      osc.frequency.exponentialRampToValueAtTime(baseHz * 0.65, now + 0.14);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.16 * accent, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.26);
    };
    strike();
    this.damaruInterval = window.setInterval(strike, 620);
  }

  private stopDamaruLoop(): void {
    if (this.damaruInterval !== null) {
      window.clearInterval(this.damaruInterval);
      this.damaruInterval = null;
    }
  }

  /** Sacred bronze temple Ghanta bell strike */
  public playBell(): void {
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    const now = ctx.currentTime;
    const base = 264;
    const partials = [
      { mult: 1.0, amp: 0.26, decay: 5.5 },
      { mult: 2.0, amp: 0.15, decay: 4.2 },
      { mult: 2.756, amp: 0.11, decay: 3.1 },
      { mult: 4.07, amp: 0.08, decay: 2.2 },
      { mult: 5.4, amp: 0.05, decay: 1.5 },
    ];

    partials.forEach(({ mult, amp, decay }) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base * mult, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(amp, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now);
      osc.stop(now + decay + 0.1);
    });
    resonanceControl.triggerChantPulse(4.8, 0.9);
  }

  /** Organic wooden click when counting a Rudraksha Japa Mala bead */
  public playBeadClick(isGuruBead = false): void {
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(isGuruBead ? 520 : 340, now);
    osc.frequency.exponentialRampToValueAtTime(isGuruBead ? 180 : 120, now + 0.06);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(isGuruBead ? 0.22 : 0.14, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.09);

    if (isGuruBead) {
      this.playBell();
    }
  }

  public dispose(): void {
    this.stopAllAmbient();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const sharedAudio = new SacredAudioEngine();
