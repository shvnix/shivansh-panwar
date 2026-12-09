"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";

function makeCodeGeometry() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 180">
    <path fill="#fff" d="M76 31 L25 79 Q18 86 25 93 L76 141 L91 124 L50 86 L91 48 Z"/>
    <path fill="#fff" d="M157 23 L137 23 L96 147 L116 147 Z"/>
    <path fill="#fff" d="M184 31 L169 48 L210 86 L169 124 L184 141 L235 93 Q242 86 235 79 Z"/>
  </svg>`;
  const parsed = new SVGLoader().parse(svg);
  const shapes = parsed.paths.flatMap((path) => SVGLoader.createShapes(path));
  const geometry = new THREE.ExtrudeGeometry(shapes, {
    depth: 18,
    bevelEnabled: true,
    bevelSegments: 6,
    steps: 1,
    bevelSize: 5,
    bevelThickness: 5,
    curveSegments: 24,
  });
  geometry.scale(0.0092, 0.014, 0.0092);
  geometry.rotateZ(Math.PI);
  geometry.center();
  geometry.computeVertexNormals();
  return geometry;
}

function Sculpture() {
  const ref = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const geometry = useMemo(makeCodeGeometry, []);

  useFrame(({ clock, pointer: cursor }) => {
    if (!ref.current) return;
    pointer.current.x += (cursor.x * 0.28 - pointer.current.x) * 0.035;
    pointer.current.y += (cursor.y * 0.2 - pointer.current.y) * 0.035;
    const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
    ref.current.rotation.y = clock.elapsedTime * 0.075 + pointer.current.x * 0.65 + scroll * 0.5;
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.15) * 0.055 + pointer.current.y * 0.4 + scroll * 0.1;
    ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.12) * 0.025;
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.55) * 0.035 - scroll * 0.18;
    ref.current.scale.setScalar(1 - scroll * 0.055);
  });

  return <Float speed={0.8} rotationIntensity={0.06} floatIntensity={0.14}>
    <group ref={ref}>
      <mesh geometry={geometry} scale={1.08} castShadow>
        <meshPhysicalMaterial color="#c6d0cd" metalness={1} roughness={0.11} clearcoat={1} clearcoatRoughness={0.035} envMapIntensity={2} />
      </mesh>
    </group>
  </Float>;
}

function StudioEnvironment() {
  return <Environment resolution={256}>
    <Lightformer form="rect" intensity={6} position={[0, 5, -4]} scale={[8, 5, 1]} color="#f4fffb" />
    <Lightformer form="rect" intensity={4} position={[-5, 1, 1]} scale={[2, 7, 1]} color="#1de9b6" />
    <Lightformer form="rect" intensity={5} position={[5, 2, 2]} scale={[2, 6, 1]} color="#d8e5ff" />
    <Lightformer form="ring" intensity={2.8} position={[0, -4, 0]} scale={3} color="#8cffe0" />
  </Environment>;
}

function Scene() {
  return <>
    <ambientLight intensity={0.35} />
    <spotLight position={[4, 6, 5]} intensity={22} angle={0.36} penumbra={0.9} color="#effffb" />
    <pointLight position={[-5, -2, 3]} intensity={10} color="#1de9b6" />
    <pointLight position={[3, -4, -4]} intensity={14} color="#afc9ff" />
    <Sculpture />
    <ContactShadows position={[0, -1.9, 0]} opacity={0.25} scale={5.5} blur={2.8} far={4} />
    <StudioEnvironment />
  </>;
}

export default function HeroScene() {
  return <Canvas dpr={[1, 1.4]} camera={{ position: [0, 0, 4.7], fov: 38 }} gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}>
    <Suspense fallback={null}><Scene /></Suspense>
  </Canvas>;
}
