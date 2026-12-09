"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function OrbitalSculpture() {
  const group = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.elapsedTime * 0.16;
      group.current.rotation.x = Math.sin(clock.elapsedTime * 0.24) * 0.08;
    }
    if (orbit.current) orbit.current.rotation.z = clock.elapsedTime * 0.12;
  });

  return <Float speed={0.75} floatIntensity={0.16} rotationIntensity={0.04}>
    <group ref={group}>
      <mesh scale={0.76} castShadow>
        <sphereGeometry args={[1, 96, 72]} />
        <meshPhysicalMaterial color="#c7d0cd" metalness={1} roughness={0.1} clearcoat={1} clearcoatRoughness={0.04} envMapIntensity={1.8} />
      </mesh>
      <group ref={orbit} rotation={[0.86, 0.18, -0.22]}>
        <mesh>
          <torusGeometry args={[1.08, 0.018, 16, 160]} />
          <meshPhysicalMaterial color="#a4b5af" metalness={1} roughness={0.16} clearcoat={1} envMapIntensity={1.6} />
        </mesh>
      </group>
      <mesh rotation={[1.28, -0.5, 0.55]} scale={[1.16, 0.86, 1]}>
        <torusGeometry args={[0.98, 0.009, 12, 144]} />
        <meshBasicMaterial color="#8cffe0" transparent opacity={0.62} />
      </mesh>
    </group>
  </Float>;
}

export default function ContactOrb() {
  return <Canvas dpr={[1, 1.4]} camera={{ position: [0, 0, 4.1], fov: 39 }} gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}>
    <ambientLight intensity={0.32} />
    <spotLight position={[4, 5, 5]} intensity={18} angle={0.4} penumbra={1} color="#ffffff" />
    <pointLight position={[-4, -2, 2]} intensity={9} color="#1de9b6" />
    <OrbitalSculpture />
    <Environment resolution={192}>
      <Lightformer form="rect" intensity={4.5} position={[0, 4, -5]} scale={[7, 4, 1]} color="#f0fff9" />
      <Lightformer form="rect" intensity={3} position={[-4, 1, 0]} scale={[1.5, 5, 1]} color="#1de9b6" />
      <Lightformer form="rect" intensity={3.4} position={[4, 2, 1]} scale={[1.5, 5, 1]} color="#d8e5ff" />
      <Lightformer form="ring" intensity={1.6} position={[0, -4, 0]} scale={2.5} color="#8cffe0" />
    </Environment>
  </Canvas>;
}
