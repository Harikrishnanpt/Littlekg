import React, { useRef, useMemo, Suspense, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, ContactShadows, Environment, Center, Text, Sparkles } from '@react-three/drei';
import { PanelRightClose, PanelRight } from 'lucide-react';
import * as THREE from 'three';
import gsap from 'gsap';

const CuteFeatures = ({ id }) => {
    const featureType = (id.charCodeAt(0) || 0) % 5;
    
    switch(featureType) {
        case 0: // Crown
            return (
                <group position={[0, 2.2, 0.2]}>
                    <mesh position={[0, 0, 0]}><cylinderGeometry args={[0.4, 0.6, 0.6, 5]} /><meshStandardMaterial color="#ffd700" metalness={0.8} roughness={0.2} /></mesh>
                    <mesh position={[0, 0.4, 0]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color="#ff5252" /></mesh>
                </group>
            );
        case 1: // Party Hat
            return (
                <group position={[0.4, 2.0, 0]}>
                    <mesh position={[0, 0, 0]} rotation={[0, 0, -0.3]}><coneGeometry args={[0.5, 1.2, 16]} /><meshStandardMaterial color="#4caf50" /></mesh>
                    <mesh position={[0.2, 0.6, 0]}><sphereGeometry args={[0.15, 16, 16]} /><meshStandardMaterial color="#ffeb3b" /></mesh>
                </group>
            );
        case 2: // Balloons
            return (
                <group position={[1.5, 1.0, 0.2]}>
                    <mesh position={[0, 1.5, 0]}><sphereGeometry args={[0.4, 16, 16]} /><meshStandardMaterial color="#2196f3" /></mesh>
                    <mesh position={[-0.4, 1.2, -0.2]}><sphereGeometry args={[0.3, 16, 16]} /><meshStandardMaterial color="#f44336" /></mesh>
                    <mesh position={[0, 0.75, 0]}><cylinderGeometry args={[0.02, 0.02, 1.5]} /><meshStandardMaterial color="#fff" /></mesh>
                    <mesh position={[-0.2, 0.6, -0.1]} rotation={[0, 0, -0.2]}><cylinderGeometry args={[0.02, 0.02, 1.2]} /><meshStandardMaterial color="#fff" /></mesh>
                </group>
            );
        case 3: // Bowtie
            return (
                <group position={[0, -1.5, 0.4]}>
                    <mesh position={[-0.4, 0, 0]} rotation={[0, 0, 0.5]}><coneGeometry args={[0.3, 0.6, 4]} /><meshStandardMaterial color="#e91e63" /></mesh>
                    <mesh position={[0.4, 0, 0]} rotation={[0, 0, -0.5]}><coneGeometry args={[0.3, 0.6, 4]} /><meshStandardMaterial color="#e91e63" /></mesh>
                    <mesh position={[0, 0, 0]}><sphereGeometry args={[0.15, 16, 16]} /><meshStandardMaterial color="#fce4ec" /></mesh>
                </group>
            );
        case 4: // Tiny antenna
            return (
                <group position={[0, 2.0, 0.1]}>
                    <mesh position={[0, 0.4, 0]}><cylinderGeometry args={[0.05, 0.05, 0.8]} /><meshStandardMaterial color="#9c27b0" /></mesh>
                    <mesh position={[0, 0.9, 0]}><sphereGeometry args={[0.25, 16, 16]} /><meshStandardMaterial color="#00bcd4" /></mesh>
                </group>
            );
        default: return null;
    }
};

const DetailedRegionalLetterModel = ({ letter, color, examples }) => {
    const groupRef = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (groupRef.current) {
            groupRef.current.rotation.y = Math.sin(time) * 0.15;
            groupRef.current.rotation.x = Math.cos(time * 1.5) * 0.1;
        }
    });

    const handleClick = () => {
        gsap.to(groupRef.current.rotation, { y: groupRef.current.rotation.y - Math.PI * 2, duration: 1, ease: 'back.inOut(1.5)' });
    };

    const layers = 25;
    const depth = 0.6;
    const baseColor = useMemo(() => new THREE.Color(color), [color]);
    const darkColor = useMemo(() => baseColor.clone().lerp(new THREE.Color('#000000'), 0.5), [baseColor]);

    return (
        <Center position={[0, 0, 0]}>
            <group ref={groupRef}>
                {/* Faux 3D effect using stacked Text layers */}
                {Array.from({ length: layers }).map((_, i) => (
                    <Text
                        key={i}
                        position={[0, 0, -(i / layers) * depth]}
                        fontSize={3.2}
                        color={i === 0 ? baseColor : darkColor}
                        anchorX="center"
                        anchorY="middle"
                        onClick={i === 0 ? handleClick : undefined}
                        onPointerEnter={i === 0 ? () => (document.body.style.cursor = 'pointer') : undefined}
                        onPointerLeave={i === 0 ? () => (document.body.style.cursor = 'auto') : undefined}
                        outlineWidth={i === 0 ? 0.03 : 0}
                        outlineColor="#ffffff"
                        side={THREE.DoubleSide}
                    >
                        {letter}
                    </Text>
                ))}
                {/* Back face for perfect visibility from behind */}
                <Text
                    position={[0, 0, -depth]}
                    rotation={[0, Math.PI, 0]}
                    fontSize={3.2}
                    color={baseColor}
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.03}
                    outlineColor="#ffffff"
                    side={THREE.DoubleSide}
                >
                    {letter}
                </Text>
                
                <CuteFeatures id={letter} />
            </group>
            <Sparkles count={80} scale={6} size={4} speed={0.5} color={color} />
        </Center>
    );
};

