import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Block3D = ({ color, size, label }) => (
    <div style={{
        width: size, height: size, background: color, borderRadius: '25%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'white', fontWeight: '900', fontSize: size * 0.5, fontFamily: "'Plus Jakarta Sans', sans-serif",
        boxShadow: `inset 0 4px 10px rgba(255,255,255,0.5), inset 0 -6px 12px rgba(0,0,0,0.15), 0 10px 20px rgba(0,0,0,0.1)`,
        border: '3px solid rgba(255,255,255,0.3)',
    }}>
        {label}
    </div>
);

const Ball3D = ({ color, size }) => (
    <div style={{
        width: size, height: size, background: `radial-gradient(circle at 30% 30%, #fff, ${color})`,
        borderRadius: '50%',
        boxShadow: `0 10px 20px rgba(0,0,0,0.1)`,
    }} />
);

const SHAPES = [
    { type: 'block', label: 'A', color: '#FF9800', x: 5, y: 15, size: 70, speed: 25 },
    { type: 'ball', color: '#42A5F5', x: 88, y: 10, size: 55, speed: 20 },
    { type: 'block', label: '1', color: '#AB47BC', x: 92, y: 80, size: 65, speed: 28 },
    { type: 'ball', color: '#FF7043', x: 8, y: 75, size: 45, speed: 22 },
    { type: 'block', label: 'B', color: '#26C6DA', x: 80, y: 45, size: 80, speed: 35 },
    { type: 'block', label: '2', color: '#EC407A', x: 12, y: 40, size: 60, speed: 30 },
];

const FloatingBackgroundShapes = () => {
    const containerRef = useRef();
    const itemRefs = useRef([]);

    // We store the initial slow drift animations to restart them if needed,
    // but GSAP handles overwrites nicely.
    useEffect(() => {
        const ctx = gsap.context(() => {
            itemRefs.current.forEach((el, i) => {
                if (!el) return;
                const item = SHAPES[i];
                
                // Continuous 3D tumbling
                gsap.to(el, {
                    rotationX: 360,
                    rotationY: 360,
                    rotationZ: 180,
                    duration: item.speed * 0.8,
                    ease: 'none',
                    repeat: -1,
                });

                // Start initial drift
                startDrift(el, item.speed);
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const startDrift = (el, speed) => {
        gsap.to(el, {
            x: `+=${Math.random() * 80 - 40}vw`,
            y: `+=${Math.random() * 80 - 40}vh`,
            duration: speed,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
        });
    };

    const handleScatter = (el, i) => {
        if (!el) return;
        // Kill the current x/y drift but leave rotation intact
        gsap.killTweensOf(el, "x,y,scale");

        const xDir = Math.random() < 0.5 ? 1 : -1;
        const yDir = Math.random() < 0.5 ? 1 : -1;

        // Fast scatter away
        gsap.to(el, {
            x: `+=${xDir * (20 + Math.random() * 30)}vw`,
            y: `+=${yDir * (20 + Math.random() * 30)}vh`,
            scale: 0.5,
            duration: 0.6,
            ease: "power2.out",
            onComplete: () => {
                // Return to normal size and resume drifting
                gsap.to(el, { scale: 1, duration: 1, ease: "elastic.out(1, 0.3)" });
                startDrift(el, SHAPES[i].speed);
            }
        });
    };

    return (
        <div ref={containerRef} style={{
            position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden',
            perspective: '1000px'
        }}>
            {SHAPES.map((s, i) => (
                <div key={i} 
                     ref={el => itemRefs.current[i] = el} 
                     onMouseEnter={(e) => handleScatter(e.currentTarget, i)}
                     onTouchStart={(e) => handleScatter(e.currentTarget, i)}
                     style={{
                    position: 'absolute',
                    left: `${s.x}vw`, top: `${s.y}vh`,
                    transformStyle: 'preserve-3d',
                    opacity: 0.45, 
                    pointerEvents: 'auto', // Allows interaction despite container being none
                    cursor: 'pointer'
                }}>
                    {s.type === 'block' && <Block3D color={s.color} size={s.size} label={s.label} />}
                    {s.type === 'ball' && <Ball3D color={s.color} size={s.size} />}
                </div>
            ))}
        </div>
    );
};

export default FloatingBackgroundShapes;
