import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/* ════════════════════════════════════════════════════════════════════════
   3D LOW-POLY LION — walks in place with leg & tail animation
   ════════════════════════════════════════════════════════════════════════ */
function Lion({ position = [0, 0, 0] }) {
    const group = useRef();
    const legFL = useRef();
    const legFR = useRef();
    const legBL = useRef();
    const legBR = useRef();
    const tail = useRef();
    const head = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        // Walk cycle — legs swing
        const walk = Math.sin(t * 3) * 0.35;
        if (legFL.current) legFL.current.rotation.x = walk;
        if (legFR.current) legFR.current.rotation.x = -walk;
        if (legBL.current) legBL.current.rotation.x = -walk;
        if (legBR.current) legBR.current.rotation.x = walk;
        // Tail sway
        if (tail.current) {
            tail.current.rotation.z = Math.sin(t * 4) * 0.4;
            tail.current.rotation.x = -0.3 + Math.sin(t * 2) * 0.1;
        }
        // Head gentle bob
        if (head.current) head.current.rotation.x = Math.sin(t * 2) * 0.06;
        // Whole body gentle bounce
        if (group.current) group.current.position.y = position[1] + Math.sin(t * 3) * 0.02;
    });

    const bodyMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#D4882E', roughness: 0.6 }), []);
    const maneMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#C97B2A', roughness: 0.5 }), []);
    const darkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#3D2B05', roughness: 0.8 }), []);
    const noseMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#5A3820', roughness: 0.7 }), []);
    const whiteMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 }), []);

    return (
        <group ref={group} position={position} rotation={[0, -0.3, 0]}>
            {/* Body */}
            <mesh material={bodyMat} position={[0, 0, 0]}>
                <sphereGeometry args={[0.38, 16, 12]} />
            </mesh>
            {/* Mane */}
            <mesh material={maneMat} position={[0.25, 0.15, 0]}>
                <sphereGeometry args={[0.38, 16, 12]} />
            </mesh>
            {/* Head */}
            <group ref={head} position={[0.42, 0.22, 0]}>
                <mesh material={bodyMat}>
                    <sphereGeometry args={[0.25, 14, 10]} />
                </mesh>
                {/* Eyes */}
                <mesh material={darkMat} position={[0.16, 0.06, 0.14]}>
                    <sphereGeometry args={[0.05, 8, 8]} />
                </mesh>
                <mesh material={whiteMat} position={[0.18, 0.08, 0.15]}>
                    <sphereGeometry args={[0.02, 6, 6]} />
                </mesh>
                <mesh material={darkMat} position={[0.16, 0.06, -0.14]}>
                    <sphereGeometry args={[0.05, 8, 8]} />
                </mesh>
                <mesh material={whiteMat} position={[0.18, 0.08, -0.13]}>
                    <sphereGeometry args={[0.02, 6, 6]} />
                </mesh>
                {/* Nose */}
                <mesh material={noseMat} position={[0.22, -0.02, 0]}>
                    <sphereGeometry args={[0.05, 8, 8]} />
                </mesh>
                {/* Ears */}
                <mesh material={maneMat} position={[0.05, 0.22, 0.18]}>
                    <sphereGeometry args={[0.08, 8, 8]} />
                </mesh>
                <mesh material={maneMat} position={[0.05, 0.22, -0.18]}>
                    <sphereGeometry args={[0.08, 8, 8]} />
                </mesh>
            </group>
            {/* Legs */}
            <group ref={legFL} position={[0.18, -0.28, 0.18]}>
                <mesh material={bodyMat}><boxGeometry args={[0.1, 0.28, 0.1]} /></mesh>
            </group>
            <group ref={legFR} position={[0.18, -0.28, -0.18]}>
                <mesh material={bodyMat}><boxGeometry args={[0.1, 0.28, 0.1]} /></mesh>
            </group>
            <group ref={legBL} position={[-0.18, -0.28, 0.18]}>
                <mesh material={bodyMat}><boxGeometry args={[0.1, 0.28, 0.1]} /></mesh>
            </group>
            <group ref={legBR} position={[-0.18, -0.28, -0.18]}>
                <mesh material={bodyMat}><boxGeometry args={[0.1, 0.28, 0.1]} /></mesh>
            </group>
            {/* Tail */}
            <group ref={tail} position={[-0.38, 0.1, 0]}>
                <mesh material={maneMat} position={[-0.15, 0.12, 0]} rotation={[0, 0, 0.8]}>
                    <cylinderGeometry args={[0.02, 0.035, 0.32, 8]} />
                </mesh>
                <mesh material={maneMat} position={[-0.26, 0.28, 0]}>
                    <sphereGeometry args={[0.06, 8, 8]} />
                </mesh>
            </group>
        </group>
    );
}

