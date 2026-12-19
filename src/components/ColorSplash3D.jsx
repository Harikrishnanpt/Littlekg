import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, ContactShadows, Environment, Center, Text3D, MeshDistortMaterial, Sphere, Sparkles } from '@react-three/drei';
import { PanelRightClose, PanelRight } from 'lucide-react';

const LiquidDropletEngine = ({ color, title }) => {
    return (
        <Center position={[0, -0.5, 0]}>
            {/* The Main Liquid Blob Physics Representation */}
            <Float speed={3} rotationIntensity={1.5} floatIntensity={2} position={[0, 1.5, 0]}>
                <Sphere args={[2, 64, 64]} scale={1.2}>
                    <MeshDistortMaterial color={color} distort={0.5} speed={3} roughness={0.1} metalness={0.8} clearcoat={1} clearcoatRoughness={0.1} />
                </Sphere>
            </Float>



            {/* Application Primitives - Teaching the color applied to basic geometries */}
            <Float speed={4} rotationIntensity={2} floatIntensity={3} position={[-4, 2, -1]}>
                <mesh>
                    <boxGeometry args={[1.5, 1.5, 1.5]} />
                    <meshStandardMaterial color={color} roughness={0.3} metalness={0.4} />
                </mesh>
            </Float>
            <Float speed={5} rotationIntensity={3} floatIntensity={2} position={[4, -2, 1]}>
                <mesh>
                    <torusGeometry args={[0.8, 0.3, 16, 32]} />
                    <meshStandardMaterial color={color} roughness={0.2} metalness={0.6} />
                </mesh>
            </Float>
            <Float speed={3} rotationIntensity={1} floatIntensity={4} position={[0, 4, -2]}>
                <mesh>
                    <coneGeometry args={[1, 2, 32]} />
                    <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} />
                </mesh>
            </Float>

            <Sparkles count={120} scale={12} size={8} speed={0.6} color={color} />
        </Center>
    );
};

const ColorSplash3D = ({ activeColor, isFullscreen }) => {
    const [isPanelMinimized, setIsPanelMinimized] = useState(false);
    if (!activeColor) return null;

    return (
        <div 
            className="w-full h-full relative rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl border-[16px] border-white/60 border-dashed transition-all duration-1000"
            style={{ 
                background: `linear-gradient(135deg, ${activeColor.colorValue}dd, ${activeColor.colorValue}88)` 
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
                
                {/* Subtle Splash Shapes SVG Background */}
                <svg className="absolute inset-0 w-full h-full opacity-25" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="pattern-paint" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                            <circle cx="20" cy="20" r="8" fill="#ffffff" />
                            <circle cx="50" cy="50" r="15" fill="#ffffff" />
                            <circle cx="80" cy="15" r="5" fill="#ffffff" />
                            <circle cx="30" cy="80" r="12" fill="#ffffff" />
                        </pattern>
                    </defs>
                    <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-paint)" />
                </svg>
            </div>

            {/* 3D Canvas Area */}
            <div className="flex-1 relative min-h-[300px] z-10">
                <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 10], fov: 45 }}>
                    <Suspense fallback={null}>
                        <ambientLight intensity={0.9} />
                        <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={2} color={activeColor.colorValue} />
                        <pointLight position={[-10, -10, -10]} intensity={0.5} />
                        
                        <LiquidDropletEngine color={activeColor.colorValue} title={activeColor.title} />
                        
                        <ContactShadows position={[0, -4, 0]} opacity={0.6} scale={15} blur={2.5} far={4} color={activeColor.colorValue} />
                        <Environment preset="studio" />
                        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
                    </Suspense>
                </Canvas>

                {/* Overlays */}
                <div className="absolute top-8 left-8 pointer-events-none z-20">
                    <div className="bg-white/90 backdrop-blur-md px-8 py-4 rounded-3xl border-2 border-white shadow-2xl">
                        <span className="text-sm font-black uppercase tracking-widest block mb-1" style={{ color: activeColor.colorValue }}>Explore Colors</span>
                        <h2 className="text-4xl font-black text-slate-800">{activeColor.title}</h2>
                    </div>
                </div>
            </div>



            {/* Content Details Panel */}
            <div 
                className={`bg-white flex flex-col justify-center border-t md:border-t-0 md:border-l transition-all duration-[600ms] ease-[cubic-bezier(0.87,0,0.13,1)] z-10 shadow-[-10px_0_30px_rgba(0,0,0,0.05)] overflow-hidden ${isPanelMinimized ? 'w-0 min-w-0 opacity-0 border-none' : 'md:w-[400px] min-w-[300px] opacity-100'}`}
                style={{ borderColor: activeColor.colorValue + '20' }}
            >
                <div className="p-8 md:p-12 w-[300px] md:w-[400px] flex flex-col justify-center min-h-full">
                    <div className="w-16 h-16 rounded-3xl flex items-center justify-center mb-6" style={{ backgroundColor: activeColor.colorValue + '20', color: activeColor.colorValue }}>
                        <span className="material-symbols-outlined text-3xl font-black">format_paint</span>
                    </div>
                    <h3 className="text-4xl font-black font-headline text-slate-800 mb-4 tracking-tight">{activeColor.title}</h3>
                    <p className="text-slate-500 font-medium text-lg leading-relaxed mb-8 whitespace-normal overflow-hidden text-clip">
                        {activeColor.details}
                    </p>
                    <div className="rounded-3xl p-6 border relative overflow-hidden" style={{ backgroundColor: activeColor.colorValue + '10', borderColor: activeColor.colorValue + '30' }}>
                        <div className="absolute top-0 right-0 p-4 opacity-10" style={{ color: activeColor.colorValue }}>
                            <span className="material-symbols-outlined text-6xl">visibility</span>
                        </div>
                        <span className="font-bold text-sm uppercase tracking-widest block mb-2 relative z-10" style={{ color: activeColor.colorValue }}>Things that are {activeColor.title}</span>
                        <p className="text-slate-800 font-black text-xl relative z-10 whitespace-nowrap">
                            {activeColor.examples.split(',')[0].trim()}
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

export default ColorSplash3D;
