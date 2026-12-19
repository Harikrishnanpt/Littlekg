import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const FACES = [
    { label: 'rotateY(0deg)   translateZ(60px)', bg: '#FF9800' },
    { label: 'rotateY(180deg) translateZ(60px)', bg: '#E65100' },
    { label: 'rotateY(-90deg) translateZ(60px)', bg: '#FFB74D' },
    { label: 'rotateY(90deg)  translateZ(60px)', bg: '#FB8C00' },
    { label: 'rotateX(90deg)  translateZ(60px)', bg: '#FF6F00' },
    { label: 'rotateX(-90deg) translateZ(60px)', bg: '#FFA726' },
];

const Face = ({ transformOuter, transformInner, isHovered, bg, children }) => (
    <div style={{
        position: 'absolute', width: 120, height: 120,
        background: bg,
        border: '3px solid rgba(255,255,255,0.25)',
        borderRadius: 10,
        display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 3, padding: 6,
        boxSizing: 'border-box',
        transform: isHovered ? transformOuter : transformInner,
        transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
        backfaceVisibility: 'visible',
    }}>
        {[...Array(9)].map((_, i) => (
            <div key={i} style={{
                borderRadius: 4,
                background: children[i] || 'rgba(255,255,255,0.3)',
                boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.2)',
            }} />
        ))}
    </div>
);

const faceColors = [
    ['#fff8', '#fff8', '#fff8', '#fff8', '#FFF3', '#fff8', '#fff8', '#fff8', '#fff8'],
    ['#FFF3', '#fff8', '#FFF3', '#fff8', '#fff8', '#fff8', '#FFF3', '#fff8', '#FFF3'],
    ['#fff8', '#FFF3', '#fff8', '#FFF3', '#fff8', '#FFF3', '#fff8', '#FFF3', '#fff8'],
];

const PuzzleCube3D = () => {
    const cubeRef = useRef();
    const containerRef = useRef();
    const glowRef = useRef();
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Main cube continuous rotation with GSAP
            gsap.to(cubeRef.current, {
                rotationY: 360,
                duration: 8,
                ease: 'none',
                repeat: -1,
            });

            // Tilt oscillation layered on top
            gsap.to(cubeRef.current, {
                rotationX: 25,
                duration: 3,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1,
            });

            // Float up/down
            gsap.to(cubeRef.current, {
                y: -14,
                duration: 2.2,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1,
            });

            // Glow pulse
            gsap.to(glowRef.current, {
                scale: 1.3,
                opacity: 0.4,
                duration: 2,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1,
            });

            // Dramatic "click" pulse every 4s
            gsap.to(cubeRef.current, {
                scale: 1.08,
                duration: 0.15,
                ease: 'power3.out',
                yoyo: true,
                repeat: -1,
                repeatDelay: 3.85,
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} 
             onMouseEnter={() => setIsHovered(true)} 
             onMouseLeave={() => setIsHovered(false)}
             onTouchStart={() => setIsHovered(true)}
             onTouchEnd={() => setIsHovered(false)}
             style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            height: 200, position: 'relative', perspective: '600px', cursor: 'pointer'
        }}>
            {/* Glow under cube */}
            <div ref={glowRef} style={{
                position: 'absolute', bottom: 10, left: '50%',
                transform: 'translateX(-50%)',
                width: 100, height: 20, borderRadius: '50%',
                background: 'radial-gradient(ellipse, rgba(255,152,0,0.6), transparent)',
                opacity: 0.6,
            }} />

            <div ref={cubeRef} style={{
                width: 120, height: 120,
                transformStyle: 'preserve-3d',
                transform: 'rotateX(20deg) rotateY(0deg)',
                position: 'relative',
            }}>
                <Face transformOuter="rotateY(0deg) translateZ(100px)" transformInner="rotateY(0deg) translateZ(60px)" bg="#FF9800" isHovered={isHovered}>{faceColors[0]}</Face>
                <Face transformOuter="rotateY(180deg) translateZ(100px)" transformInner="rotateY(180deg) translateZ(60px)" bg="#E65100" isHovered={isHovered}>{faceColors[1]}</Face>
                <Face transformOuter="rotateY(-90deg) translateZ(100px)" transformInner="rotateY(-90deg) translateZ(60px)" bg="#FFB74D" isHovered={isHovered}>{faceColors[2]}</Face>
                <Face transformOuter="rotateY(90deg) translateZ(100px)" transformInner="rotateY(90deg) translateZ(60px)" bg="#FB8C00" isHovered={isHovered}>{faceColors[0]}</Face>
                <Face transformOuter="rotateX(90deg) translateZ(100px)" transformInner="rotateX(90deg) translateZ(60px)" bg="#FF6F00" isHovered={isHovered}>{faceColors[1]}</Face>
                <Face transformOuter="rotateX(-90deg) translateZ(100px)" transformInner="rotateX(-90deg) translateZ(60px)" bg="#FFA726" isHovered={isHovered}>{faceColors[2]}</Face>
            </div>

            {/* Orbiting dot */}
            <OrbitDot radius={95} speed={3} color="#FFB74D" size={9} />
            <OrbitDot radius={75} speed={5} color="#FF9800" size={6} startAngle={Math.PI} />
        </div>
    );
};

const OrbitDot = ({ radius, speed, color, size, startAngle = 0 }) => {
    const ref = useRef();
    useEffect(() => {
        const start = performance.now();
        let raf;
        const animate = (now) => {
            const t = ((now - start) / 1000) * (2 * Math.PI / speed) + startAngle;
            if (ref.current) {
                ref.current.style.transform = `translate(${Math.cos(t) * radius}px, ${Math.sin(t) * radius * 0.35}px)`;
                ref.current.style.opacity = 0.4 + 0.5 * ((Math.sin(t) + 1) / 2);
            }
            raf = requestAnimationFrame(animate);
        };
        raf = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(raf);
    }, [radius, speed, startAngle]);

    return (
        <div ref={ref} style={{
            position: 'absolute', left: '50%', top: '50%',
            marginLeft: -size / 2, marginTop: -size / 2,
            width: size, height: size, borderRadius: '50%',
            background: color, boxShadow: `0 0 ${size * 2}px ${color}`,
            pointerEvents: 'none',
        }} />
    );
};

export default PuzzleCube3D;
