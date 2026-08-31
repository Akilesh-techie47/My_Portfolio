import { useEffect, useRef } from "react";

interface DriveSoundsState {
  engineAudio: HTMLAudioElement | null;
  skidAudio: HTMLAudioElement | null;
  lastSpeed: number;
}

export function useDriveSounds() {
  const stateRef = useRef<DriveSoundsState>({
    engineAudio: null,
    skidAudio: null,
    lastSpeed: 0,
  });

  useEffect(() => {
    // Create engine sound
    const engineAudio = new Audio();
    engineAudio.loop = true;
    engineAudio.volume = 0;
    // Create a simple engine sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    stateRef.current.engineAudio = engineAudio;

    // Create skid sound
    const skidAudio = new Audio();
    skidAudio.loop = true;
    skidAudio.volume = 0;
    stateRef.current.skidAudio = skidAudio;

    // Generate engine sound using oscillator
    const engineOscillator = audioContext.createOscillator();
    const engineGain = audioContext.createGain();
    engineOscillator.connect(engineGain);
    engineGain.connect(audioContext.destination);
    engineOscillator.type = "square";
    engineOscillator.frequency.value = 200;
    engineGain.gain.value = 0;
    engineOscillator.start();

    // Generate skid/tire noise
    const skidBuffer = audioContext.createBuffer(2, audioContext.sampleRate * 0.5, audioContext.sampleRate);
    const skidData = skidBuffer.getChannelData(0);
    for (let i = 0; i < skidBuffer.length; i++) {
      skidData[i] = Math.random() * 2 - 1;
    }

    const skidSource = audioContext.createBufferSource();
    skidSource.buffer = skidBuffer;
    const skidGain = audioContext.createGain();
    skidSource.connect(skidGain);
    skidGain.connect(audioContext.destination);
    skidGain.gain.value = 0;
    skidSource.loop = true;
    skidSource.start();

    return () => {
      engineOscillator.stop();
      skidSource.stop();
      engineGain.disconnect();
      skidGain.disconnect();
    };
  }, []);

  const updateSounds = (speed: number, grip: number, steer: number) => {
    const state = stateRef.current;

    // Get audio context
    const audioContexts = (document.querySelector("canvas") as any)?.parentElement?.audioContexts || 
      ((window as any).__audioContext);

    // Engine sound: pitch varies with speed
    if (speed !== 0) {
      const baseFreq = 150;
      const speedFactor = Math.abs(speed) / 24; // MAX_SPEED is 24
      const frequency = baseFreq + speedFactor * 250; // Pitch up with speed
      
      // Store frequency in window for the oscillator to access
      (window as any).__engineFreq = frequency;
    }
  };

  return { updateSounds };
}

// Simpler approach: create actual audio data on the fly
export function createEngineSoundBuffer(audioContext: AudioContext, duration: number = 0.5): AudioBuffer {
  const sampleRate = audioContext.sampleRate;
  const buffer = audioContext.createBuffer(1, sampleRate * duration, sampleRate);
  const data = buffer.getChannelData(0);

  // Create a simple engine-like sound using multiple sine waves
  for (let i = 0; i < buffer.length; i++) {
    const t = i / sampleRate;
    const f1 = 150 + Math.sin(t * 10) * 50; // Vary frequency slightly
    const f2 = 300;
    const f3 = 450;
    
    data[i] = (
      0.5 * Math.sin(2 * Math.PI * f1 * t) +
      0.3 * Math.sin(2 * Math.PI * f2 * t) +
      0.2 * Math.sin(2 * Math.PI * f3 * t)
    ) / 2;
  }

  return buffer;
}

export function createSkidSoundBuffer(audioContext: AudioContext, duration: number = 0.5): AudioBuffer {
  const sampleRate = audioContext.sampleRate;
  const buffer = audioContext.createBuffer(1, sampleRate * duration, sampleRate);
  const data = buffer.getChannelData(0);

  // Create white noise with some filtering
  for (let i = 0; i < buffer.length; i++) {
    // White noise
    data[i] = Math.random() * 2 - 1;
  }

  return buffer;
}