const RegionalLetterWorld3D = ({ activeLetter, isFullscreen }) => {
    const [isPanelMinimized, setIsPanelMinimized] = useState(false);
    if (!activeLetter) return null;

    return (
        <div 
            className="w-full h-full relative rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl border-[16px] border-white/60 border-dashed transition-all duration-1000"
            style={{ 
                background: `linear-gradient(135deg, ${activeLetter.color || '#E11D48'}ee, ${activeLetter.color || '#E11D48'}99)` 
            }}
        >
            {/* Animated Background Graphics */}
            <div className="absolute inset-0 pointer-events-none z-50">
                <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="w-full h-20 drop-shadow-[0_10px_10px_rgba(0,0,0,0.2)]">
                    <path d="M -10 10 Q 250 80 500 20 T 1010 10" fill="none" stroke="#FFFFFF" strokeWidth="3" className="opacity-60" strokeLinecap="round" />
                    <polygon points="40,23 80,23 60,70" fill="#FDE047" />
                    <polygon points="120,33 160,33 140,80" fill="#F472B6" />
                    <polygon points="220,38 260,38 240,85" fill="#60A5FA" />
                    <polygon points="320,33 360,33 340,80" fill="#34D399" />
                    <polygon points="420,23 460,23 440,70" fill="#F87171" />
                    <polygon points="520,23 560,23 540,70" fill="#A78BFA" />
                    <polygon points="620,33 660,33 640,80" fill="#FDE047" />
                    <polygon points="720,38 760,38 740,85" fill="#F472B6" />
                    <polygon points="820,33 860,33 840,80" fill="#60A5FA" />
                    <polygon points="920,23 960,23 940,70" fill="#34D399" />
                </svg>
            </div>
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
                <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full mix-blend-overlay blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
                <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-white rounded-full mix-blend-overlay blur-3xl animate-pulse" style={{ animationDelay: '2s', animationDuration: '5s' }} />
                <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-yellow-200 rounded-full mix-blend-overlay blur-2xl animate-bounce" style={{ animationDuration: '8s' }} />
                
                {/* Subtle Floating Shapes SVG Background */}
                <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="pattern-circles" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                            <circle cx="20" cy="20" r="10" fill="#ffffff" />
                            <circle cx="70" cy="70" r="15" fill="#ffffff" />
                        </pattern>
                    </defs>
                    <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)" />
                </svg>
            </div>

            {/* 3D Canvas Area */}
            <div className="flex-1 relative min-h-[300px] z-10">
                <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 10], fov: 40 }}>
                    <Suspense fallback={null}>
                        <ambientLight intensity={0.8} />
                        <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={1.5} />
                        <pointLight position={[-10, -10, -10]} intensity={0.5} />
                        
                        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.8}>
                            <DetailedRegionalLetterModel 
                                letter={activeLetter.letterVal} 
                                color={activeLetter.color || '#E11D48'}
                                examples={activeLetter.examples} 
                            />
                        </Float>
                        
                        <ContactShadows position={[0, -3.5, 0]} opacity={0.5} scale={10} blur={2} far={4} />
                        <Environment preset="city" />
                        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
                    </Suspense>
                </Canvas>

                {/* Overlays */}
                <div className="absolute top-8 left-8 pointer-events-none z-20">
                    <div className="bg-white/90 backdrop-blur-md px-8 py-4 rounded-3xl border-2 border-white shadow-2xl">
                        <span className="text-sm font-black uppercase tracking-widest block mb-1" style={{ color: activeLetter.color || '#E11D48' }}>Discover</span>
                        <h2 className="text-4xl font-black text-slate-800">Letter {activeLetter.letterVal}</h2>
                    </div>
                </div>
            </div>

            {/* Content Details Panel */}
            <div 
                className={`bg-white flex flex-col justify-center border-t md:border-t-0 md:border-l transition-all duration-[600ms] ease-[cubic-bezier(0.87,0,0.13,1)] z-10 shadow-[-10px_0_30px_rgba(0,0,0,0.05)] overflow-hidden ${isPanelMinimized ? 'w-0 min-w-0 opacity-0 border-none' : 'md:w-[400px] min-w-[300px] opacity-100'}`}
                style={{ borderColor: activeLetter.color ? activeLetter.color + '40' : '#ffe4e6' }}
            >
                <div className="p-8 md:p-12 w-[300px] md:w-[400px] flex flex-col justify-center min-h-full">
                    <div className="w-16 h-16 rounded-3xl flex items-center justify-center mb-6" style={{ backgroundColor: activeLetter.color ? activeLetter.color + '20' : '#ffe4e6', color: activeLetter.color || '#E11D48' }}>
                        <span className="material-symbols-outlined text-3xl font-black">translate</span>
                    </div>
                    <h3 className="text-4xl font-black font-headline text-slate-800 mb-4 tracking-tight">{activeLetter.title}</h3>
                    <p className="text-slate-500 font-medium text-lg leading-relaxed mb-8 whitespace-normal overflow-hidden text-clip">
                        {activeLetter.details}
                    </p>
                    <div className="rounded-3xl p-6 border relative overflow-hidden" style={{ backgroundColor: activeLetter.color ? activeLetter.color + '10' : '#fff1f2', borderColor: activeLetter.color ? activeLetter.color + '30' : '#ffe4e6' }}>
                        <div className="absolute top-0 right-0 p-4 opacity-10" style={{ color: activeLetter.color || '#E11D48' }}>
                            <span className="material-symbols-outlined text-6xl">campaign</span>
                        </div>
                        <span className="font-bold text-sm uppercase tracking-widest block mb-2 relative z-10" style={{ color: activeLetter.color || '#E11D48' }}>Sounds Like!</span>
                        <p className="text-slate-800 font-black text-xl relative z-10 whitespace-nowrap">
                            {activeLetter.examples}
                        </p>
                    </div>
                </div>
            </div>

            {/* Fullscreen Minimize Toggle - Only visible when in browser Fullscreen mode */}
            {isFullscreen && (
                <button 
                    onClick={() => setIsPanelMinimized(!isPanelMinimized)}
                    className={`absolute top-6 right-24 z-[100] w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center transition-all bg-white/80 hover:bg-white backdrop-blur-lg border border-slate-200 text-slate-700 hover:text-primary ${isPanelMinimized ? 'scale-95' : 'scale-100 hover:scale-105'}`}
                    title={isPanelMinimized ? "Show Info Panel" : "Hide Info Panel"}
                >
                    {isPanelMinimized ? <PanelRight size={24} /> : <PanelRightClose size={24} />}
                </button>
            )}
        </div>
    );
};

export default RegionalLetterWorld3D;