/* ════════════════════════════════════════════════════════════════════════
   3D LOW-POLY ELEPHANT — trunk swings, legs walk
   ════════════════════════════════════════════════════════════════════════ */
function Elephant({ position = [0, 0, 0] }) {
    const group = useRef();
    const legFL = useRef();
    const legFR = useRef();
    const legBL = useRef();
    const legBR = useRef();
    const trunk = useRef();
    const earL = useRef();
    const earR = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        const walk = Math.sin(t * 2.5) * 0.3;
        if (legFL.current) legFL.current.rotation.x = walk;
        if (legFR.current) legFR.current.rotation.x = -walk;
        if (legBL.current) legBL.current.rotation.x = -walk;
        if (legBR.current) legBR.current.rotation.x = walk;
        if (trunk.current) trunk.current.rotation.x = -0.6 + Math.sin(t * 2) * 0.3;
        if (earL.current) earL.current.rotation.y = Math.sin(t * 1.5) * 0.15;
        if (earR.current) earR.current.rotation.y = -Math.sin(t * 1.5) * 0.15;
        if (group.current) group.current.position.y = position[1] + Math.sin(t * 2.5) * 0.015;
    });

    const bodyMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#90A4AE', roughness: 0.55 }), []);
    const earMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#B0BEC5', roughness: 0.5 }), []);
    const darkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2C1810', roughness: 0.8 }), []);
    const whiteMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 }), []);
    const tuskMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#F5E8C8', roughness: 0.4 }), []);

    return (
        <group ref={group} position={position} rotation={[0, 0.2, 0]}>
            {/* Body */}
            <mesh material={bodyMat}>
                <sphereGeometry args={[0.48, 16, 14]} />
            </mesh>
            {/* Head */}
            <mesh material={bodyMat} position={[0.42, 0.25, 0]}>
                <sphereGeometry args={[0.32, 14, 12]} />
            </mesh>
            {/* Eyes */}
            <mesh material={darkMat} position={[0.6, 0.32, 0.2]}>
                <sphereGeometry args={[0.05, 8, 8]} />
            </mesh>
            <mesh material={whiteMat} position={[0.62, 0.34, 0.21]}>
                <sphereGeometry args={[0.02, 6, 6]} />
            </mesh>
            <mesh material={darkMat} position={[0.6, 0.32, -0.2]}>
                <sphereGeometry args={[0.05, 8, 8]} />
            </mesh>
            <mesh material={whiteMat} position={[0.62, 0.34, -0.19]}>
                <sphereGeometry args={[0.02, 6, 6]} />
            </mesh>
            {/* Ears */}
            <group ref={earL} position={[0.32, 0.35, 0.32]}>
                <mesh material={earMat}><sphereGeometry args={[0.2, 10, 6]} /></mesh>
            </group>
            <group ref={earR} position={[0.32, 0.35, -0.32]}>
                <mesh material={earMat}><sphereGeometry args={[0.2, 10, 6]} /></mesh>
            </group>
            {/* Trunk */}
            <group ref={trunk} position={[0.68, 0.1, 0]}>
                <mesh material={bodyMat} position={[0.12, -0.18, 0]} rotation={[0, 0, -0.3]}>
                    <cylinderGeometry args={[0.06, 0.04, 0.4, 10]} />
                </mesh>
            </group>
            {/* Tusks */}
            <mesh material={tuskMat} position={[0.56, 0.02, 0.12]} rotation={[0, 0, 0.3]}>
                <cylinderGeometry args={[0.015, 0.03, 0.18, 6]} />
            </mesh>
            <mesh material={tuskMat} position={[0.56, 0.02, -0.12]} rotation={[0, 0, 0.3]}>
                <cylinderGeometry args={[0.015, 0.03, 0.18, 6]} />
            </mesh>
            {/* Legs */}
            <group ref={legFL} position={[0.22, -0.38, 0.22]}>
                <mesh material={bodyMat}><boxGeometry args={[0.14, 0.36, 0.14]} /></mesh>
            </group>
            <group ref={legFR} position={[0.22, -0.38, -0.22]}>
                <mesh material={bodyMat}><boxGeometry args={[0.14, 0.36, 0.14]} /></mesh>
            </group>
            <group ref={legBL} position={[-0.22, -0.38, 0.22]}>
                <mesh material={bodyMat}><boxGeometry args={[0.14, 0.36, 0.14]} /></mesh>
            </group>
            <group ref={legBR} position={[-0.22, -0.38, -0.22]}>
                <mesh material={bodyMat}><boxGeometry args={[0.14, 0.36, 0.14]} /></mesh>
            </group>
        </group>
    );
}

