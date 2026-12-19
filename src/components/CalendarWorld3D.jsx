import React, { useRef, useMemo, Suspense, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, ContactShadows, Environment, Center, Text3D, Sparkles, Stars, MeshDistortMaterial, RoundedBox } from '@react-three/drei';
import { PanelRightClose, PanelRight } from 'lucide-react';
import * as THREE from 'three';
import gsap from 'gsap';

// --- Specialized 3D Sub-Components for Festivals ---

// 1. Onam: Pookalam (Flower Carpet) & Snake Boat
const OnamScene = ({ colorValue }) => {
    return (
        <group position={[0, -2, 0]}>
            {/* Pookalam - Circular Flower Carpet */}
            <group rotation={[-Math.PI / 2, 0, 0]}>
                {[1, 0.8, 0.6, 0.4].map((scale, i) => (
                    <mesh key={i} position={[0, 0, i * 0.05]}>
                        <ringGeometry args={[0, scale * 3, 32]} />
                        <meshStandardMaterial 
                            color={['#F59E0B', '#EF4444', '#FCD34D', '#10B981'][i]} 
                            roughness={0.8}
                        />
                    </mesh>
                ))}
            </group>

            {/* Simple Snake Boat Representation */}
            <Float speed={3} rotationIntensity={0.5} floatIntensity={1}>
                <mesh position={[0, 0.5, 2]}>
                    <capsuleGeometry args={[0.2, 4, 4, 8]} rotation={[0, 0, Math.PI / 2]} />
                    <meshStandardMaterial color="#451a03" />
                </mesh>
            </Float>
            <Sparkles count={50} scale={6} size={2} color="#F59E0B" />
        </group>
    );
};

// 2. Vishu: Golden Flowers (Konnabook) & Lamp
const VishuScene = () => {
    return (
        <group position={[0, -1, 0]}>
            {/* Nilavilakku (Lamp) */}
            <mesh position={[0, -1, 0]}>
                <cylinderGeometry args={[0.4, 0.6, 2, 16]} />
                <meshStandardMaterial color="#FACC15" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.1, 0]}>
                <coneGeometry args={[0.1, 0.3, 16]} />
                <meshStandardMaterial color="#ea580c" emissive="#ea580c" emissiveIntensity={2} />
            </mesh>
            <pointLight position={[0, 0.2, 0]} intensity={2} color="#fbbf24" />
            
            {/* Golden Particles for Kani */}
            <Sparkles count={100} scale={[4, 4, 4]} size={5} speed={0.2} color="#FACC15" />
        </group>
    );
};

// 3. Diwali: Diyas
const DiwaliScene = () => {
    return (
        <group position={[0, -1.5, 0]}>
            {[-2, 0, 2].map((x, i) => (
                <group key={i} position={[x, 0, 0]}>
                    <mesh rotation={[Math.PI, 0, 0]}>
                        <coneGeometry args={[0.5, 0.4, 16]} />
                        <meshStandardMaterial color="#92400e" />
                    </mesh>
                    <mesh position={[0, 0.3, 0]}>
                        <sphereGeometry args={[0.1, 16, 16]} />
                        <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={2} />
                    </mesh>
                    <pointLight position={[0, 0.4, 0]} intensity={1} color="#f97316" />
                </group>
            ))}
            <Sparkles count={60} scale={5} size={3} color="#FB923C" />
        </group>
    );
};

// 4. Christmas: Tree
const ChristmasScene = () => {
    return (
        <group position={[0, -2, 0]}>
            {[2, 1.4, 0.8].map((y, i) => (
                <mesh key={i} position={[0, i * 1, 0]}>
                    <coneGeometry args={[1.5 - i * 0.4, 1.5, 8]} />
                    <meshStandardMaterial color="#166534" />
                </mesh>
            ))}
            {/* Tree trunk */}
            <mesh position={[0, -0.5, 0]}>
                <cylinderGeometry args={[0.2, 0.2, 1, 8]} />
                <meshStandardMaterial color="#451a03" />
            </mesh>
            <Sparkles count={40} scale={3} size={2} color="#ffffff" />
        </group>
    );
};

// --- Main Model Component ---
const DetailedCalendarModel = ({ activeCal }) => {
    const groupRef = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (groupRef.current) {
            groupRef.current.rotation.y = Math.sin(time * 0.5) * 0.1;
        }
    });

    const isMonth = activeCal.calendarType === 'month';
    const isDay = activeCal.calendarType === 'day';
    const isFestival = activeCal.calendarType === 'festival';

    const mat = useMemo(() => new THREE.MeshStandardMaterial({ 
        color: activeCal.colorValue || '#EF4444', 
        roughness: 0.1, 
        metalness: 0.6,
    }), [activeCal.colorValue]);

    return (
        <group ref={groupRef}>
            <Center position={[0, isFestival ? 1.5 : 0, 0]}>
                <Text3D
                    font="https://cdn.jsdelivr.net/npm/three/examples/fonts/helvetiker_bold.typeface.json"
                    size={isMonth ? 1.8 : 2.5}
                    height={0.5}
                    curveSegments={12}
                    bevelEnabled
                    bevelThickness={0.06}
                    bevelSize={0.03}
                    bevelOffset={0}
                    bevelSegments={5}
                >
                    {activeCal.title}
                    <meshStandardMaterial {...mat} />
                </Text3D>
            </Center>

            {/* Contextual Visualizations */}
            {isFestival && (
                <group>
                    {activeCal.festivalType === 'onam' && <OnamScene colorValue={activeCal.colorValue} />}
                    {activeCal.festivalType === 'vishu' && <VishuScene />}
                    {activeCal.festivalType === 'diwali' && <DiwaliScene />}
                    {activeCal.festivalType === 'christmas' && <ChristmasScene />}
                    {activeCal.festivalType === 'eid' && (
                        <group position={[0, -1, 0]}>
                            <mesh rotation={[0, 0, Math.PI / 4]}>
                                <torusGeometry args={[1.5, 0.2, 16, 32, Math.PI]} />
                                <meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={0.5} />
                            </mesh>
                            <Sparkles count={50} scale={5} size={2} color="#10B981" />
                        </group>
                    )}
                </group>
            )}

            {/* Background effects for months */}
            {isMonth && (
                <group>
                    {[0, 1, 11].includes(activeCal.monthIndex) && <Sparkles count={100} scale={10} size={4} color="#ffffff" />} {/* Winter */}
                    {[2, 3, 4].includes(activeCal.monthIndex) && <Sparkles count={100} scale={10} size={3} color="#4ADE80" />} {/* Spring */}
                    {[5, 6, 7].includes(activeCal.monthIndex) && <Sparkles count={100} scale={10} size={5} color="#FACC15" />} {/* Summer */}
                    {[8, 9, 10].includes(activeCal.monthIndex) && <Sparkles count={100} scale={10} size={3} color="#FB923C" />} {/* Autumn */}
                </group>
            )}
        </group>
    );
};

