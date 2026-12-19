import React, { useRef, useState, useMemo, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
    OrbitControls, 
    Environment, 
    Float, 
    ContactShadows, 
    Html, 
    PerspectiveCamera,
    Center,
    RoundedBox,
    Sparkles,
    Text
} from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';

// --- Assets/Icons Constants ---
const MAZE_SIZE = 9;
const CELL_SIZE = 2;

// 1 = Wall/Hedge, 0 = Path, 2 = Start (Kid), 3 = Goal (School)
const INITIAL_GRID = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 0, 0, 0, 1, 0, 0, 1],
    [1, 1, 1, 1, 0, 1, 0, 1, 1],
    [1, 0, 0, 1, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 1],
    [1, 1, 1, 1, 1, 0, 1, 0, 1],
    [1, 3, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1],
];

// --- Kid Character Component ---
function Kid({ position, rotation = [0, 0, 0], isWalking = false }) {
    const group = useRef();
    const rightLeg = useRef();
    const leftLeg = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (isWalking) {
            rightLeg.current.rotation.x = Math.sin(t * 10) * 0.5;
            leftLeg.current.rotation.x = Math.cos(t * 10) * 0.5;
            group.current.position.y = 0.5 + Math.abs(Math.sin(t * 10)) * 0.2;
        } else {
            group.current.position.y = 0.5 + Math.sin(t * 2) * 0.05;
            rightLeg.current.rotation.x = 0;
            leftLeg.current.rotation.x = 0;
        }
    });

    return (
        <group ref={group} position={position} rotation={rotation} scale={0.8}>
            {/* Head */}
            <mesh position={[0, 1.2, 0]}>
                <sphereGeometry args={[0.3, 16, 16]} />
                <meshStandardMaterial color="#FFDAB9" />
            </mesh>
            {/* Body */}
            <mesh position={[0, 0.7, 0]}>
                <capsuleGeometry args={[0.25, 0.5, 4, 8]} />
                <meshStandardMaterial color="#FF5722" />
            </mesh>
            {/* Backpack */}
            <mesh position={[0, 0.7, -0.15]}>
                <boxGeometry args={[0.3, 0.4, 0.2]} />
                <meshStandardMaterial color="#4CAF50" />
            </mesh>
            {/* Legs */}
            <mesh ref={leftLeg} position={[-0.1, 0.2, 0]}>
                <cylinderGeometry args={[0.08, 0.08, 0.5]} />
                <meshStandardMaterial color="#2196F3" />
            </mesh>
            <mesh ref={rightLeg} position={[0.1, 0.2, 0]}>
                <cylinderGeometry args={[0.08, 0.08, 0.5]} />
                <meshStandardMaterial color="#2196F3" />
            </mesh>
        </group>
    );
}

// --- School Building Component ---
function School({ position }) {
    return (
        <group position={position} scale={1.2}>
            {/* Main Building */}
            <mesh position={[0, 0.6, 0]}>
                <boxGeometry args={[1.5, 1.2, 1]} />
                <meshStandardMaterial color="#FFEB3B" />
            </mesh>
            {/* Roof */}
            <mesh position={[0, 1.5, 0]} rotation={[0, Math.PI / 4, 0]}>
                <coneGeometry args={[1.3, 0.8, 4]} />
                <meshStandardMaterial color="#F44336" />
            </mesh>
            {/* Door */}
            <mesh position={[0, 0.4, 0.51]}>
                <planeGeometry args={[0.4, 0.6]} />
                <meshStandardMaterial color="#795548" />
            </mesh>
            {/* Bell Tower */}
            <mesh position={[0, 1.9, 0]}>
                <cylinderGeometry args={[0.1, 0.1, 0.3]} />
                <meshStandardMaterial color="#FFC107" />
            </mesh>
            <mesh position={[0, 2.1, 0]}>
                <sphereGeometry args={[0.15, 16, 16]} />
                <meshStandardMaterial color="#FFD700" metalness={0.8} />
            </mesh>
            {/* Windows */}
            <mesh position={[-0.4, 0.8, 0.51]}>
                <planeGeometry args={[0.3, 0.3]} />
                <meshStandardMaterial color="#B3E5FC" emissive="#03A9F4" emissiveIntensity={0.2} />
            </mesh>
            <mesh position={[0.4, 0.8, 0.51]}>
                <planeGeometry args={[0.3, 0.3]} />
                <meshStandardMaterial color="#B3E5FC" emissive="#03A9F4" emissiveIntensity={0.2} />
            </mesh>
        </group>
    );
}

