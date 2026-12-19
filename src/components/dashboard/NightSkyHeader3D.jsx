import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Environment } from "@react-three/drei";
import * as THREE from "three";

/* ── Glowing 3D Crescent Moon ─────────────────────────── */
const Moon3D = ({ position = [5, 3, -2], scale = 1.8 }) => {
  const group = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    group.current.rotation.y = Math.sin(t * 0.15) * 0.3;
    group.current.rotation.z = Math.sin(t * 0.1) * 0.08;
    group.current.position.y = position[1] + Math.sin(t * 0.25) * 0.4;
  });

  return (
    <group ref={group} position={position} scale={scale}>
      {/* Main sphere */}
      <mesh>
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#fde68a"
          emissiveIntensity={0.4}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      {/* Dark sphere subtracted visually to create crescent effect */}
      <mesh position={[0.5, 0.3, 0.2]}>
        <sphereGeometry args={[1.05, 64, 64]} />
        <meshStandardMaterial color="#0f172a" emissive="#0f172a" emissiveIntensity={0.1} />
      </mesh>
      {/* Glow halo around the moon */}
      <mesh scale={1.5}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial color="#fde68a" transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

/* ── Single Orbiting 3D Star ──────────────────────────── */
const OrbitingStar = ({ radius, speed, size, yOffset, phase, color }) => {
  const ref = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + phase;
    ref.current.position.x = Math.sin(t) * radius;
    ref.current.position.z = Math.cos(t) * radius * 0.6;
    ref.current.position.y = yOffset + Math.sin(t * 2.5) * 0.5;
    ref.current.rotation.y = t * 3;
    ref.current.rotation.x = t * 2;
  });

  return (
    <mesh ref={ref} scale={size}>
      <octahedronGeometry args={[0.12, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.5}
        roughness={0.1}
        metalness={0.9}
      />
    </mesh>
  );
};

/* ── Star Field — scattered fixed twinkling dots ─────── */
const StarField = ({ count = 80 }) => {
  const points = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        pos: [
          (Math.random() - 0.5) * 30,
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15 - 5,
        ],
        size: 0.03 + Math.random() * 0.06,
        speed: 0.5 + Math.random() * 2,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }, [count]);

  return (
    <>
      {points.map((s, i) => (
        <TwinkleStar key={i} position={s.pos} size={s.size} speed={s.speed} phase={s.phase} />
      ))}
    </>
  );
};

const TwinkleStar = ({ position, size, speed, phase }) => {
  const ref = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const brightness = 0.3 + Math.abs(Math.sin(t * speed + phase)) * 0.7;
    ref.current.scale.setScalar(size * (0.6 + brightness * 0.8));
    ref.current.material.emissiveIntensity = brightness * 2;
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial color="#ffffff" emissive="#fef9c3" emissiveIntensity={1} />
    </mesh>
  );
};

/* ── Main Night Sky 3D Header Component ──────────────── */
const NightSkyHeader3D = () => {
  // Generate orbiting stars data
  const orbitingStars = useMemo(() => {
    const colors = ["#fbbf24", "#f9a8d4", "#93c5fd", "#c4b5fd", "#fde68a", "#ffffff"];
    return Array.from({ length: 18 }, (_, i) => ({
      radius: 4 + Math.random() * 12,
      speed: 0.15 + Math.random() * 0.4,
      size: 0.5 + Math.random() * 1.2,
      yOffset: (Math.random() - 0.5) * 6,
      phase: (i / 18) * Math.PI * 2,
      color: colors[i % colors.length],
    }));
  }, []);

  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 45 }} style={{ width: "100%", height: "100%" }}>
      <color attach="background" args={["transparent"]} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 10, 5]} intensity={0.8} color="#fde68a" />
      <pointLight position={[5, 3, 0]} intensity={2} color="#fde68a" distance={20} decay={2} />

      {/* 3D Crescent Moon */}
      <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.3}>
        <Moon3D position={[5, 2.5, -3]} scale={1.6} />
      </Float>

      {/* Orbiting 3D Stars */}
      {orbitingStars.map((star, i) => (
        <OrbitingStar key={i} {...star} />
      ))}

      {/* Background twinkling star field */}
      <StarField count={100} />

      {/* Magical sparkle dust */}
      <Sparkles count={200} scale={30} size={2} speed={0.2} opacity={0.5} color="#fde68a" />

      <Environment preset="night" />
    </Canvas>
  );
};

export default NightSkyHeader3D;
