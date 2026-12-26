"use client";

import { Billboard } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type RefObject,
} from "react";
import * as THREE from "three";
import {
  buildNetworkLattice,
  type NetworkLattice,
  type NetworkPulse,
} from "@/lib/network-lattice";

const OBSIDIAN = "#0a0a0c";
const SIGNAL = "#e11d48";

export interface NetworkSceneProps {
  /** Live 0..1 scroll progress written by the GSAP ScrollTrigger. */
  progress: RefObject<number>;
  reducedMotion: boolean;
}

interface Station {
  position: [number, number, number];
  lookAt: [number, number, number];
  roll: number;
  fov: number;
}

/*
 * Four camera waypoints, evenly spaced across the scroll journey:
 *   0/3  Hero         — holding in front of cluster one
 *   1/3  Capabilities — through cluster one, aiming at cluster two
 *   2/3  Projects     — through cluster two, aiming at cluster three
 *   3/3  Contact      — through cluster three, facing cluster four
 * Position, aim, roll, and field of view all follow scroll progress.
 */
const DESKTOP_STATIONS: readonly Station[] = [
  {
    // Hero: holding in front of cluster one.
    position: [0.55, 0.3, 10.8],
    lookAt: [0.45, -0.05, 0],
    roll: 0,
    fov: 50,
  },
  {
    // Capabilities: through cluster one, into the gap before cluster two.
    position: [2.1, 0.8, -5.9],
    lookAt: [-0.45, -0.2, -12.4],
    roll: 0.055,
    fov: 52,
  },
  {
    // Projects: through cluster two, facing cluster three.
    position: [-2.1, -0.8, -17.3],
    lookAt: [0.55, 0.2, -25.4],
    roll: -0.05,
    fov: 52,
  },
  {
    // Contact: through cluster three, facing the far cluster four.
    position: [1.9, 0.7, -29.1],
    lookAt: [-0.45, -0.1, -37.8],
    roll: 0.045,
    fov: 52,
  },
];

/* Tall/narrow viewports: pulled back, with lateral moves scaled down. */
const COMPACT_STATIONS: readonly Station[] = [
  {
    position: [0.2, 0.4, 13.8],
    lookAt: [0.1, -0.1, -0.6],
    roll: 0,
    fov: 60,
  },
  {
    position: [0.8, 0.65, -6.2],
    lookAt: [-0.2, -0.15, -12.4],
    roll: 0.045,
    fov: 60,
  },
  {
    position: [-0.7, -0.55, -17.8],
    lookAt: [0.3, 0.15, -25.2],
    roll: -0.04,
    fov: 60,
  },
  {
    position: [0.8, 0.6, -30.1],
    lookAt: [-0.25, -0.1, -37.8],
    roll: 0.04,
    fov: 60,
  },
];

function smootherStep(value: number) {
  const t = THREE.MathUtils.clamp(value, 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function FlightCamera({ progress, reducedMotion }: NetworkSceneProps) {
  const smoothed = useRef(0);
  const lookAt = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const { camera, size } = state;
    const target = reducedMotion
      ? 0
      : THREE.MathUtils.clamp(progress.current ?? 0, 0, 1);

    // Extra damping on top of ScrollTrigger/Lenis so anchor jumps glide.
    smoothed.current = reducedMotion
      ? 0
      : THREE.MathUtils.damp(smoothed.current, target, 6.5, Math.min(delta, 0.05));

    const t = smoothed.current;
    const stations =
      size.width / size.height < 0.82 ? COMPACT_STATIONS : DESKTOP_STATIONS;

    // One leg per section transition: Hero -> Capabilities -> Projects -> Contact.
    const legs = stations.length - 1;
    const scaled = t * legs;
    const legIndex = Math.min(legs - 1, Math.floor(scaled));
    const local = Math.min(1, Math.max(0, scaled - legIndex));
    const from = stations[legIndex];
    const to = stations[legIndex + 1];
    const eased = smootherStep(local);

    camera.position.set(
      THREE.MathUtils.lerp(from.position[0], to.position[0], eased),
      THREE.MathUtils.lerp(from.position[1], to.position[1], eased),
      THREE.MathUtils.lerp(from.position[2], to.position[2], eased),
    );

    lookAt.set(
      THREE.MathUtils.lerp(from.lookAt[0], to.lookAt[0], eased),
      THREE.MathUtils.lerp(from.lookAt[1], to.lookAt[1], eased),
      THREE.MathUtils.lerp(from.lookAt[2], to.lookAt[2], eased),
    );
    camera.lookAt(lookAt);
    camera.rotateZ(THREE.MathUtils.lerp(from.roll, to.roll, eased));

    if (camera instanceof THREE.PerspectiveCamera) {
      const fov = THREE.MathUtils.lerp(from.fov, to.fov, eased);
      if (Math.abs(camera.fov - fov) > 0.01) {
        camera.fov = fov;
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}

function Lattice({ lattice }: { lattice: NetworkLattice }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    return () => {
      lattice.lineGeometry.dispose();
    };
  }, [lattice]);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const dummy = new THREE.Object3D();
    lattice.nodes.forEach((node, index) => {
      dummy.position.set(node.position[0], node.position[1], node.position[2]);
      dummy.rotation.set(
        node.rotation[0],
        node.rotation[1],
        node.rotation[2],
      );
      dummy.scale.setScalar(node.size);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [lattice]);

  return (
    <>
      <lineSegments geometry={lattice.lineGeometry} frustumCulled={false}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.72}
          depthWrite={false}
          toneMapped={false}
        />
      </lineSegments>

      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, lattice.nodes.length]}
        frustumCulled={false}
      >
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#7b869c"
          metalness={0.72}
          roughness={0.3}
          emissive="#11151f"
          emissiveIntensity={0.9}
        />
      </instancedMesh>
    </>
  );
}

