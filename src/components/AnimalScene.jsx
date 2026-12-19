import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// ─── Parametric Superformula surface ────────────────────────────────────────
function superformula(phi, m, n1, n2, n3, a = 1, b = 1) {
    const t = (m * phi) / 4;
    const r = Math.pow(
        Math.pow(Math.abs(Math.cos(t) / a), n2) +
        Math.pow(Math.abs(Math.sin(t) / b), n3),
        -1 / n1
    );
    return isFinite(r) ? r : 0;
}

// ─── Supershape geometry built from math ────────────────────────────────────
function SuperShape({ time }) {
    const meshRef = useRef();
    const linesRef = useRef();

    const { positions, linePositions } = useMemo(() => {
        const N = 64;
        const vertices = [];
        const lines = [];

        for (let i = 0; i <= N; i++) {
            for (let j = 0; j <= N; j++) {
                const theta = (i / N) * Math.PI * 2 - Math.PI;
                const phi = (j / N) * Math.PI - Math.PI / 2;

                const r1 = superformula(theta, 7, 0.2, 1.7, 1.7);
                const r2 = superformula(phi, 7, 0.2, 1.7, 1.7);

                const x = r1 * Math.cos(theta) * r2 * Math.cos(phi);
                const y = r1 * Math.sin(theta) * r2 * Math.cos(phi);
                const z = r2 * Math.sin(phi);

                vertices.push(x, y, z);
            }
        }

        // Wireframe lines (latitude)
        for (let i = 0; i <= N; i += 4) {
            for (let j = 0; j < N; j++) {
                const theta = (i / N) * Math.PI * 2 - Math.PI;
                const phi1 = (j / N) * Math.PI - Math.PI / 2;
                const phi2 = ((j + 1) / N) * Math.PI - Math.PI / 2;

                const r1 = superformula(theta, 7, 0.2, 1.7, 1.7);
                const r2a = superformula(phi1, 7, 0.2, 1.7, 1.7);
                const r2b = superformula(phi2, 7, 0.2, 1.7, 1.7);

                lines.push(
                    r1 * Math.cos(theta) * r2a * Math.cos(phi1),
                    r1 * Math.sin(theta) * r2a * Math.cos(phi1),
                    r2a * Math.sin(phi1),
                    r1 * Math.cos(theta) * r2b * Math.cos(phi2),
                    r1 * Math.sin(theta) * r2b * Math.cos(phi2),
                    r2b * Math.sin(phi2)
                );
            }
        }

        return {
            positions: new Float32Array(vertices),
            linePositions: new Float32Array(lines)
        };
    }, []);

    // Animate with math: Lissajous-style rotation + sine wave scale
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.sin(t * 0.4) * 0.5;
            meshRef.current.rotation.y = t * 0.3;
            meshRef.current.rotation.z = Math.cos(t * 0.25) * 0.3;
            const s = 1 + 0.06 * Math.sin(t * 1.5);
            meshRef.current.scale.setScalar(s);
        }
        if (linesRef.current) {
            linesRef.current.rotation.x = Math.sin(t * 0.4) * 0.5;
            linesRef.current.rotation.y = t * 0.3;
            linesRef.current.rotation.z = Math.cos(t * 0.25) * 0.3;
            const s = 1.01 + 0.06 * Math.sin(t * 1.5);
            linesRef.current.scale.setScalar(s);
        }
    });

    const geom = useMemo(() => {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        g.computeVertexNormals();
        return g;
    }, [positions]);

    const lineGeom = useMemo(() => {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
        return g;
    }, [linePositions]);

    return (
        <group>
            <mesh ref={meshRef} geometry={geom}>
                <MeshDistortMaterial
                    color="#FF9800"
                    speed={2}
                    distort={0.18}
                    radius={1}
                    roughness={0.15}
                    metalness={0.6}
                    emissive="#E65100"
                    emissiveIntensity={0.2}
                />
            </mesh>
            <lineSegments ref={linesRef} geometry={lineGeom}>
                <lineBasicMaterial color="#FFE0B2" transparent opacity={0.35} linewidth={1} />
            </lineSegments>
        </group>
    );
}

// ─── Orbital particles on Lissajous curves ──────────────────────────────────
function LissajousOrbit({ a = 3, b = 2, delta = Math.PI / 2, count = 5, radius = 2.2, color = '#FFB74D' }) {
    const points = useRef([]);
    const meshRefs = useRef([]);

    // Pre-generate offsets
    const offsets = useMemo(() =>
        Array.from({ length: count }, (_, i) => (i / count) * Math.PI * 2),
        [count]
    );

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        meshRefs.current.forEach((m, i) => {
            if (!m) return;
            const phase = t * 0.6 + offsets[i];
            const x = radius * Math.sin(a * phase + delta);
            const y = radius * Math.sin(b * phase);
            const z = radius * Math.cos(a * phase) * 0.5;
            m.position.set(x, y, z);
            m.scale.setScalar(0.8 + 0.2 * Math.sin(t * 2 + offsets[i]));
        });
    });

    return (
        <>
            {offsets.map((_, i) => (
                <mesh key={i} ref={el => meshRefs.current[i] = el}>
                    <sphereGeometry args={[0.08, 16, 16]} />
                    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
                </mesh>
            ))}
        </>
    );
}

