import React, { useRef, useState, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, ContactShadows, Environment, Center, Text3D, Sparkles } from '@react-three/drei';
import { PanelRightClose, PanelRight } from 'lucide-react';
import * as THREE from 'three';
import gsap from 'gsap';

const DetailedNumberModel = ({ activeNumber }) => {
    const groupRef = useRef();
    const isMath = activeNumber.isMath;
    const value = activeNumber.numberVal;
    const color = activeNumber.color || '#F59E0B';

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (groupRef.current) {
            groupRef.current.rotation.y = Math.sin(time) * 0.2;
            groupRef.current.rotation.x = Math.sin(time * 1.5) * 0.1;
        }
    });

    const mat = useMemo(() => new THREE.MeshStandardMaterial({ 
        color, 
        roughness: 0.3, 
        metalness: 0.4
    }), [color]);

    const darkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#333' }), []);

    // Animal Features logic ported directly but attached dynamically
    const renderFeatures = () => {
        if (isMath) return null; // No animals on math operators
        
        switch (parseInt(value)) {
            case 0:
                return ( // A cute halo for 0
                    <group position={[0.7, 4.2, 0.2]}>
                        <mesh rotation={[Math.PI/2, 0, 0]}><torusGeometry args={[0.4, 0.05, 16, 32]} /><meshStandardMaterial color="#FFD700" /></mesh>
                    </group>
                );
            case 1: // Giraffe
                return (
                    <group position={[0.5, 4.0, 0.2]}>
                        <mesh material={mat} position={[0, 0.5, 0]}><sphereGeometry args={[0.3, 16, 16]} /></mesh>
                        <mesh material={darkMat} position={[0.15, 0.6, 0.2]}><sphereGeometry args={[0.08, 8, 8]} /></mesh>
                        <mesh material={darkMat} position={[-0.15, 0.6, 0.2]}><sphereGeometry args={[0.08, 8, 8]} /></mesh>
                    </group>
                );
            case 2: // Rooster
                return (
                    <group position={[0.5, 3.5, 0.2]}>
                        <mesh position={[0, 0.4, 0]} rotation={[0, 0, 0.5]}><coneGeometry args={[0.15, 0.4, 4]} /><meshStandardMaterial color="#ef5350" /></mesh>
                        <mesh position={[0.3, 0.25, 0]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color="#fdd835" /></mesh>
                    </group>
                );
            case 3: // Bunny
                return (
                    <group position={[0.2, 3.8, 0.2]}>
                        <mesh position={[-0.2, 0.4, 0]} rotation={[0, 0, 0.2]}><capsuleGeometry args={[0.1, 0.5, 4, 8]} /><meshStandardMaterial color="#f8bbd0" /></mesh>
                        <mesh position={[0.2, 0.4, 0]} rotation={[0, 0, -0.2]}><capsuleGeometry args={[0.1, 0.5, 4, 8]} /><meshStandardMaterial color="#f8bbd0" /></mesh>
                    </group>
                );
            case 4: // Fox with Crown
                return (
                    <group position={[0.5, 3.5, 0.2]}>
                        <mesh position={[0, 0.4, 0]}><cylinderGeometry args={[0.15, 0.2, 0.2, 5]} /><meshStandardMaterial color="#ffd700" metalness={0.8} roughness={0.2} /></mesh>
                    </group>
                );
            case 5: // Duck with Hat
                return (
                    <group position={[0.4, 3.5, 0.2]}>
                        <mesh position={[0, 0.2, 0]}><sphereGeometry args={[0.25, 16, 16]} /><meshStandardMaterial color="#fb8c00" /></mesh>
                        <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.2, 0.2, 0.2]} /><meshStandardMaterial color="#0288d1" /></mesh>
                    </group>
                );
            case 6: // Snake with Crown
                return (
                    <group position={[0.4, 3.5, 0.2]}>
                        <mesh position={[0, 0.4, 0]}><cylinderGeometry args={[0.15, 0.2, 0.2, 5]} /><meshStandardMaterial color="#ffd700" /></mesh>
                        <mesh position={[0.2, 0, 0]} rotation={[0, 0, -1]}><boxGeometry args={[0.04, 0.3, 0.04]} /><meshStandardMaterial color="#ff5252" /></mesh>
                    </group>
                );
            case 7: // Crocodile with Balloons
                return (
                    <group position={[1.4, 3.0, 0.2]}>
                        <mesh position={[-0.4, 0, 0.4]}><sphereGeometry args={[0.3, 16, 16]} /><meshStandardMaterial color="#f44336" /></mesh>
                        <mesh position={[-0.7, -0.2, 0.4]}><sphereGeometry args={[0.25, 16, 16]} /><meshStandardMaterial color="#4caf50" /></mesh>
                    </group>
                );
            case 8: // Cat with Bowtie & Blower
                return (
                    <group position={[0.2, 3.8, 0.2]}>
                        <mesh position={[0.4, -0.2, 0]} rotation={[0, 0, 1.2]}><cylinderGeometry args={[0.04, 0.04, 0.4]} /><meshStandardMaterial color="#4caf50" /></mesh>
                        <mesh position={[0, -0.6, 0.2]}><boxGeometry args={[0.3, 0.15, 0.1]} /><meshStandardMaterial color="#333" /></mesh>
                    </group>
                );
            case 9: // Monkey with Fez
                return (
                    <group position={[0.5, 3.5, 0.2]}>
                        <mesh position={[0, 0.6, 0]}><cylinderGeometry args={[0.15, 0.25, 0.3]} /><meshStandardMaterial color="#d32f2f" /></mesh>
                    </group>
                );
            default: return null;
        }
    };

    const getEquationData = () => {
        switch (value) {
            case '+': return { chars: ['1', '+', '2', '=', '3'], colors: ['#EF4444', color, '#10B981', '#9ca3af', '#3B82F6'] };
            case '-': return { chars: ['3', '-', '1', '=', '2'], colors: ['#F59E0B', color, '#EF4444', '#9ca3af', '#10B981'] };
            case '×': return { chars: ['2', '×', '2', '=', '4'], colors: ['#10B981', color, '#10B981', '#9ca3af', '#8B5CF6'] };
            case '÷': return { chars: ['4', '÷', '2', '=', '2'], colors: ['#8B5CF6', color, '#F59E0B', '#9ca3af', '#EF4444'] };
            default: return { chars: ['1', '+', '1', '=', '2'], colors: ['#EF4444', color, '#10B981', '#9ca3af', '#3B82F6'] };
        }
    };

    const handleClick = () => {
        gsap.to(groupRef.current.rotation, { y: groupRef.current.rotation.y + Math.PI * 2, duration: 1, ease: 'back.inOut(1.5)' });
    };

    return (
        <Center position={[0, -0.8, 0]}>
            {isMath ? (
                <group ref={groupRef} onClick={handleClick}>
                    <Center>
                        <group>
                            {getEquationData().chars.map((char, index) => {
                                const m = new THREE.MeshStandardMaterial({ 
                                    color: getEquationData().colors[index], 
                                    roughness: 0.2, 
                                    metalness: 0.6 
                                });
                                return (
                                    <Center key={index} position={[index * 2.5 - (getEquationData().chars.length * 1.25) + 1.25, 0, 0]}>
                                        <Text3D
                                            font="/fonts/helvetiker_bold.typeface.json"
                                            size={2.5}
                                            height={0.4}
                                            curveSegments={12}
                                            bevelEnabled
                                            bevelThickness={0.05}
                                            bevelSize={0.02}
                                        >
                                            {char}
                                            <meshStandardMaterial color={getEquationData().colors[index]} roughness={0.2} metalness={0.6} />
                                        </Text3D>
                                    </Center>
                                );
                            })}
                        </group>
                    </Center>
                </group>
            ) : (
                <group ref={groupRef}>
                    <Center>
                        <group>
                            <Center>
                                <Text3D
                                    font="/fonts/helvetiker_bold.typeface.json"
                                    size={4}
                                    height={0.5}
                                    curveSegments={12}
                                    bevelEnabled
                                    bevelThickness={0.05}
                                    bevelSize={0.02}
                                    onClick={handleClick}
                                    onPointerEnter={() => (document.body.style.cursor = 'pointer')}
                                    onPointerLeave={() => (document.body.style.cursor = 'auto')}
                                >
                                    {value}
                                    <meshStandardMaterial color={color} roughness={0.2} metalness={0.6} />
                                </Text3D>
                            </Center>
                            {renderFeatures()}
                        </group>
                    </Center>
                    

                </group>
            )}
            
            <Sparkles count={isMath ? 150 : 50} scale={isMath ? 15 : 6} size={isMath ? 8 : 4} speed={0.4} color={color} />
        </Center>
    );
};

