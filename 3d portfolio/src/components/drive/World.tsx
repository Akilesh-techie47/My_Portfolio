import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, AdaptiveDpr } from "@react-three/drei";
import { Suspense, useMemo } from "react";
import { C } from "./palette";
import { Car } from "./Car";
import { Zones } from "./Zones";
import { WORLD_HALF, ZONES } from "@/data/portfolio";

function Scenery() {
  const trees = useMemo(() => {
    const out: { x: number; z: number; s: number; r: number }[] = [];
    let seed = 7;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < 90; i++) {
      const x = (rnd() - 0.5) * 2 * (WORLD_HALF - 3);
      const z = (rnd() - 0.5) * 2 * (WORLD_HALF - 3);
      const clash =
        ZONES.some(
          (zn) => Math.hypot(x - zn.position[0], z - zn.position[1]) < zn.radius + 8,
        ) || Math.hypot(x, z - 12) < 12;
      if (clash) continue;
      out.push({ x, z, s: 0.6 + rnd() * 0.55, r: rnd() * Math.PI });
    }
    return out;
  }, []);

  return (
    <group>
      {trees.map((t, i) => (
        <group key={i} position={[t.x, 0, t.z]} scale={t.s} rotation={[0, t.r, 0]}>
          <mesh position={[0, 1, 0]}>
            <cylinderGeometry args={[0.22, 0.32, 2, 6]} />
            <meshStandardMaterial color="#7a5c34" flatShading />
          </mesh>
          <mesh position={[0, 3, 0]} castShadow>
            <coneGeometry args={[1.5, 3.4, 7]} />
            <meshStandardMaterial color={i % 5 === 0 ? C.gold : C.leaf} flatShading />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function World() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 9, 26], fov: 55 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={[C.sky]} />
      <fog attach="fog" args={[C.sky, 55, 110]} />
      <hemisphereLight args={[C.sky, C.ground, 0.75]} />
      <ambientLight intensity={0.28} />
      <directionalLight
        position={[24, 30, 16]}
        intensity={1.5}
        color="#fff4dc"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-60}
        shadow-camera-right={60}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
      />
      <Suspense fallback={null}>
        <Environment resolution={128}>
          <Lightformer intensity={2} position={[0, 8, 0]} scale={[14, 14, 1]} />
          <Lightformer
            intensity={1}
            color="#cfe6f2"
            position={[-8, 2, -2]}
            rotation-y={Math.PI / 2}
            scale={[24, 2, 1]}
          />
        </Environment>

        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[WORLD_HALF * 2, WORLD_HALF * 2]} />
          <meshStandardMaterial color={C.ground} roughness={1} />
        </mesh>

        {/* boundary hedge */}
        {([-WORLD_HALF, WORLD_HALF] as number[]).map((z) => (
          <mesh key={`h${z}`} position={[0, 1.1, z]} castShadow>
            <boxGeometry args={[WORLD_HALF * 2, 2.2, 1.5]} />

            <meshStandardMaterial color={C.forest} flatShading />
          </mesh>
        ))}
        {[-WORLD_HALF, WORLD_HALF].map((x) => (
          <mesh key={`v${x}`} position={[x, 1.1, 0]} castShadow>
            <boxGeometry args={[1.5, 2.2, WORLD_HALF * 2]} />
            <meshStandardMaterial color={C.forest} flatShading />
          </mesh>
        ))}

        <Scenery />
        <Zones />
        <Car />
      </Suspense>
      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
