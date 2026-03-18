'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const REGION_PROFILES: Record<
  string,
  {
    master: number;
    filter: number;
    noise: number;
    detune: [number, number, number];
  }
> = {
  default: { master: 0.12, filter: 900, noise: 0.012, detune: [0, 2, -4] },
  'cosmic-ocean': { master: 0.13, filter: 1100, noise: 0.018, detune: [0, 4, -2] },
  'creation-lotus': { master: 0.12, filter: 1300, noise: 0.008, detune: [5, 9, 0] },
  'shiva-meditation': { master: 0.11, filter: 650, noise: 0.01, detune: [-2, 0, -5] },
  'lakshmi-lotus': { master: 0.13, filter: 1500, noise: 0.009, detune: [4, 7, 0] },
  'saraswati-aether': { master: 0.11, filter: 1700, noise: 0.006, detune: [9, 12, 4] },
  'ganesha-gateway': { master: 0.12, filter: 1200, noise: 0.01, detune: [3, 5, 0] },
  'hanuman-wind': { master: 0.13, filter: 1000, noise: 0.015, detune: [0, 7, -7] },
  'durga-protection': { master: 0.12, filter: 950, noise: 0.014, detune: [2, 10, -4] },
  'krishna-vrindavana': { master: 0.13, filter: 1450, noise: 0.008, detune: [5, 12, 2] },
  'rama-dharma': { master: 0.12, filter: 1150, noise: 0.009, detune: [0, 6, -2] },
};

function createNoiseBuffer(context: AudioContext) {
  const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
  const output = buffer.getChannelData(0);

  for (let index = 0; index < output.length; index += 1) {
    output[index] = (Math.random() * 2 - 1) * 0.24;
  }

  return buffer;
}

export function useAmbientAudio() {
  const contextRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const droneGainRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const noiseGainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const noiseRef = useRef<AudioBufferSourceNode | null>(null);
  const enabledRef = useRef(false);
  const [enabled, setEnabled] = useState(false);
  const [supported, setSupported] = useState(true);

  const ensureGraph = useCallback(async () => {
    if (typeof window === 'undefined') {
      return false;
    }

    const AudioContextCtor =
      window.AudioContext ||
      (window as Window & {
        webkitAudioContext?: typeof AudioContext;
      }).webkitAudioContext;

    if (!AudioContextCtor) {
      setSupported(false);
      return false;
    }

    if (!contextRef.current) {
      const context = new AudioContextCtor();
      const masterGain = context.createGain();
      const droneGain = context.createGain();
      const filter = context.createBiquadFilter();
      const noiseGain = context.createGain();
      const lfo = context.createOscillator();
      const lfoGain = context.createGain();

      masterGain.gain.value = 0;
      droneGain.gain.value = 0.08;
      filter.type = 'lowpass';
      filter.frequency.value = 900;
      filter.Q.value = 0.7;
      noiseGain.gain.value = 0.012;
      lfo.type = 'sine';
      lfo.frequency.value = 0.14;
      lfoGain.gain.value = 0.015;

      lfo.connect(lfoGain);
      lfoGain.connect(droneGain.gain);

      const oscillatorFrequencies = [55, 82.41, 123.47];
      oscillatorsRef.current = oscillatorFrequencies.map((frequency, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();

        oscillator.type = index === 0 ? 'sine' : 'triangle';
        oscillator.frequency.value = frequency;
        gain.gain.value = index === 0 ? 0.42 : 0.18;

        oscillator.connect(gain);
        gain.connect(droneGain);
        oscillator.start();

        return oscillator;
      });

      const noiseFilter = context.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.value = 480;
      noiseFilter.Q.value = 0.4;

      const noise = context.createBufferSource();
      noise.buffer = createNoiseBuffer(context);
      noise.loop = true;
      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);

      droneGain.connect(filter);
      noiseGain.connect(filter);
      filter.connect(masterGain);
      masterGain.connect(context.destination);

      noise.start();
      lfo.start();

      contextRef.current = context;
      masterGainRef.current = masterGain;
      droneGainRef.current = droneGain;
      filterRef.current = filter;
      noiseGainRef.current = noiseGain;
      noiseRef.current = noise;
      lfoRef.current = lfo;
    }

    if (contextRef.current.state === 'suspended') {
      await contextRef.current.resume();
    }

    return true;
  }, []);

  const applyRegionProfile = useCallback((realmId: string) => {
    const context = contextRef.current;
    const filter = filterRef.current;
    const masterGain = masterGainRef.current;
    const noiseGain = noiseGainRef.current;
    const oscillators = oscillatorsRef.current;

    if (!context || !filter || !masterGain || !noiseGain || oscillators.length === 0) {
      return;
    }

    const profile = REGION_PROFILES[realmId] ?? REGION_PROFILES.default;
    const now = context.currentTime;

    filter.frequency.cancelScheduledValues(now);
    filter.frequency.setTargetAtTime(profile.filter, now, 0.7);

    noiseGain.gain.cancelScheduledValues(now);
    noiseGain.gain.setTargetAtTime(profile.noise, now, 0.8);

    masterGain.gain.cancelScheduledValues(now);
    if (enabledRef.current) {
      masterGain.gain.setTargetAtTime(profile.master, now, 0.8);
    }

    profile.detune.forEach((value, index) => {
      oscillators[index]?.detune.setTargetAtTime(value, now, 0.8);
    });
  }, []);

  const start = useCallback(async () => {
    const ok = await ensureGraph();
    const context = contextRef.current;
    const masterGain = masterGainRef.current;

    if (!ok || !context || !masterGain) {
      return;
    }

    const profile = REGION_PROFILES.default;
    masterGain.gain.cancelScheduledValues(context.currentTime);
    masterGain.gain.setTargetAtTime(profile.master, context.currentTime, 0.8);
    enabledRef.current = true;
    setEnabled(true);
  }, [ensureGraph]);

  const stop = useCallback(() => {
    const context = contextRef.current;
    const masterGain = masterGainRef.current;

    if (!context || !masterGain) {
      enabledRef.current = false;
      setEnabled(false);
      return;
    }

    masterGain.gain.cancelScheduledValues(context.currentTime);
    masterGain.gain.setTargetAtTime(0.0001, context.currentTime, 0.3);
    enabledRef.current = false;
    setEnabled(false);
  }, []);

  const toggle = useCallback(async () => {
    if (enabled) {
      stop();
      return;
    }

    await start();
  }, [enabled, start, stop]);

  const ping = useCallback(() => {
    const context = contextRef.current;

    if (!context || !enabledRef.current) {
      return;
    }

    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = 740;
    gain.gain.value = 0;

    oscillator.connect(gain);
    gain.connect(context.destination);

    const now = context.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.025, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
    oscillator.start(now);
    oscillator.stop(now + 0.9);
  }, []);

  useEffect(() => {
    return () => {
      const context = contextRef.current;
      if (context) {
        void context.close();
      }
    };
  }, []);

  return {
    enabled,
    supported,
    start,
    stop,
    toggle,
    ping,
    applyRegionProfile,
  };
}
