import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import { C } from "./palette";
import { ZONES, type Zone } from "@/data/portfolio";
import { useDrive } from "@/store/drive";

function Marker({ zone }: { zone: Zone }) {
  switch (zone.id) {
    case "plaza":
      return (
        <group>
          <mesh position={[0, 1.6, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.16, 3.2, 8]} />
            <meshStandardMaterial color={C.leaf} />
          </mesh>
          <mesh position={[0.9, 2.7, 0]} rotation={[0, 0, -0.06]} castShadow>
            <boxGeometry args={[2.6, 0.7, 0.16]} />
            <meshStandardMaterial color={C.gold} />
          </mesh>
          <mesh position={[-0.9, 1.9, 0]} rotation={[0, 0, 0.06]} castShadow>
            <boxGeometry args={[2.2, 0.6, 0.16]} />
            <meshStandardMaterial color={C.autumn} />
          </mesh>
        </group>
      );
    case "about":
      return (
        <group>
          <mesh position={[0, 1.4, 0]} castShadow>
            <boxGeometry args={[5, 2.8, 4.4]} />
            <meshStandardMaterial color={C.canopy} />
          </mesh>
          <mesh position={[0, 3.4, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[4.1, 2.2, 4]} />
            <meshStandardMaterial color={C.forest} />
          </mesh>
          <mesh position={[0, 0.9, 2.25]}>
            <boxGeometry args={[1.1, 1.8, 0.12]} />
            <meshStandardMaterial color={C.autumn} />
          </mesh>
        </group>
      );
    case "skills":
      return (
        <group>
          {[-3.4, 0, 3.4].map((x, i) => (
            <group key={x} position={[x, 0, i % 2 ? 1.6 : -1.2]}>
              <mesh position={[0, 1.2, 0]} castShadow>
                <cylinderGeometry args={[0.28, 0.4, 2.4, 8]} />
                <meshStandardMaterial color="#6b4f2a" />
              </mesh>
              <mesh position={[0, 3.4, 0]} castShadow>
                <icosahedronGeometry args={[1.7, 0]} />
                <meshStandardMaterial
                  color={C.leaf}
                  emissive={C.moss}
                  emissiveIntensity={0.35}
                  flatShading
                />
              </mesh>
            </group>
          ))}
        </group>
      );
    case "projects":
      return (
        <group>
          {[-6, -2, 2, 6].map((x) => (
            <group key={x} position={[x, 0, 0]}>
              <mesh position={[0, 1.1, 0]} castShadow>
                <boxGeometry args={[3.2, 2.2, 3]} />
                <meshStandardMaterial color={C.canopy} />
              </mesh>
              <mesh position={[0, 2.5, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
                <boxGeometry args={[2.3, 2.3, 3.1]} />
                <meshStandardMaterial color={C.leaf} />
              </mesh>
              <mesh position={[0, 0.85, 1.55]}>
                <boxGeometry args={[1.6, 1.6, 0.1]} />
                <meshStandardMaterial color={C.gold} />
              </mesh>
            </group>
          ))}
        </group>
      );
    case "achievements":
      return (
        <group>
          {[-3, 0, 3].map((x, i) => (
            <group key={x} position={[x, 0, i === 1 ? -1.5 : 1]}>
              <mesh position={[0, 1.8, 0]} castShadow>
                <cylinderGeometry args={[0.5, 0.6, 3.6, 6]} />
                <meshStandardMaterial color={C.forest} flatShading />
              </mesh>
              <mesh position={[0, 4, 0]} castShadow>
                <octahedronGeometry args={[0.9, 0]} />
                <meshStandardMaterial
                  color={C.gold}
                  emissive={C.gold}
                  emissiveIntensity={0.5}
                  flatShading
                />
              </mesh>
            </group>
          ))}
        </group>
      );
    case "timeline":
      return (
        <group>
          <mesh position={[0, 3.5, 0]} castShadow>
            <cylinderGeometry args={[1.5, 2.2, 7, 10]} />
            <meshStandardMaterial color={C.canopy} />
          </mesh>
          {[2, 4, 6].map((y, i) => (
            <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[2.6 - i * 0.3, 0.14, 8, 32]} />
              <meshStandardMaterial color={i % 2 ? C.gold : C.autumn} />
            </mesh>
          ))}
          <mesh position={[0, 7.7, 0]} castShadow>
            <coneGeometry args={[2, 2, 10]} />
            <meshStandardMaterial color={C.forest} />
          </mesh>
        </group>
      );
    case "contact":
      return (
        <group>
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[1.6, 1.8, 0.7, 10]} />
            <meshStandardMaterial color="#8a7c5c" />
          </mesh>
          <mesh position={[0, 1.3, 0]} castShadow>
            <coneGeometry args={[1.1, 1.9, 7]} />
            <meshStandardMaterial
              color={C.autumn}
              emissive={C.gold}
              emissiveIntensity={0.8}
              flatShading
            />
          </mesh>
          <pointLight position={[0, 2, 0]} color={C.gold} intensity={18} distance={14} />
        </group>
      );
    default:
      return null;
  }
}

function ZoneGroup({ zone }: { zone: Zone }) {
  const ring = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Group>(null);

  useFrame((state) => {
    const s = useDrive.getState();
    const active = s.insideZone === zone.id || s.activeZone === zone.id;
    const t = state.clock.elapsedTime;
    if (ring.current) {
      const mat = ring.current.material as THREE.MeshBasicMaterial;
      mat.opacity = active ? 0.55 + Math.sin(t * 4) * 0.15 : 0.22;
      const scale = active ? 1 + Math.sin(t * 4) * 0.03 : 1;
      ring.current.scale.setScalar(scale);
    }
    if (inner.current) {
      inner.current.position.y = active ? Math.sin(t * 3) * 0.12 : 0;
    }
  });

  return (
    <group position={[zone.position[0], 0, zone.position[1]]}>
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[zone.radius - 0.5, zone.radius, 48]} />
        <meshBasicMaterial color={C.gold} transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[zone.radius, 40]} />
        <meshStandardMaterial color={C.path} roughness={1} />
      </mesh>
      <group ref={inner}>
        <Marker zone={zone} />
      </group>
      <Html position={[0, 6.6, 0]} center distanceFactor={30} pointerEvents="none" zIndexRange={[5, 0]}>
        <div className="whitespace-nowrap rounded-full border border-line bg-sand/90 px-3 py-1 text-center shadow-sm">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-autumn">
            {zone.section}
          </span>
          <span className="ml-2 text-[11px] font-semibold text-forest">{zone.label}</span>
        </div>
      </Html>
    </group>
  );
}

export function Zones() {
  return (
    <>
      {ZONES.map((z) => (
        <ZoneGroup key={z.id} zone={z} />
      ))}
    </>
  );
}