// ─── Radial wave rings (sin wave torus stacked) ──────────────────────────────
function WaveRings({ count = 4 }) {
    const refs = useRef([]);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        refs.current.forEach((m, i) => {
            if (!m) return;
            const phase = i / count;
            m.rotation.x = Math.PI / 2 + Math.sin(t * 0.7 + phase * Math.PI) * 0.4;
            m.rotation.z = t * 0.15 + phase * Math.PI * 0.5;
            m.scale.setScalar(1 + 0.08 * Math.sin(t * 1.2 + phase * Math.PI * 2));
        });
    });

    const radii = useMemo(() =>
        Array.from({ length: count }, (_, i) => 1.6 + i * 0.35),
        [count]
    );

    return (
        <>
            {radii.map((r, i) => (
                <mesh key={i} ref={el => refs.current[i] = el}>
                    <torusGeometry args={[r, 0.018, 8, 80]} />
                    <meshStandardMaterial
                        color={i % 2 === 0 ? '#FF9800' : '#FFB74D'}
                        transparent
                        opacity={0.4 - i * 0.07}
                        emissive="#FF9800"
                        emissiveIntensity={0.3}
                    />
                </mesh>
            ))}
        </>
    );
}

// ─── Vertex shader wave sphere ───────────────────────────────────────────────
function WaveSphere() {
    const meshRef = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current) {
            if (meshRef.current.material.uniforms) {
                meshRef.current.material.uniforms.uTime.value = t;
            }
        }
    });

    const shaderMaterial = useMemo(() => new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: `
            uniform float uTime;
            varying vec3 vNormal;
            varying float vWave;
            void main() {
                vNormal = normal;
                float wave = sin(position.x * 4.0 + uTime * 2.0)
                           * cos(position.y * 4.0 + uTime * 1.5)
                           * sin(position.z * 3.0 + uTime * 1.0) * 0.12;
                vWave = wave;
                vec3 newPos = position + normal * wave;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
            }
        `,
        fragmentShader: `
            varying vec3 vNormal;
            varying float vWave;
            void main() {
                vec3 orange = vec3(1.0, 0.6, 0.0);
                vec3 deep   = vec3(0.9, 0.35, 0.0);
                float t = clamp(vWave * 8.0 + 0.5, 0.0, 1.0);
                vec3 col = mix(deep, orange, t);
                float fresnel = pow(1.0 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.5);
                col += vec3(1.0, 0.85, 0.5) * fresnel * 0.6;
                gl_FragColor = vec4(col, 0.15);
            }
        `,
        transparent: true,
        side: THREE.FrontSide,
    }), []);

    return (
        <mesh ref={meshRef} material={shaderMaterial}>
            <sphereGeometry args={[1.85, 64, 64]} />
        </mesh>
    );
}

// ─── Scene root ──────────────────────────────────────────────────────────────
function Scene() {
    const groupRef = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (groupRef.current) {
            // Gentle Lissajous drift of the whole scene
            groupRef.current.position.y = Math.sin(t * 0.5) * 0.12;
            groupRef.current.position.x = Math.sin(t * 0.3) * 0.06;
        }
    });

    return (
        <group ref={groupRef}>
            <WaveSphere />
            <SuperShape />
            <WaveRings count={4} />
            <LissajousOrbit a={3} b={2} delta={Math.PI / 4} count={6} radius={2.4} color="#FF9800" />
            <LissajousOrbit a={5} b={4} delta={Math.PI / 3} count={4} radius={2.0} color="#FFB74D" />
            <Sparkles count={60} size={3} scale={6} speed={0.4} color="#FFB74D" opacity={0.6} />
        </group>
    );
}

// ─── Main export ─────────────────────────────────────────────────────────────
const AnimalScene = ({ className }) => {
    return (
        <div className={className} style={{ minHeight: 480 }}>
            <Canvas
                camera={{ position: [0, 0, 5.5], fov: 42 }}
                style={{ background: 'transparent' }}
                dpr={[1, 2]}
            >
                <ambientLight intensity={0.6} />
                <directionalLight position={[5, 8, 5]} intensity={2} color="#FFFFFF" />
                <pointLight position={[0, 0, 4]} intensity={1.5} color="#FF9800" />
                <pointLight position={[-4, 3, -2]} intensity={0.8} color="#FFB74D" />
                <Scene />
            </Canvas>
        </div>
    );
};

export default AnimalScene;
