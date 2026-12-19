import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const FACES = [
    { transform: 'rotateY(0deg)   translateZ(72px)', label: 'A', sub: 'Apple', icon: '🍎', bg: 'linear-gradient(135deg,#FF9800,#FFB74D)', openZ: 160, openY: 0 },
    { transform: 'rotateY(180deg) translateZ(72px)', label: 'B', sub: 'Ball', icon: '🏀', bg: 'linear-gradient(135deg,#E65100,#FF9800)', openZ: -160, openY: 0 },
    { transform: 'rotateY(-90deg) translateZ(72px)', label: 'C', sub: 'Cat', icon: '🐱', bg: 'linear-gradient(135deg,#FB8C00,#FFA726)', openZ: 160, openY: 0 },
    { transform: 'rotateY(90deg)  translateZ(72px)', label: '1', sub: 'One', icon: '⭐', bg: 'linear-gradient(135deg,#FF6F00,#FF9800)', openZ: -160, openY: 0 },
    { transform: 'rotateX(90deg)  translateZ(72px)', label: '2', sub: 'Two', icon: '⭐⭐', bg: 'linear-gradient(135deg,#E65100,#FB8C00)', openZ: 0, openY: -130 },
    { transform: 'rotateX(-90deg) translateZ(72px)', label: '3', sub: 'Three', icon: '⭐⭐⭐', bg: 'linear-gradient(135deg,#FF9800,#E65100)', openZ: 0, openY: 130 },
];

const OrbitDot = ({ radius, speed, color, size, startAngle = 0, tilt = 0.3 }) => {
    const ref = useRef();
    useEffect(() => {
        const start = performance.now();
        let raf;
        const animate = (now) => {
            const t = ((now - start) / 1000) * (2 * Math.PI / speed) + startAngle;
            if (ref.current) {
                ref.current.style.transform = `translate(${Math.cos(t) * radius}px, ${Math.sin(t) * radius * tilt}px)`;
                ref.current.style.opacity = 0.45 + 0.55 * ((Math.sin(t) + 1) / 2);
            }
            raf = requestAnimationFrame(animate);
        };
        raf = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(raf);
    }, [radius, speed, startAngle, tilt]);
    return (
        <div ref={ref} style={{
            position: 'absolute', left: '50%', top: '50%',
            marginLeft: -size / 2, marginTop: -size / 2,
            width: size, height: size, borderRadius: '50%',
            background: color, boxShadow: `0 0 ${size * 2}px ${color}`,
        }} />
    );
};

const AlphabetBlock3D = ({ size = 220 }) => {
    const containerRef = useRef();
    const cubeRef = useRef();
    const glowRef = useRef();
    const faceRefs = useRef([]);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Continuous Y rotation
            gsap.to(cubeRef.current, { rotationY: 360, duration: 9, ease: 'none', repeat: -1 });
            // Oscillating tilt
            gsap.to(cubeRef.current, { rotationX: 28, duration: 3.5, ease: 'sine.inOut', yoyo: true, repeat: -1 });
            // Float
            gsap.to(cubeRef.current, { y: -16, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
            // Glow pulse
            gsap.to(glowRef.current, { scale: 1.35, opacity: 0.5, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });

            // ── Opening burst every 5 s ──────────────────────────────────────
            const openTl = gsap.timeline({ repeat: -1, repeatDelay: 5 });
            openTl.to(cubeRef.current, { rotationY: '+=60', duration: 0.6, ease: 'power2.inOut' });
            faceRefs.current.forEach((el, i) => {
                if (!el) return;
                const f = FACES[i];
                openTl.to(el, {
                    z: f.openZ, y: f.openY,
                    opacity: 0.7, scale: 1.12,
                    duration: 0.5, ease: 'back.out(1.4)',
                }, '<0.06');
            });
            openTl.to({}, { duration: 0.4 });
            faceRefs.current.forEach((el) => {
                if (!el) return;
                openTl.to(el, { z: 0, y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.in(1.4)' }, '<0.05');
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
            height: size, position: 'relative', perspective: '700px',
            marginTop: 32, cursor: 'pointer',
            transform: isHovered ? 'scale(1.15)' : 'scale(1)',
            transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}>
            {/* Ground glow */}
            <div ref={glowRef} style={{
                position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)',
                width: 120, height: 22, borderRadius: '50%',
                background: 'radial-gradient(ellipse, rgba(255,152,0,0.55), transparent)',
                opacity: 0.55,
            }} />

            {/* Cube */}
            <div ref={cubeRef} style={{
                width: 144, height: 144,
                transformStyle: 'preserve-3d',
                transform: 'rotateX(20deg) rotateY(0deg)',
                position: 'relative',
            }}>
                {FACES.map((f, i) => (
                    <div key={f.label} ref={el => faceRefs.current[i] = el} style={{
                        position: 'absolute', width: 144, height: 144,
                        background: f.bg,
                        borderRadius: 20,
                        border: '3px solid rgba(255,255,255,0.3)',
                        boxShadow: 'inset 0 2px 8px rgba(255,255,255,0.25), inset 0 -4px 10px rgba(0,0,0,0.15)',
                        display: 'flex', flexDirection: 'column',
                        alignItems: 'center', justifyContent: 'center', gap: 4,
                        transform: f.transform, backfaceVisibility: 'visible', userSelect: 'none',
                    }}>
                        <div style={{
                            width: 140, height: 140,
                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                            transition: 'all 0.5s ease',
                            pointerEvents: 'none'
                        }}>
                            <span style={{
                                fontFamily: "'Fredoka One','Nunito',sans-serif",
                                fontSize: f.label.length > 1 ? 38 : 48, fontWeight: 900, color: '#fff', lineHeight: 1,
                                textShadow: '0 3px 10px rgba(0,0,0,0.25)',
                                marginBottom: 2
                            }}>{f.label}</span>
                            <span style={{
                                fontSize: 42,
                                lineHeight: 1,
                                filter: 'drop-shadow(0px 3px 5px rgba(0,0,0,0.2))',
                                marginBottom: 4
                            }}>{f.icon}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Orbiting particles */}
            <OrbitDot radius={115} speed={4} color="#FF9800" size={11} startAngle={0} tilt={0.35} />
            <OrbitDot radius={95} speed={6} color="#FFB74D" size={7} startAngle={Math.PI} tilt={0.28} />
            <OrbitDot radius={105} speed={5} color="#E65100" size={8} startAngle={Math.PI / 2} tilt={0.4} />
            <OrbitDot radius={128} speed={3.5} color="#FFA726" size={6} startAngle={Math.PI * 1.5} tilt={0.3} />
        </div>
    );
};

export default AlphabetBlock3D;
