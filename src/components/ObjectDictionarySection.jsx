import React, { useState, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, RoundedBox, Float, Cone, Sphere } from '@react-three/drei';
import { Link } from 'react-router-dom';

const ThreeDObject = ({ selectedObject }) => {
    const meshRef = useRef();

    useFrame((state, delta) => {
        if(meshRef.current) {
             meshRef.current.rotation.y += delta * 0.5;
        }
    });

    return (
        <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1}>
            <group ref={meshRef} position={[0, 0, 0]}>
                {selectedObject === 'pyramid' && (
                    <mesh rotation={[0, 0, 0]}>
                        <coneGeometry args={[2, 3, 4]} />
                        <meshStandardMaterial color="#eab308" roughness={0.2} metalness={0.8} />
                    </mesh>
                )}
                {selectedObject === 'cube' && (
                    <RoundedBox args={[2.5, 2.5, 2.5]} radius={0.15}>
                        <meshStandardMaterial color="#ec4899" roughness={0.2} metalness={0.8} />
                    </RoundedBox>
                )}
                {selectedObject === 'sphere' && (
                    <Sphere args={[1.8, 64, 64]}>
                        <meshStandardMaterial color="#3b82f6" roughness={0.2} metalness={0.8} />
                    </Sphere>
                )}
                {selectedObject === 'cylinder' && (
                    <mesh rotation={[0, 0, 0]}>
                        <cylinderGeometry args={[1.4, 1.4, 3, 32]} />
                        <meshStandardMaterial color="#8b5cf6" roughness={0.2} metalness={0.8} />
                    </mesh>
                )}
            </group>
        </Float>
    );
};