/* ════════════════════════════════════════════════════════════════════════
   3D LOW-POLY MONKEY — arms swing, tail curls
   ════════════════════════════════════════════════════════════════════════ */
function Monkey({ position = [0, 0, 0] }) {
    const group = useRef();
    const armL = useRef();
    const armR = useRef();
    const tail = useRef();
    const head = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (armL.current) armL.current.rotation.x = Math.sin(t * 3.5) * 0.5;
        if (armR.current) armR.current.rotation.x = -Math.sin(t * 3.5) * 0.5;
        if (tail.current) tail.current.rotation.z = Math.sin(t * 2) * 0.4;
        if (head.current) head.current.rotation.y = Math.sin(t * 1.5) * 0.15;
        if (group.current) group.current.position.y = position[1] + Math.abs(Math.sin(t * 3.5)) * 0.04;
    });

    const bodyMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#8B6040', roughness: 0.6 }), []);
    const faceMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#D4A878', roughness: 0.5 }), []);
    const darkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2A1A08', roughness: 0.8 }), []);
    const whiteMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 }), []);

    return (
        <group ref={group} position={position} rotation={[0, 0.4, 0]}>
            {/* Body */}
            <mesh material={bodyMat}>
                <sphereGeometry args={[0.28, 14, 10]} />
            </mesh>
            {/* Belly */}
            <mesh material={faceMat} position={[0.08, -0.02, 0]}>
                <sphereGeometry args={[0.18, 10, 8]} />
            </mesh>
            {/* Head */}
            <group ref={head} position={[0.12, 0.35, 0]}>
                <mesh material={bodyMat}>
                    <sphereGeometry args={[0.24, 14, 10]} />
                </mesh>
                {/* Face */}
                <mesh material={faceMat} position={[0.1, -0.04, 0]}>
                    <sphereGeometry args={[0.16, 10, 8]} />
                </mesh>
                {/* Eyes */}
                <mesh material={darkMat} position={[0.16, 0.06, 0.1]}>
                    <sphereGeometry args={[0.045, 8, 8]} />
                </mesh>
                <mesh material={whiteMat} position={[0.18, 0.08, 0.11]}>
                    <sphereGeometry args={[0.018, 6, 6]} />
                </mesh>
                <mesh material={darkMat} position={[0.16, 0.06, -0.1]}>
                    <sphereGeometry args={[0.045, 8, 8]} />
                </mesh>
                <mesh material={whiteMat} position={[0.18, 0.08, -0.09]}>
                    <sphereGeometry args={[0.018, 6, 6]} />
                </mesh>
                {/* Ears */}
                <mesh material={bodyMat} position={[0, 0.08, 0.22]}>
                    <sphereGeometry args={[0.09, 8, 8]} />
                </mesh>
                <mesh material={faceMat} position={[0, 0.08, 0.23]}>
                    <sphereGeometry args={[0.055, 8, 8]} />
                </mesh>
                <mesh material={bodyMat} position={[0, 0.08, -0.22]}>
                    <sphereGeometry args={[0.09, 8, 8]} />
                </mesh>
                <mesh material={faceMat} position={[0, 0.08, -0.23]}>
                    <sphereGeometry args={[0.055, 8, 8]} />
                </mesh>
                {/* Nose / mouth */}
                <mesh material={darkMat} position={[0.2, -0.04, 0]}>
                    <sphereGeometry args={[0.04, 8, 8]} />
                </mesh>
            </group>
            {/* Arms */}
            <group ref={armL} position={[0.05, 0.08, 0.26]}>
                <mesh material={bodyMat} position={[0, -0.15, 0]}>
                    <cylinderGeometry args={[0.04, 0.035, 0.32, 8]} />
                </mesh>
            </group>
            <group ref={armR} position={[0.05, 0.08, -0.26]}>
                <mesh material={bodyMat} position={[0, -0.15, 0]}>
                    <cylinderGeometry args={[0.04, 0.035, 0.32, 8]} />
                </mesh>
            </group>
            {/* Legs */}
            <mesh material={bodyMat} position={[0, -0.28, 0.12]}>
                <boxGeometry args={[0.09, 0.2, 0.09]} />
            </mesh>
            <mesh material={bodyMat} position={[0, -0.28, -0.12]}>
                <boxGeometry args={[0.09, 0.2, 0.09]} />
            </mesh>
            {/* Tail */}
            <group ref={tail} position={[-0.26, 0.05, 0]}>
                <mesh material={bodyMat} position={[-0.12, 0.12, 0]} rotation={[0, 0, 0.8]}>
                    <cylinderGeometry args={[0.02, 0.025, 0.35, 8]} />
                </mesh>
            </group>
        </group>
    );
}

