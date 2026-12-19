import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const FACES = [
    { label: 'A', transformOuter: 'rotateY(0deg) translateZ(125px)', transformInner: 'rotateY(0deg) translateZ(75px)', bg: 'linear-gradient(135deg, #FF9800, #F57C00)' },
    { label: '1', transformOuter: 'rotateY(180deg) translateZ(125px)', transformInner: 'rotateY(180deg) translateZ(75px)', bg: 'linear-gradient(135deg, #EC407A, #C2185B)' },
    { label: 'B', transformOuter: 'rotateY(-90deg) translateZ(125px)', transformInner: 'rotateY(-90deg) translateZ(75px)', bg: 'linear-gradient(135deg, #42A5F5, #1976D2)' },
    { label: '2', transformOuter: 'rotateY(90deg) translateZ(125px)', transformInner: 'rotateY(90deg) translateZ(75px)', bg: 'linear-gradient(135deg, #AB47BC, #7B1FA2)' },
    { label: 'C', transformOuter: 'rotateX(90deg) translateZ(125px)', transformInner: 'rotateX(90deg) translateZ(75px)', bg: 'linear-gradient(135deg, #66BB6A, #388E3C)' },
    { label: '3', transformOuter: 'rotateX(-90deg) translateZ(125px)', transformInner: 'rotateX(-90deg) translateZ(75px)', bg: 'linear-gradient(135deg, #26C6DA, #0097A6)' },
];

const ORBIT_ITEMS = [
    { radius: 140, size: 36, color: '#FFB74D', char: 'Z', start: 0, speed: 12, dir: 1 },
    { radius: 170, size: 28, color: '#66BB6A', char: '5', start: 45, speed: 10, dir: -1 },
    { radius: 125, size: 42, color: '#AB47BC', char: '+', start: 100, speed: 14, dir: 1 },
    { radius: 185, size: 32, color: '#42A5F5', char: 'X', start: 150, speed: 15, dir: -1 },
    { radius: 150, size: 24, color: '#EC407A', char: 'K', start: 200, speed: 11, dir: 1 },
    { radius: 195, size: 30, color: '#FF7043', char: '9', start: 240, speed: 13, dir: -1 },
    { radius: 135, size: 26, color: '#26C6DA', char: '?', start: 280, speed: 10, dir: 1 },
    { radius: 160, size: 34, color: '#FFEE58', char: 'Y', start: 320, speed: 12, dir: -1 },
    { radius: 210, size: 22, color: '#BCAAA4', char: '=', start: 30, speed: 16, dir: 1 },
    { radius: 110, size: 20, color: '#7E57C2', char: 'R', start: 80, speed: 9, dir: -1 },
    { radius: 205, size: 38, color: '#FF5252', char: '7', start: 130, speed: 14, dir: 1 },
    { radius: 175, size: 25, color: '#64FFDA', char: 'L', start: 270, speed: 11, dir: -1 },
];

const SolarSystemScene = ({ className }) => {
    const cubeRef = useRef();
    const containerRef = useRef();
    const glowRef = useRef();
    const orbitRefs = useRef([]);
    const [isInteracting, setIsInteracting] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Main 3D multi-axis rotation
            gsap.to(cubeRef.current, {
                rotationY: 360,
                rotationX: -360,
                duration: 20,
                ease: 'none',
                repeat: -1,
            });

            // Smooth floating up and down
            gsap.to(containerRef.current, {
                y: -18,
                duration: 2.8,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1,
            });

            // Ground glow pulsing in sync with float
            gsap.to(glowRef.current, {
                scale: 1.35,
                opacity: 0.4,
                duration: 2.8,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1,
            });

            // Spin orbiting bubbles
            orbitRefs.current.forEach((el, i) => {
                if (!el) return;
                const item = ORBIT_ITEMS[i];
                gsap.to(el, {
                    rotation: item.dir === 1 ? 360 : -360,
                    duration: item.speed,
                    ease: 'none',
                    repeat: -1,
                });
            });

        }, containerRef);
        
        return () => ctx.revert();
    }, []);

    // Toggle interaction state for scattering effect
    const handleInteractionOn = () => setIsInteracting(true);
    const handleInteractionOff = () => setIsInteracting(false);

    return (
        <div ref={containerRef} className={className} 
             onMouseEnter={handleInteractionOn}
             onMouseLeave={handleInteractionOff}
             onTouchStart={handleInteractionOn}
             onTouchEnd={handleInteractionOff}
             style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                height: 480, position: 'relative', perspective: '900px', cursor: 'pointer'
        }}>
            {/* Ground Glow */}
            <div ref={glowRef} style={{
                position: 'absolute', bottom: 40, left: '50%',
                transform: 'translateX(-50%)',
                width: 150, height: 25, borderRadius: '50%',
                background: 'radial-gradient(ellipse, rgba(255,152,0,0.6), transparent)',
                opacity: 0.7,
                filter: 'blur(4px)',
                transition: 'all 0.4s ease',
            }} />

            {/* Orbiting Smaller Elements */}
            {ORBIT_ITEMS.map((o, i) => (
                <div key={i} ref={el => orbitRefs.current[i] = el} style={{
                    position: 'absolute', left: '50%', top: '50%',
                    width: o.radius * 2, height: o.radius * 2,
                    marginLeft: -o.radius, marginTop: -o.radius,
                    rotate: `${o.start}deg`,
                }}>
                    <div style={{
                        position: 'absolute', left: '50%', top: -o.size/2,
                        marginLeft: -o.size/2, width: o.size, height: o.size,
                        background: o.color, borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white', fontWeight: '900', fontSize: o.size * 0.6,
                        boxShadow: `0 4px 12px ${o.color}90`, fontFamily: "'Fredoka One', 'Nunito', sans-serif",
                        // Dynamic styling based on interaction state
                        transform: isInteracting ? `scale(1.4) translateY(-15px)` : 'scale(1)',
                        transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}>
                        {o.char}
                    </div>
                </div>
            ))}

            {/* Main 3D Object representing Letters and Numbers */}
            <div ref={cubeRef} style={{
                width: 150, height: 150,
                transformStyle: 'preserve-3d',
                transform: 'rotateX(20deg) rotateY(30deg)',
                position: 'relative',
                transition: 'transform 0.8s ease-in-out',
            }}>
                {FACES.map((f, i) => (
                    <div key={i} style={{
                        position: 'absolute', width: 150, height: 150,
                        background: f.bg,
                        border: '4px solid rgba(255,255,255,0.4)',
                        borderRadius: 24,
                        boxShadow: isInteracting 
                            ? 'inset 0 4px 16px rgba(255,255,255,0.7), 0 10px 30px rgba(0,0,0,0.3)' 
                            : 'inset 0 4px 16px rgba(255,255,255,0.6), inset 0 -6px 16px rgba(0,0,0,0.1)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        // SCATTER ANIMATION
                        transform: isInteracting ? f.transformOuter : f.transformInner,
                        opacity: isInteracting ? 0.9 : 1,
                        transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                        backfaceVisibility: 'hidden', 
                    }}>
                        <span style={{
                            fontFamily: "'Fredoka One','Nunito',sans-serif",
                            fontSize: 85, fontWeight: 900, color: '#fff',
                            textShadow: '0 4px 12px rgba(0,0,0,0.25)',
                        }}>
                            {f.label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SolarSystemScene;