const ObjectDictionarySection = () => {
    const [selectedObject, setSelectedObject] = useState('pyramid');
    const { isDarkMode } = useTheme();

    return (
        <section className="px-8 lg:px-24 py-32 z-10 relative overflow-visible reveal pb-40">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                
                {/* Text Content */}
                <div className="w-full lg:w-[45%] flex flex-col gap-8 relative z-10">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 w-fit">
                        <span className="text-xs font-black uppercase tracking-[0.2em] text-primary font-label">Interactive Dictionary</span>
                    </div>
                    <h2 className="text-5xl lg:text-7xl font-black font-headline text-on-surface dark:text-white leading-[0.9] tracking-tighter">
                        Shapes that <br/> <span className="text-primary">Pop Out!</span>
                    </h2>
                    <p className="text-xl text-on-surface/60 dark:text-white/60 font-medium leading-relaxed max-w-lg">
                        Tap an object below to see it leap into full 3D! Our interactive dictionary helps kids recognize shapes by bringing them to life right off the digital screen.
                    </p>

                    {/* Interactive Selection Buttons */}
                    <div className="flex flex-wrap gap-4 mt-2">
                        <button onClick={() => setSelectedObject('pyramid')} className={`px-6 py-4 rounded-full font-black text-[15px] tracking-wide transition-all ${selectedObject === 'pyramid' ? 'bg-yellow-500 text-white shadow-[0_10px_20px_rgba(234,179,8,0.3)] scale-105' : 'bg-primary/5 dark:bg-white/10 text-on-surface/70 dark:text-white/70 hover:bg-primary/10 hover:text-on-surface dark:hover:text-white'}`}>
                            Pyramid
                        </button>
                        <button onClick={() => setSelectedObject('cube')} className={`px-6 py-4 rounded-full font-black text-[15px] tracking-wide transition-all ${selectedObject === 'cube' ? 'bg-pink-500 text-white shadow-[0_10px_20px_rgba(236,72,153,0.3)] scale-105' : 'bg-primary/5 dark:bg-white/10 text-on-surface/70 dark:text-white/70 hover:bg-primary/10 hover:text-on-surface dark:hover:text-white'}`}>
                            Magic Cube
                        </button>
                        <button onClick={() => setSelectedObject('sphere')} className={`px-6 py-4 rounded-full font-black text-[15px] tracking-wide transition-all ${selectedObject === 'sphere' ? 'bg-blue-500 text-white shadow-[0_10px_20px_rgba(59,130,246,0.3)] scale-105' : 'bg-primary/5 dark:bg-white/10 text-on-surface/70 dark:text-white/70 hover:bg-primary/10 hover:text-on-surface dark:hover:text-white'}`}>
                            Bouncy Ball
                        </button>
                        <button onClick={() => setSelectedObject('cylinder')} className={`px-6 py-4 rounded-full font-black text-[15px] tracking-wide transition-all ${selectedObject === 'cylinder' ? 'bg-purple-500 text-white shadow-[0_10px_20px_rgba(139,92,246,0.3)] scale-105' : 'bg-primary/5 dark:bg-white/10 text-on-surface/70 dark:text-white/70 hover:bg-primary/10 hover:text-on-surface dark:hover:text-white'}`}>
                            Magic Cylinder
                        </button>
                    </div>

                    <div className="mt-4">
                        <Link to="/learn/3d-puzzles" className="inline-flex items-center gap-2 text-primary font-black hover:underline group">
                            Explore Full 3D Scene <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </Link>
                    </div>
                </div>

                {/* Right Visuals - 3D Object Popping Out of Glass Screen */}
                <div className="w-full lg:w-[55%] relative min-h-[500px] lg:min-h-[600px] flex items-center justify-center perspective-1000 mt-10 lg:mt-0">
                    
                    {/* Background blob */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-gradient-to-tr from-primary/20 to-pink-500/20 blur-[80px] rounded-full z-0 pointer-events-none"></div>

                    {/* Magical Tablet / Floating Screen Outline */}
                    <div className="absolute inset-x-8 inset-y-12 bg-white/70 dark:bg-white/5 backdrop-blur-3xl border-2 border-white dark:border-white/10 rounded-[3.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.1)] z-10 card-3d pointer-events-none" style={{ transformStyle: 'preserve-3d', transform: 'rotateY(-15deg) rotateX(10deg)' }}>
                         {/* Screen Inner Bezel */}
                         <div className="absolute inset-4 border-[6px] border-on-surface/5 dark:border-white/5 rounded-[2.5rem]"></div>
                         {/* Tablet Home Bar */}
                         <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-on-surface/20 dark:bg-white/20 rounded-full"></div>
                    </div>

                    {/* Overlaying Canvas (z-20) makes the object physically appear suspended completely outside the portal */}
                    <div className="absolute inset-0 z-20 overflow-visible cursor-grab active:cursor-grabbing">
                        <Canvas camera={{ position: [0, 0, 10], fov: 45 }} style={{ height: '100%', width: '100%' }}>
                            <ambientLight intensity={1.5} />
                            <directionalLight position={[10, 10, 10]} intensity={2} castShadow />
                            <pointLight position={[-10, -10, -5]} intensity={1} />
                            <Environment preset="city" />
                            
                            <ThreeDObject selectedObject={selectedObject} />
                            
                            <OrbitControls 
                                enableZoom={false} 
                                enablePan={false}
                                minPolarAngle={Math.PI / 3}
                                maxPolarAngle={Math.PI / 1.5}
                                minAzimuthAngle={-Math.PI / 3}
                                maxAzimuthAngle={Math.PI / 3}
                            />
                        </Canvas>
                    </div>

                    {/* Instruction Tag */}
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-900 px-8 py-3 rounded-full shadow-xl dark:shadow-none border border-black/5 dark:border-white/10 z-30 animate-bounce flex items-center gap-2">
                         <span className="material-symbols-outlined text-primary text-xl">360</span>
                         <span className="font-extrabold text-on-surface dark:text-white tracking-tight text-sm uppercase">Drag to Rotate Scene!</span>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ObjectDictionarySection;
