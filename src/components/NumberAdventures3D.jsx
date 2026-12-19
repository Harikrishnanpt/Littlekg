import React, { useRef, useState, useMemo, Suspense, Fragment } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
    OrbitControls, 
    Environment, 
    Float, 
    ContactShadows, 
    Html, 
    PerspectiveCamera,
    Text,
    Center,
    RoundedBox
} from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';

// --- Animal Number Parts ---

const NumberModel = ({ number, color, position, onClick }) => {
    const groupRef = useRef();
    const [hovered, setHovered] = useState(false);

    // Personality animation
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (groupRef.current && !hovered) {
            groupRef.current.rotation.y = Math.sin(t * 1.5) * 0.1;
        }
    });

    const handleEnter = () => {
        setHovered(true);
        document.body.style.cursor = 'pointer';
        gsap.to(groupRef.current.scale, { x: 1.15, y: 1.15, z: 1.15, duration: 0.3, ease: 'back.out(2)' });
    };

    const handleLeave = () => {
        setHovered(false);
        document.body.style.cursor = 'auto';
        gsap.to(groupRef.current.scale, { x: 1, y: 1, z: 1, duration: 0.3 });
    };

    const handleClick = () => {
        gsap.to(groupRef.current.rotation, { y: Math.PI * 2, duration: 0.8, ease: 'power2.inOut' });
        onClick && onClick(number);
    };

    const mat = useMemo(() => new THREE.MeshStandardMaterial({ 
        color, 
        roughness: 0.3, 
        metalness: 0.1
    }), [color]);

    const featureMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#ffffff' }), []);
    const darkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#333' }), []);

    // Individual Animal Features
    const renderFeatures = () => {
        switch (number) {
            case 1: // Giraffe
                return (
                    <group position={[0.2, 0.4, 0.1]}>
                        <mesh material={mat} position={[0, 0.2, 0]}><sphereGeometry args={[0.15, 16, 16]} /></mesh>
                        <mesh material={darkMat} position={[0.08, 0.25, 0.1]}><sphereGeometry args={[0.03, 8, 8]} /></mesh>
                        <mesh material={darkMat} position={[-0.08, 0.25, 0.1]}><sphereGeometry args={[0.03, 8, 8]} /></mesh>
                    </group>
                );
            case 2: // Rooster
                return (
                    <group position={[0.1, 0.3, 0.1]}>
                        <mesh position={[0, 0.15, 0]} rotation={[0, 0, 0.5]}><coneGeometry args={[0.08, 0.2, 4]} /><meshStandardMaterial color="#ef5350" /></mesh>
                        <mesh position={[0.15, 0.1, 0]}><sphereGeometry args={[0.05, 16, 16]} /><meshStandardMaterial color="#fdd835" /></mesh>
                    </group>
                );
            case 3: // Bunny
                return (
                    <group position={[0, 0.4, 0.1]}>
                        <mesh position={[-0.1, 0.2, 0]} rotation={[0, 0, 0.2]}><capsuleGeometry args={[0.05, 0.2, 4, 8]} /><meshStandardMaterial color="#f8bbd0" /></mesh>
                        <mesh position={[0.1, 0.2, 0]} rotation={[0, 0, -0.2]}><capsuleGeometry args={[0.05, 0.2, 4, 8]} /><meshStandardMaterial color="#f8bbd0" /></mesh>
                    </group>
                );
            case 4: // Fox with Crown
                return (
                    <group position={[0.15, 0.35, 0.1]}>
                        <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.08, 0.1, 0.1, 5]} /><meshStandardMaterial color="#ffd700" metalness={0.8} roughness={0.2} /></mesh>
                    </group>
                );
            case 5: // Duck with Hat
                return (
                    <group position={[0.2, 0.3, 0.1]}>
                        <mesh position={[0, 0.1, 0]}><sphereGeometry args={[0.12, 16, 16]} /><meshStandardMaterial color="#fb8c00" /></mesh>
                        <mesh position={[0, 0.25, 0]}><cylinderGeometry args={[0.1, 0.1, 0.1]} /><meshStandardMaterial color="#0288d1" /></mesh>
                    </group>
                );
            case 6: // Snake with Crown
                return (
                    <group position={[0.2, 0.3, 0.1]}>
                        <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.08, 0.1, 0.1, 5]} /><meshStandardMaterial color="#ffd700" /></mesh>
                        <mesh position={[0.1, 0, 0]} rotation={[0, 0, -1]}><boxGeometry args={[0.02, 0.15, 0.02]} /><meshStandardMaterial color="#ff5252" /></mesh>
                    </group>
                );
            case 7: // Crocodile with Balloons
                return (
                    <group position={[0.4, 0.1, 0.1]}>
                        <mesh position={[-0.2, 0, 0.2]}><sphereGeometry args={[0.15, 16, 16]} /><meshStandardMaterial color="#f44336" /></mesh>
                        <mesh position={[-0.35, -0.1, 0.2]}><sphereGeometry args={[0.12, 16, 16]} /><meshStandardMaterial color="#4caf50" /></mesh>
                    </group>
                );
            case 8: // Cat with Bowtie & Blower
                return (
                    <group position={[0, 0.4, 0.1]}>
                        <mesh position={[0.2, -0.1, 0]} rotation={[0, 0, 1.2]}><cylinderGeometry args={[0.02, 0.02, 0.2]} /><meshStandardMaterial color="#4caf50" /></mesh>
                        <mesh position={[0, -0.3, 0.1]}><boxGeometry args={[0.15, 0.08, 0.05]} /><meshStandardMaterial color="#333" /></mesh>
                    </group>
                );
            case 9: // Monkey with Fez
                return (
                    <group position={[0, 0.25, 0.1]}>
                        <mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.08, 0.12, 0.15]} /><meshStandardMaterial color="#d32f2f" /></mesh>
                    </group>
                );
            default: return null;
        }
    };

    return (
        <group ref={groupRef} position={position}>
            <Center top>
                {/* 3D Number Base */}
                <Text
                    fontSize={1.2}
                    color={color}
                    font="https://fonts.gstatic.com/s/fredokaone/v8/k3kUo8ot9OPOocTRtmOt9In96ms2.woff"
                    onClick={handleClick}
                    onPointerEnter={handleEnter}
                    onPointerLeave={handleLeave}
                    anchorX="center"
                    anchorY="middle"
                >
                    {number}
                    <meshStandardMaterial {...mat} />
                </Text>
                
                {/* Animal Features */}
                {renderFeatures()}
            </Center>
            
            {/* Ground indicator */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
                <circleGeometry args={[0.6, 32]} />
                <meshStandardMaterial color={color} transparent opacity={hovered ? 0.3 : 0.1} />
            </mesh>
        </group>
    );
};