const NumberWorld3D = ({ activeNumber, isFullscreen }) => {
    const [isPanelMinimized, setIsPanelMinimized] = useState(false);
    if (!activeNumber) return null;

    const isMath = activeNumber.isMath;
    const color = activeNumber.color || '#F59E0B';

    return (
        <div 
            className="w-full h-full relative rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl border-[16px] border-white/60 border-dashed transition-all duration-1000"
            style={{ 
                background: `linear-gradient(135deg, ${color}dd, ${color}88)` 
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
                        <pattern id="pattern-circles-num" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                            <rect x="20" y="20" width="15" height="15" rx="4" fill="#ffffff" />
                            <circle cx="70" cy="70" r="12" fill="#ffffff" />
                        </pattern>
                    </defs>
                    <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles-num)" />
                </svg>
            </div>

            {/* 3D Canvas Area */}
            <div className="flex-1 relative min-h-[300px] z-10">
                <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 10], fov: 40 }}>
                    <Suspense fallback={null}>
                        <ambientLight intensity={0.8} />
                        <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={1.5} />
                        <pointLight position={[-10, -10, -10]} intensity={0.5} />
                        
                        <Float speed={isMath ? 3 : 2} rotationIntensity={0.2} floatIntensity={0.8}>
                            <DetailedNumberModel activeNumber={activeNumber} />
                        </Float>
                        
                        <ContactShadows position={[0, -3.5, 0]} opacity={0.5} scale={10} blur={2} far={4} />
                        <Environment preset="city" />
                        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
                    </Suspense>
                </Canvas>

                {/* Overlays */}
                <div className="absolute top-8 left-8 pointer-events-none z-20">
                    <div className="bg-white/90 backdrop-blur-md px-8 py-4 rounded-3xl border-2 border-white shadow-2xl">
                        <span className="text-sm font-black uppercase tracking-widest block mb-1" style={{ color }}>{isMath ? 'Learn Math' : 'Count With Me'}</span>
                        <h2 className="text-4xl font-black text-slate-800">{activeNumber.title}</h2>
                    </div>
                </div>
            </div>



            {/* Content Details Panel */}
            <div 
                className={`bg-white flex flex-col justify-center border-t md:border-t-0 md:border-l transition-all duration-[600ms] ease-[cubic-bezier(0.87,0,0.13,1)] z-10 shadow-[-10px_0_30px_rgba(0,0,0,0.05)] overflow-hidden ${isPanelMinimized ? 'w-0 min-w-0 opacity-0 border-none' : 'md:w-[400px] min-w-[300px] opacity-100'}`}
                style={{ borderColor: activeNumber.color ? activeNumber.color + '40' : '#ffedd5' }}
            >
                <div className="p-8 md:p-12 w-[300px] md:w-[400px] flex flex-col justify-center min-h-full">
                    <div className="w-16 h-16 rounded-3xl flex items-center justify-center mb-6" style={{ backgroundColor: activeNumber.color ? activeNumber.color + '20' : '#ffedd5', color: activeNumber.color || '#F59E0B' }}>
                        <span className="material-symbols-outlined text-3xl font-black">{isMath ? 'calculate' : 'tag'}</span>
                    </div>
                    <h3 className="text-4xl font-black font-headline text-slate-800 mb-4 tracking-tight">
                        {activeNumber.title}
                    </h3>
                    <p className="text-slate-500 font-medium text-lg leading-relaxed mb-8 whitespace-normal overflow-hidden text-clip">
                        {activeNumber.details}
                    </p>
                    <div className="rounded-3xl p-6 border relative overflow-hidden" style={{ backgroundColor: activeNumber.color ? activeNumber.color + '10' : '#fff7ed', borderColor: activeNumber.color ? activeNumber.color + '30' : '#ffedd5' }}>
                        <div className="absolute top-0 right-0 p-4 opacity-10" style={{ color: activeNumber.color || '#F59E0B' }}>
                            <span className="material-symbols-outlined text-6xl">
                                {isMath ? 'functions' : 'stars'}
                            </span>
                        </div>
                        <span className="font-bold text-sm uppercase tracking-widest block mb-2 relative z-10" style={{ color: activeNumber.color || '#F59E0B' }}>
                            {isMath ? 'How It Works!' : 'Count It Out!'}
                        </span>
                        <p className={`font-black relative z-10 whitespace-nowrap ${isMath ? 'text-2xl text-emerald-600' : 'text-xl text-slate-800'}`}>
                            {activeNumber.examples.split(',')[0].trim()}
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

export default NumberWorld3D;