/* ════════════════════════════════════════════════════════════════════════
   3D Trees — low-poly stylized
   ════════════════════════════════════════════════════════════════════════ */
function JungleTree({ position = [0, 0, 0], scale = 1, color = '#2E7D32' }) {
    const tree = useRef();
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (tree.current) tree.current.rotation.z = Math.sin(t * 0.5 + position[0]) * 0.03;
    });
    const trunkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#5D4037', roughness: 0.8 }), []);
    const leafMat = useMemo(() => new THREE.MeshStandardMaterial({ color, roughness: 0.6 }), [color]);
    return (
        <group ref={tree} position={position} scale={[scale, scale, scale]}>
            <mesh material={trunkMat} position={[0, 0.4, 0]}>
                <cylinderGeometry args={[0.06, 0.1, 0.8, 8]} />
            </mesh>
            <mesh material={leafMat} position={[0, 1.0, 0]}>
                <coneGeometry args={[0.4, 0.6, 8]} />
            </mesh>
            <mesh material={leafMat} position={[0, 1.3, 0]}>
                <coneGeometry args={[0.32, 0.5, 8]} />
            </mesh>
            <mesh material={leafMat} position={[0, 1.55, 0]}>
                <coneGeometry args={[0.22, 0.4, 8]} />
            </mesh>
        </group>
    );
}

/* ════════════════════════════════════════════════════════════════════════
   Ground plane
   ════════════════════════════════════════════════════════════════════════ */
function Ground() {
    const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#4CAF50', roughness: 0.9 }), []);
    return (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.55, 0]} material={mat}>
            <planeGeometry args={[12, 6]} />
        </mesh>
    );
}

/* ════════════════════════════════════════════════════════════════════════
   Floating butterflies — particles
   ════════════════════════════════════════════════════════════════════════ */
function Butterflies({ count = 6 }) {
    const meshRefs = useRef([]);
    const offsets = useMemo(() =>
        Array.from({ length: count }, (_, i) => ({
            phase: (i / count) * Math.PI * 2,
            speed: 0.6 + Math.random() * 0.4,
            radius: 1.5 + Math.random() * 1.5,
            y: 0.5 + Math.random() * 1.2,
        })),
        [count]
    );
    const mat = useMemo(() => new THREE.MeshStandardMaterial({
        color: '#FFD54F', emissive: '#FF9800', emissiveIntensity: 0.4, roughness: 0.3,
    }), []);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        meshRefs.current.forEach((m, i) => {
            if (!m) return;
            const o = offsets[i];
            m.position.x = Math.sin(t * o.speed + o.phase) * o.radius;
            m.position.y = o.y + Math.sin(t * 2 + o.phase) * 0.2;
            m.position.z = Math.cos(t * o.speed + o.phase) * 0.8;
            m.scale.setScalar(0.7 + Math.sin(t * 4 + o.phase) * 0.3);
        });
    });

    return (
        <>
            {offsets.map((_, i) => (
                <mesh key={i} ref={el => meshRefs.current[i] = el} material={mat}>
                    <sphereGeometry args={[0.03, 6, 6]} />
                </mesh>
            ))}
        </>
    );
}