const CalendarWorld3D = ({ activeCal, isFullscreen }) => {
    const [isPanelMinimized, setIsPanelMinimized] = useState(false);
    
    if (!activeCal) return null;

    const getIcon = () => {
        if (activeCal.calendarType === 'month') return 'calendar_today';
        if (activeCal.calendarType === 'day') return 'event';
        return 'stars';
    };

    return (
        <div 
            className="w-full h-full relative rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl border-[16px] border-white/60 border-dashed transition-all duration-1000"
            style={{ 
                background: `linear-gradient(135deg, ${activeCal.colorValue}dd, ${activeCal.colorValue}88)` 
            }}
        >
            {/* Animated Background Graphics */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
                <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full mix-blend-overlay blur-3xl animate-pulse" />
                <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-white rounded-full mix-blend-overlay blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
                
                {/* Subtle Floating Shapes SVG Background */}
                <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="pattern-calendar" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                            <rect x="10" y="10" width="10" height="10" fill="#ffffff" />
                            <circle cx="70" cy="70" r="5" fill="#ffffff" />
                        </pattern>
                    </defs>
                    <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-calendar)" />
                </svg>
            </div>

            {/* 3D Canvas Area */}
            <div className="flex-1 relative min-h-[300px] z-10 bg-black/5">
                <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 10], fov: 45 }}>
                    <Suspense fallback={null}>
                        <ambientLight intensity={0.8} />
                        <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={1.5} />
                        <pointLight position={[-10, -10, -10]} intensity={0.5} />
                        
                        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.8}>
                            <DetailedCalendarModel activeCal={activeCal} />
                        </Float>
                        
                        <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={12} blur={2.5} far={4} />
                        <Environment preset="city" />
                        <OrbitControls enableZoom={false} enablePan={false} autoRotate={activeCal.calendarType !== 'festival'} autoRotateSpeed={0.5} />
                        {activeCal.calendarType === 'month' && <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />}
                    </Suspense>
                </Canvas>

                {/* Overlays */}
                <div className="absolute top-8 left-8 pointer-events-none z-20">
                    <div className="bg-white/90 backdrop-blur-md px-8 py-4 rounded-3xl border-2 border-white shadow-2xl">
                        <span className="text-sm font-black uppercase tracking-widest block mb-1" style={{ color: activeCal.colorValue }}>{activeCal.calendarType} Universe</span>
                        <h2 className="text-4xl font-black text-slate-800">{activeCal.title}</h2>
                    </div>
                </div>
            </div>

            {/* Content Details Panel */}
            <div 
                className={`bg-white flex flex-col justify-center border-t md:border-t-0 md:border-l transition-all duration-[600ms] ease-[cubic-bezier(0.87,0,0.13,1)] z-10 shadow-[-10px_0_30px_rgba(0,0,0,0.05)] overflow-hidden ${isPanelMinimized ? 'w-0 min-w-0 opacity-0 border-none' : 'md:w-[400px] min-w-[300px] opacity-100'}`}
                style={{ borderColor: activeCal.colorValue + '40' }}
            >
                <div className="p-8 md:p-12 w-[300px] md:w-[400px] flex flex-col justify-center min-h-full">
                    <div className="w-16 h-16 rounded-3xl flex items-center justify-center mb-6" style={{ backgroundColor: activeCal.colorValue + '20', color: activeCal.colorValue }}>
                        <span className="material-symbols-outlined text-3xl font-black">{getIcon()}</span>
                    </div>
                    <h3 className="text-4xl font-black font-headline text-slate-800 mb-4 tracking-tight">{activeCal.title}</h3>
                    <p className="text-slate-500 font-medium text-lg leading-relaxed mb-8 whitespace-normal overflow-hidden text-clip">
                        {activeCal.details}
                    </p>
                    <div className="rounded-3xl p-6 border relative overflow-hidden" style={{ backgroundColor: activeCal.colorValue + '10', borderColor: activeCal.colorValue + '30' }}>
                        <div className="absolute top-0 right-0 p-4 opacity-10" style={{ color: activeCal.colorValue }}>
                            <span className="material-symbols-outlined text-6xl">magic_button</span>
                        </div>
                        <span className="font-bold text-sm uppercase tracking-widest block mb-2 relative z-10" style={{ color: activeCal.colorValue }}>Activity</span>
                        <p className="text-slate-800 font-black text-xl relative z-10">
                            {activeCal.examples}
                        </p>
                    </div>
                </div>
            </div>

            {/* Fullscreen Minimize Toggle */}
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

export default CalendarWorld3D;