/* ═══ MAIN SCENE ═══ */
const NumberAdventures3D = () => {
    const [selectedNumber, setSelectedNumber] = useState(null);

    const data = [
        { n: 1, color: '#a1887f' }, // Giraffe
        { n: 2, color: '#81c784' }, // Rooster
        { n: 3, color: '#f06292' }, // Bunny
        { n: 4, color: '#ff8a65' }, // Fox
        { n: 5, color: '#ffd54f' }, // Duck
        { n: 6, color: '#4db6ac' }, // Snake
        { n: 7, color: '#4fc3f7' }, // Crocodile
        { n: 8, color: '#ffb74d' }, // Cat
        { n: 9, color: '#8d6e63' }, // Monkey
    ];

    const handleNumberClick = (n) => {
        setSelectedNumber(n);
    };

    return (
        <div className="w-full h-full min-h-[600px] relative bg-gradient-to-br from-orange-50 to-white rounded-[3rem] overflow-hidden">
            <Canvas dpr={[1, 2]}>
                <Suspense fallback={<Html center><div className="text-primary font-black animate-pulse">Entering Adventure...</div></Html>}>
                    <PerspectiveCamera makeDefault position={[0, 6, 10]} fov={35} />
                    
                    <ambientLight intensity={1.0} />
                    <pointLight position={[10, 10, 10]} intensity={1.5} />
                    <directionalLight position={[-5, 5, 5]} intensity={1} color="#ffffff" />
                    
                    {/* Floor Area */}
                    <group position={[0, 0, 0]}>
                        <RoundedBox args={[12, 0.2, 8]} radius={0.1}>
                            <meshStandardMaterial color="#f1f5f9" />
                        </RoundedBox>
                        
                        {/* Interactive Grid */}
                        <Center top>
                            <group position={[0, 0.1, 0]}>
                                {data.map((item, i) => (
                                    <NumberModel 
                                        key={item.n}
                                        number={item.n}
                                        color={item.color}
                                        position={[(i % 3 - 1) * 2.5, 0, (Math.floor(i / 3) - 1) * 2]}
                                        onClick={handleNumberClick}
                                    />
                                ))}
                            </group>
                        </Center>
                    </group>

                    <OrbitControls 
                        enablePan={false} 
                        minPolarAngle={Math.PI / 10} 
                        maxPolarAngle={Math.PI / 2.5}
                        minDistance={8}
                        maxDistance={15}
                        target={[0, 0, 0]}
                    />
                </Suspense>
            </Canvas>

            {/* UI UI Overlay */}
            <div className="absolute top-8 left-8 pointer-events-none">
                <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white/80 backdrop-blur-md px-10 py-6 rounded-[2.5rem] border border-white shadow-2xl"
                >
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary block mb-1">Number Adventures</span>
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight leading-none">The Animal Gallery</h2>
                </motion.div>
            </div>

            <AnimatePresence>
                {selectedNumber && (
                    <motion.div 
                        key="selected-info"
                        initial={{ opacity: 0, scale: 0.5, y: 100 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.5, y: 100 }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                        <div className="bg-white/90 backdrop-blur-2xl p-16 rounded-[4rem] shadow-2xl border-4 border-primary/20 text-center pointer-events-auto max-w-sm">
                            <span className="text-8xl block mb-6 animate-bounce">
                                {selectedNumber}
                            </span>
                            <h3 className="text-4xl font-black text-slate-800 mb-2">Great Discovery!</h3>
                            <p className="text-slate-500 font-bold mb-8 italic">That is number {selectedNumber}.</p>
                            <button 
                                onClick={() => setSelectedNumber(null)}
                                className="bg-primary text-white w-full py-4 rounded-full font-black shadow-lg hover:scale-105 active:scale-95 transition-all"
                            >
                                Nice!
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {!selectedNumber && (
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none bg-slate-900/80 backdrop-blur-xl px-8 py-3 rounded-full border border-white/10 text-white shadow-2xl">
                    <p className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                        <span className="text-primary italic">Adventure Tip:</span> Tap any animal to see the number!
                    </p>
                </div>
            )}
        </div>
    );
};

export default NumberAdventures3D;