/* ════════════════════════════════════════════════════════════════════════
   Sun glow sphere
   ════════════════════════════════════════════════════════════════════════ */
function Sun() {
    const ref = useRef();
    const mat = useMemo(() => new THREE.MeshStandardMaterial({
        color: '#FFD600', emissive: '#FFC107', emissiveIntensity: 1.5,
        roughness: 0.2, transparent: true, opacity: 0.85,
    }), []);
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (ref.current) ref.current.scale.setScalar(1 + Math.sin(t) * 0.05);
    });
    return (
        <mesh ref={ref} position={[2.5, 2.2, -2]} material={mat}>
            <sphereGeometry args={[0.35, 16, 16]} />
        </mesh>
    );
}

/* ════════════════════════════════════════════════════════════════════════
   Scene Composition
   ════════════════════════════════════════════════════════════════════════ */
function JungleScene() {
    const sceneRef = useRef();
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (sceneRef.current) {
            sceneRef.current.rotation.y = Math.sin(t * 0.15) * 0.06;
        }
    });

    return (
        <group ref={sceneRef}>
            <Ground />
            <Sun />

            {/* Trees — back row */}
            <JungleTree position={[-2.8, -0.55, -1.2]} scale={0.7} color="#1B5E20" />
            <JungleTree position={[-1.5, -0.55, -1.5]} scale={0.9} color="#2E7D32" />
            <JungleTree position={[0.5, -0.55, -1.8]} scale={0.8} color="#1B5E20" />
            <JungleTree position={[2.0, -0.55, -1.4]} scale={1.0} color="#388E3C" />
            <JungleTree position={[3.2, -0.55, -1.0]} scale={0.65} color="#2E7D32" />

            {/* Trees — sides */}
            <JungleTree position={[-3.2, -0.55, 0.2]} scale={1.1} color="#388E3C" />
            <JungleTree position={[3.5, -0.55, 0.0]} scale={0.85} color="#1B5E20" />

            {/* Animals walking */}
            <Lion position={[-1.4, -0.12, 0.5]} />
            <Elephant position={[0.3, -0.0, 0.3]} />
            <Monkey position={[1.8, -0.15, 0.6]} />

            {/* Butterflies & sparkles */}
            <Butterflies count={8} />
            <Sparkles count={40} size={2.5} scale={5} speed={0.3} color="#FFD54F" opacity={0.5} />
        </group>
    );
}

/* ════════════════════════════════════════════════════════════════════════
   Main Export
   ════════════════════════════════════════════════════════════════════════ */
const JungleHeroScene = ({ className }) => {
    return (
        <div className={className} style={{
            position: 'relative', height: 420,
            borderRadius: 40, overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(230,81,0,0.2)',
        }}>
            {/* Background gradient overlay */}
            <div style={{
                position: 'absolute', inset: 0, zIndex: 0,
                background: 'linear-gradient(180deg, #FFF8E1 0%, #FFE0B2 45%, #FFCC80 100%)',
                borderRadius: 40,
            }} />

            {/* 3D Canvas */}
            <Canvas
                camera={{ position: [0, 1.2, 4.5], fov: 38 }}
                style={{ position: 'absolute', inset: 0, zIndex: 1 }}
                dpr={[1, 2]}
            >
                <ambientLight intensity={0.7} color="#FFF8E1" />
                <directionalLight position={[4, 6, 3]} intensity={1.8} color="#FFFFFF" castShadow />
                <directionalLight position={[-3, 4, -2]} intensity={0.5} color="#FFE0B2" />
                <pointLight position={[0, 2, 3]} intensity={0.8} color="#FFB74D" />
                <fog attach="fog" args={['#FFE0B2', 5, 12]} />
                <JungleScene />
            </Canvas>

            {/* Label */}
            <div style={{
                position: 'absolute', top: 18, left: 22, zIndex: 10,
                background: 'rgba(255,152,0,0.92)', color: '#fff',
                borderRadius: 30, padding: '5px 16px',
                fontWeight: 900, fontSize: 12, letterSpacing: 2, textTransform: 'uppercase',
                boxShadow: '0 4px 12px rgba(255,152,0,0.35)',
            }}>
                Explore the Jungle
            </div>
        </div>
    );
};

export default JungleHeroScene;