function PulseNode({
  pulse,
  animate,
}: {
  pulse: NetworkPulse;
  animate: boolean;
}) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringAMaterial = useRef<THREE.MeshBasicMaterial>(null);
  const ringBMaterial = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(({ clock }) => {
    if (!animate) return;
    const time = clock.elapsedTime;

    // Core: slow breathing in scale only (compositor-friendly transform).
    coreRef.current?.scale.setScalar(
      1 + 0.18 * Math.sin(time * pulse.pulseRate + pulse.phase * Math.PI * 2),
    );

    // Halo: two outward sonar rings, half a cycle apart.
    const cycle = (time * pulse.cycle + pulse.phase) % 1;
    if (ringARef.current && ringAMaterial.current) {
      ringARef.current.scale.setScalar(0.75 + cycle * 2.9);
      ringAMaterial.current.opacity = 0.62 * Math.pow(1 - cycle, 1.7);
    }

    const offsetCycle = (cycle + 0.5) % 1;
    if (ringBRef.current && ringBMaterial.current) {
      ringBRef.current.scale.setScalar(0.75 + offsetCycle * 2.9);
      ringBMaterial.current.opacity = 0.62 * Math.pow(1 - offsetCycle, 1.7);
    }
  });

  return (
    <group position={pulse.position}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[pulse.radius, 1]} />
        <meshBasicMaterial color={SIGNAL} toneMapped={false} />
      </mesh>

      <Billboard>
        <mesh ref={ringARef}>
          <ringGeometry args={[0.17, 0.2, 40]} />
          <meshBasicMaterial
            ref={ringAMaterial}
            color={SIGNAL}
            transparent
            opacity={0}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
            fog={false}
          />
        </mesh>
        <mesh ref={ringBRef}>
          <ringGeometry args={[0.17, 0.2, 40]} />
          <meshBasicMaterial
            ref={ringBMaterial}
            color={SIGNAL}
            transparent
            opacity={0}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
            fog={false}
          />
        </mesh>
      </Billboard>
    </group>
  );
}

export function NetworkScene({ progress, reducedMotion }: NetworkSceneProps) {
  const lattice = useMemo(() => buildNetworkLattice(), []);

  return (
    <Canvas
      aria-hidden="true"
      className="pointer-events-none"
      style={{ pointerEvents: "none" }}
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? "demand" : "always"}
      camera={{
        fov: DESKTOP_STATIONS[0].fov,
        near: 0.1,
        far: 90,
        position: DESKTOP_STATIONS[0].position,
      }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      {/* Depth haze: far lattice melts into the obsidian page. */}
      <fogExp2 attach="fog" args={[OBSIDIAN, 0.036]} />

      <ambientLight intensity={0.5} color="#7f8aa0" />
      <directionalLight position={[6, 9, 8]} intensity={2.4} color="#e8eef9" />
      <directionalLight position={[-7, -5, -6]} intensity={1.1} color={SIGNAL} />

      <FlightCamera progress={progress} reducedMotion={reducedMotion} />
      <Lattice lattice={lattice} />

      {lattice.pulses.map((pulse, index) => (
        <PulseNode
          key={`${pulse.position.join("-")}-${index}`}
          pulse={pulse}
          animate={!reducedMotion}
        />
      ))}
    </Canvas>
  );
}