// --- Hedge/Wall Component ---
function Hedge({ position }) {
    return (
        <group position={position}>
            <RoundedBox args={[CELL_SIZE, 1.5, CELL_SIZE]} radius={0.2} smoothness={4}>
                <meshStandardMaterial color="#2E7D32" roughness={0.8} />
            </RoundedBox>
            <Sparkles count={5} scale={1.5} size={2} speed={0.5} opacity={0.3} color="#81C784" />
        </group>
    );
}

// --- Path Segment ---
function PathCell({ position, onClick, isSelectable }) {
    return (
        <mesh 
            position={position} 
            rotation={[-Math.PI / 2, 0, 0]} 
            onClick={onClick}
            onPointerOver={() => isSelectable && (document.body.style.cursor = 'pointer')}
            onPointerOut={() => (document.body.style.cursor = 'auto')}
        >
            <planeGeometry args={[CELL_SIZE, CELL_SIZE]} />
            <meshStandardMaterial 
                color={isSelectable ? "#E8F5E9" : "#F5F5F5"} 
                transparent 
                opacity={0.8}
            />
            {isSelectable && (
                <mesh position={[0, 0, 0.01]}>
                    <ringGeometry args={[0.6, 0.7, 32]} />
                    <meshStandardMaterial color="#4CAF50" transparent opacity={0.5} />
                </mesh>
            )}
        </mesh>
    );
}

