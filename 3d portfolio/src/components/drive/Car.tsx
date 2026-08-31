import { useFrame } from "@react-three/fiber";
import { useRef, useEffect } from "react";
import * as THREE from "three";
import { input } from "./input";
import { C } from "./palette";
import { ZONES, WORLD_HALF, type ZoneId } from "@/data/portfolio";
import { useDrive } from "@/store/drive";

const ACCEL = 26;
const REVERSE = 14;
const MAX_SPEED = 24;
const DRAG = 1.1;
const BRAKE = 3.2;
const TURN = 2.1;

export function Car() {
  const body = useRef<THREE.Group>(null);
  const wheels = useRef<THREE.Group>(null);
  const speed = useRef(0);
  const heading = useRef(Math.PI);
  const pos = useRef(new THREE.Vector3(0, 0, 12));
  const camTarget = useRef(new THREE.Vector3());
  const lastSync = useRef(0);

  // Sound system
  const audioContextRef = useRef<AudioContext | null>(null);
  const engineOscRef = useRef<OscillatorNode | null>(null);
  const engineGainRef = useRef<GainNode | null>(null);
  const skidOscRef = useRef<OscillatorNode | null>(null);
  const skidGainRef = useRef<GainNode | null>(null);
  const engineFilterRef = useRef<BiquadFilterNode | null>(null);

  // Chanting music system
  const chantGainRef = useRef<GainNode | null>(null);
  const chantOscRef = useRef<OscillatorNode[]>([]);

  // Initialize audio
  useEffect(() => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    audioContextRef.current = audioContext;

    // Engine sound
    const engineOsc = audioContext.createOscillator();
    const engineGain = audioContext.createGain();
    const engineFilter = audioContext.createBiquadFilter();

    engineOsc.type = "triangle";
    engineOsc.frequency.value = 100;
    engineFilter.type = "lowpass";
    engineFilter.frequency.value = 1200;

    engineOsc.connect(engineFilter);
    engineFilter.connect(engineGain);
    engineGain.connect(audioContext.destination);
    engineGain.gain.value = 0;

    engineOsc.start();
    engineOscRef.current = engineOsc;
    engineGainRef.current = engineGain;
    engineFilterRef.current = engineFilter;

    // Tire/skid sound (white noise)
    const noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.5, audioContext.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
      noiseData[i] = Math.random() * 2 - 1;
    }

    const skidSource = audioContext.createBufferSource();
    skidSource.buffer = noiseBuffer;
    const skidGain = audioContext.createGain();
    const skidFilter = audioContext.createBiquadFilter();

    skidFilter.type = "highpass";
    skidFilter.frequency.value = 3000;

    skidSource.connect(skidFilter);
    skidFilter.connect(skidGain);
    skidGain.connect(audioContext.destination);
    skidGain.gain.value = 0;

    skidSource.loop = true;
    skidSource.start();

    skidOscRef.current = skidSource as any;
    skidGainRef.current = skidGain;

    // Chanting music - create harmonious chanting tones
    const chantGain = audioContext.createGain();
    chantGain.connect(audioContext.destination);
    chantGain.gain.value = 0.15; // Ambient background level
    chantGainRef.current = chantGain;

    // Create a chord of oscillators for chanting effect
    const chantFrequencies = [130.81, 164.81, 196.00, 246.94]; // C3, E3, G3, B3 - harmonic notes
    const chantOscs: OscillatorNode[] = [];

    chantFrequencies.forEach((freq, idx) => {
      const osc = audioContext.createOscillator();
      const filter = audioContext.createBiquadFilter();
      
      osc.type = idx % 2 === 0 ? "sine" : "triangle"; // Mix sine and triangle for richness
      osc.frequency.value = freq;
      
      // Add some LFO (low frequency oscillation) for movement
      const lfo = audioContext.createOscillator();
      const lfoGain = audioContext.createGain();
      lfo.type = "sine";
      lfo.frequency.value = 0.3 + idx * 0.1; // Slow varying LFO
      lfoGain.gain.value = 10; // Modulation depth
      
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      
      filter.type = "lowpass";
      filter.frequency.value = 800 + idx * 200;
      
      osc.connect(filter);
      filter.connect(chantGain);
      
      osc.start();
      lfo.start();
      chantOscs.push(osc);
    });

    chantOscRef.current = chantOscs;

    return () => {
      engineOsc.stop();
      skidSource.stop();
      chantOscs.forEach(osc => osc.stop());
    };
  }, []);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const paused = useDrive.getState().activeZone !== null;

    const throttle = paused ? 0 : input.throttle + input.touchThrottle;
    const steer = paused ? 0 : input.steer + input.touchSteer;

    if (throttle > 0) speed.current += ACCEL * throttle * dt;
    else if (throttle < 0) speed.current += REVERSE * throttle * dt;

    speed.current *= Math.exp(-(throttle === 0 ? BRAKE : DRAG) * dt);
    speed.current = THREE.MathUtils.clamp(speed.current, -MAX_SPEED * 0.45, MAX_SPEED);
    if (Math.abs(speed.current) < 0.02) speed.current = 0;

    const grip = THREE.MathUtils.clamp(Math.abs(speed.current) / 6, 0, 1);
    heading.current += steer * TURN * dt * grip * Math.sign(speed.current || 1);

    pos.current.x += Math.sin(heading.current) * speed.current * dt;
    pos.current.z += Math.cos(heading.current) * speed.current * dt;

    const lim = WORLD_HALF - 2;
    if (Math.abs(pos.current.x) > lim || Math.abs(pos.current.z) > lim) {
      pos.current.x = THREE.MathUtils.clamp(pos.current.x, -lim, lim);
      pos.current.z = THREE.MathUtils.clamp(pos.current.z, -lim, lim);
      speed.current *= -0.25;
    }

    if (body.current) {
      body.current.position.set(pos.current.x, 0, pos.current.z);
      body.current.rotation.y = heading.current;
      const lean = -steer * grip * 0.06;
      body.current.rotation.z = THREE.MathUtils.lerp(body.current.rotation.z, lean, 0.15);
    }
    if (wheels.current) wheels.current.rotation.x -= speed.current * dt * 1.6;

    // Update sounds based on car state
    if (engineOscRef.current && engineGainRef.current && skidGainRef.current && chantGainRef.current) {
      const absSpeed = Math.abs(speed.current);
      const speedNorm = absSpeed / MAX_SPEED; // 0 to 1
      const maxSteer = Math.abs(steer);

      // Engine sound: pitch changes with speed
      const baseFreq = 100 + speedNorm * 250; // 100Hz to 350Hz
      const accelPitch = throttle !== 0 ? Math.abs(throttle) * 100 : 0;
      engineOscRef.current.frequency.exponentialRampToValueAtTime(
        baseFreq + accelPitch,
        audioContextRef.current!.currentTime + 0.1
      );

      // Engine volume based on speed and throttle
      const engineVolume = speedNorm > 0 ? 0.1 + speedNorm * 0.3 : 0;
      engineGainRef.current.gain.exponentialRampToValueAtTime(
        Math.max(0.01, engineVolume),
        audioContextRef.current!.currentTime + 0.05
      );

      // Skid/tire sound when turning at speed
      const skidIntensity = maxSteer * grip * speedNorm;
      skidGainRef.current.gain.exponentialRampToValueAtTime(
        Math.max(0.01, skidIntensity * 0.4),
        audioContextRef.current!.currentTime + 0.05
      );

      // Chanting music - always present but adjusts with driving state
      // More prominent when driving smoothly, less when in zones
      const chantBaseVolume = 0.12;
      const chantVolume = paused ? chantBaseVolume * 0.3 : chantBaseVolume + speedNorm * 0.08;
      chantGainRef.current.gain.linearRampToValueAtTime(
        chantVolume,
        audioContextRef.current!.currentTime + 0.15
      );
    }

    // chase camera
    const camPos = new THREE.Vector3(
      pos.current.x - Math.sin(heading.current) * 13,
      7.5,
      pos.current.z - Math.cos(heading.current) * 13,
    );
    state.camera.position.lerp(camPos, 1 - Math.exp(-4 * dt));
    camTarget.current.lerp(
      new THREE.Vector3(pos.current.x, 1.4, pos.current.z),
      1 - Math.exp(-6 * dt),
    );
    state.camera.lookAt(camTarget.current);

    // zone detection (throttled)
    lastSync.current += dt;
    if (lastSync.current > 0.12) {
      lastSync.current = 0;
      const store = useDrive.getState();
      store.setCar({ x: pos.current.x, z: pos.current.z, heading: heading.current });
      let inside: ZoneId | null = null;
      let near: ZoneId | null = null;
      for (const z of ZONES) {
        const d = Math.hypot(pos.current.x - z.position[0], pos.current.z - z.position[1]);
        if (d < z.radius) inside = z.id;
        else if (d < z.radius * 2 && !near) near = z.id;
      }
      store.setNearZone(inside ? null : near);
      if (inside !== store.insideZone) store.setInside(inside);
    }
  });


  return (
    <group ref={body} position={[0, 0, 12]}>
      <mesh castShadow position={[0, 0.75, 0]}>
        <boxGeometry args={[1.9, 0.7, 3.6]} />
        <meshStandardMaterial color={C.autumn} roughness={0.45} metalness={0.15} />
      </mesh>
      <mesh castShadow position={[0, 1.32, -0.2]}>
        <boxGeometry args={[1.5, 0.55, 1.7]} />
        <meshStandardMaterial color={C.forest} roughness={0.35} />
      </mesh>
      {/* headlights */}
      {[-0.6, 0.6].map((x) => (
        <mesh key={x} position={[x, 0.8, 1.82]}>
          <boxGeometry args={[0.4, 0.2, 0.08]} />
          <meshStandardMaterial color={C.gold} emissive={C.gold} emissiveIntensity={1.4} />
        </mesh>
      ))}
      <group ref={wheels}>
        {([
          [-1, 1.2],
          [1, 1.2],
          [-1, -1.2],
          [1, -1.2],
        ] as [number, number][]).map(([x, z]) => (

          <mesh key={`${x}${z}`} position={[x, 0.42, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.42, 0.42, 0.32, 14]} />
            <meshStandardMaterial color={C.ink} roughness={0.9} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
