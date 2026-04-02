"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { heroPointerNorm } from "./heroPointer";

function FluidForms() {
  const main = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const px = heroPointerNorm.x;
    const py = heroPointerNorm.y;
    if (main.current) {
      main.current.rotation.y = t * 0.11 + px * 0.35;
      main.current.rotation.x = py * 0.22 + Math.sin(t * 0.25) * 0.06;
      main.current.rotation.z = Math.sin(t * 0.18) * 0.04;
    }
    if (orbit.current) {
      orbit.current.rotation.y = -t * 0.18 + px * 0.2;
      orbit.current.rotation.x = t * 0.07 + py * 0.15;
    }
  });

  return (
    <group>
      <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.6}>
        <group ref={main} position={[0.15, -0.05, 0]}>
          <mesh scale={[3.4, 2.15, 2.55]}>
            <sphereGeometry args={[1, 96, 96]} />
            <MeshDistortMaterial
              color="#5b21b6"
              emissive="#4c1d95"
              emissiveIntensity={0.22}
              roughness={0.28}
              metalness={0.55}
              distort={0.38}
              speed={1.35}
            />
          </mesh>
          <mesh
            position={[-1.35, 0.55, 0.85]}
            scale={[0.55, 0.55, 0.55]}
            rotation={[0.4, 0.9, 0.2]}
          >
            <icosahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#f0abfc"
              emissive="#fbcfe8"
              emissiveIntensity={0.35}
              metalness={0.65}
              roughness={0.18}
            />
          </mesh>
        </group>
      </Float>

      <group ref={orbit}>
        <mesh position={[-1.1, -0.35, 0.4]} rotation={[0.5, 0.2, 0.8]}>
          <torusKnotGeometry args={[0.42, 0.11, 120, 12]} />
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#0891b2"
            emissiveIntensity={0.45}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[1.25, 0.2, -0.5]} scale={[0.35, 0.5, 0.35]}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#7c3aed"
            emissiveIntensity={0.12}
            metalness={0.92}
            roughness={0.06}
          />
        </mesh>
      </group>
    </group>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["transparent"]} />
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[6, 8, 5]}
        intensity={1.25}
        color="#faf5ff"
      />
      <directionalLight
        position={[-5, -2, 4]}
        intensity={0.55}
        color="#67e8f9"
      />
      <pointLight position={[4, 2, 6]} intensity={2.2} color="#c4b5fd" />
      <pointLight position={[-4, -1, 5]} intensity={1.6} color="#22d3ee" />
      <pointLight position={[0, 4, 2]} intensity={0.9} color="#fda4af" />
      <Suspense fallback={null}>
        <FluidForms />
      </Suspense>
    </>
  );
}

type Props = { className?: string };

export function Hero3DField({ className = "" }: Props) {
  return (
    <div className={`h-full w-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 42, near: 0.1, far: 40 }}
        dpr={[1, 2]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        style={{ width: "100%", height: "100%" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