/* ═══ MAIN GAME SCENE ═══ */
const SchoolMaze3D = () => {
    const [kidPos, setKidPos] = useState({ r: 1, c: 1 });
    const [isMoving, setIsMoving] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    const [moves, setMoves] = useState(0);

    const goalPos = { r: 7, c: 1 };

    // Audio effects (mock placeholders)
    const playStep = () => {};
    const playWin = () => {};

    const handleCellClick = (r, c) => {
        if (isMoving || isFinished) return;

        // Check if adjacent
        const dr = Math.abs(r - kidPos.r);
        const dc = Math.abs(c - kidPos.c);
        
        if ((dr === 1 && dc === 0) || (dr === 0 && dc === 1)) {
            if (INITIAL_GRID[r][c] !== 1) {
                moveTo(r, c);
            }
        }
    };

    const moveTo = (r, c) => {
        setIsMoving(true);
        setMoves(m => m + 1);
        
        // Wait for animation to finish
        setTimeout(() => {
            setKidPos({ r, c });
            setIsMoving(false);
            if (r === goalPos.r && c === goalPos.c) {
                setIsFinished(true);
                playWin();
            } else {
                playStep();
            }
        }, 500);
    };

    const resetGame = () => {
        setKidPos({ r: 1, c: 1 });
        setIsFinished(false);
        setMoves(0);
    };

    return (
        <div className="w-full h-full min-h-[600px] relative bg-gradient-to-b from-blue-50 to-white rounded-[4rem] overflow-hidden shadow-2xl border-4 border-white">
            <Canvas dpr={[1, 2]} shadows>
                <Suspense fallback={<Html center><div className="text-primary font-black animate-pulse text-2xl">Loading Adventure...</div></Html>}>
                    <PerspectiveCamera makeDefault position={[0, 12, 12]} fov={40} />
                    
                    <ambientLight intensity={0.8} />
                    <pointLight position={[10, 10, 10]} intensity={1.5} castShadow />
                    <directionalLight position={[-5, 10, 5]} intensity={1} color="#FFF9C4" />
                    <Environment preset="park" />

                    <group position={[-(MAZE_SIZE * CELL_SIZE) / 2 + CELL_SIZE/2, 0, -(MAZE_SIZE * CELL_SIZE) / 2 + CELL_SIZE/2]}>
                        {INITIAL_GRID.map((row, r) => row.map((cell, c) => {
                            const pos = [c * CELL_SIZE, 0.75, r * CELL_SIZE];
                            const pathPos = [c * CELL_SIZE, 0.01, r * CELL_SIZE];
                            
                            // Check if this cell is adjacent to kid
                            const dr = Math.abs(r - kidPos.r);
                            const dc = Math.abs(c - kidPos.c);
                            const isAdjacent = (dr === 1 && dc === 0) || (dr === 0 && dc === 1);
                            const isSelectable = isAdjacent && cell !== 1 && !isMoving && !isFinished;

                            return (
                                <React.Fragment key={`${r}-${c}`}>
                                    {cell === 1 ? (
                                        <Hedge position={pos} />
                                    ) : (
                                        <PathCell 
                                            position={pathPos} 
                                            isSelectable={isSelectable}
                                            onClick={() => handleCellClick(r, c)}
                                        />
                                    )}
                                    {cell === 3 && <School position={[c * CELL_SIZE, 0, r * CELL_SIZE]} />}
                                </React.Fragment>
                            );
                        }))}

                        <Kid 
                            position={[kidPos.c * CELL_SIZE, 0.5, kidPos.r * CELL_SIZE]} 
                            isWalking={isMoving}
                        />
                    </group>

                    <OrbitControls 
                        enablePan={false} 
                        minDistance={10} 
                        maxDistance={25} 
                        maxPolarAngle={Math.PI / 2.2}
                    />
                    
                    <ContactShadows position={[0, 0, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
                </Suspense>
            </Canvas>

            {/* UI UI Overlay */}
            <div className="absolute top-10 left-10 pointer-events-none">
                <motion.div 
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="bg-white/80 backdrop-blur-xl px-10 py-6 rounded-[3rem] border border-white shadow-2xl"
                >
                    <span className="text-xs font-black uppercase tracking-[0.4em] text-primary block mb-1">Interactive Adventure</span>
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight leading-none italic">Route to School</h2>
                    <div className="mt-4 flex items-center gap-4">
                        <div className="bg-primary/10 px-4 py-2 rounded-full">
                            <span className="text-sm font-black text-primary">Steps: {moves}</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            <AnimatePresence>
                {isFinished && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute inset-0 flex items-center justify-center bg-primary/20 backdrop-blur-xl z-50 p-10"
                    >
                        <div className="bg-white p-12 rounded-[5rem] shadow-2xl border-4 border-primary/20 text-center max-w-lg">
                            <span className="text-8xl block mb-6 animate-bounce">🎒🏫✨</span>
                            <h3 className="text-6xl font-black text-slate-800 tracking-tighter mb-4">First Day Ready!</h3>
                            <p className="text-xl font-medium text-slate-500 mb-10 leading-relaxed">
                                Amazing job! You helped our friend find the path to school in <span className="text-primary font-black underline">{moves} steps</span>. 
                                Ready for the next adventure?
                            </p>
                            <div className="flex gap-4">
                                <button 
                                    onClick={resetGame}
                                    className="flex-1 bg-slate-100 text-slate-800 py-5 rounded-full font-black text-lg hover:bg-slate-200 transition-all border-b-4 border-slate-300 active:border-b-0"
                                >
                                    Play Again
                                </button>
                                <button 
                                    onClick={() => window.history.back()}
                                    className="flex-1 bg-primary text-white py-5 rounded-full font-black text-lg shadow-lg shadow-primary/30 hover:scale-105 active:scale-95 transition-all border-b-4 border-primary-hover active:border-b-0"
                                >
                                    Finish
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {!isFinished && (
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none">
                    <div className="bg-slate-900/90 backdrop-blur-2xl px-8 py-3 rounded-full border border-white/10 text-white shadow-2xl flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
                        <p className="text-xs font-black uppercase tracking-widest leading-none">
                            Tap the <span className="text-primary">green rings</span> to help our friend walk!
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SchoolMaze3D;
