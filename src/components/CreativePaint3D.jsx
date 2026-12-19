import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const SPLATS = [
    { cx: '30%', cy: '65%', rx: 22, ry: 16, color: '#FF9800', delay: 0 },
    { cx: '68%', cy: '75%', rx: 18, ry: 12, color: '#E65100', delay: 0.4 },
    { cx: '50%', cy: '80%', rx: 14, ry: 10, color: '#FFB74D', delay: 0.8 },
    { cx: '20%', cy: '82%', rx: 10, ry: 8, color: '#FB8C00', delay: 1.1 },
    { cx: '78%', cy: '70%', rx: 12, ry: 9, color: '#FF6F00', delay: 1.4 },
];

const CreativePaint3D = () => {
    const containerRef = useRef();
    const brushRef = useRef();
    const [isHovered, setIsHovered] = useState(false);
    const dropRef = useRef();
    const canvasRef = useRef();
    const splatRefs = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Brush sweeping back and forth
            const brushTl = gsap.timeline({ repeat: -1, yoyo: true });
            brushTl
                .to(brushRef.current, {
                    x: 120, y: 30, rotation: -10,
                    duration: 1.4, ease: 'power1.inOut',
                })
                .to(brushRef.current, {
                    x: 0, y: 60, rotation: 15,
                    duration: 1.4, ease: 'power1.inOut',
                })
                .to(brushRef.current, {
                    x: 80, y: 90, rotation: -5,
                    duration: 1.2, ease: 'power1.inOut',
                });

            // Paint drop drip
            gsap.timeline({ repeat: -1, repeatDelay: 1.2 })
                .fromTo(dropRef.current,
                    { y: 0, opacity: 1, scaleY: 1 },
                    { y: 70, opacity: 0, scaleY: 2.5, duration: 0.8, ease: 'power2.in' }
                );

            // Canvas pulse
            gsap.to(canvasRef.current, {
                boxShadow: '0 8px 40px rgba(255,152,0,0.4)',
                duration: 2, ease: 'sine.inOut', yoyo: true, repeat: -1,
            });

            // Splat pop-in sequence
            splatRefs.current.forEach((el, i) => {
                if (!el) return;
                gsap.timeline({ repeat: -1, repeatDelay: 4 })
                    .fromTo(el,
                        { scale: 0, opacity: 0, transformOrigin: 'center' },
                        { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(3)', delay: SPLATS[i].delay }
                    )
                    .to(el, {
                        scale: 1.05, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 2,
                    });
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
            position: 'relative', display: 'flex', cursor: 'pointer',
            alignItems: 'center', justifyContent: 'center', height: 220,
            transform: isHovered ? 'scale(1.1) rotate(2deg)' : 'scale(1) rotate(0deg)',
            transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}>
            {/* Canvas */}
            <div ref={canvasRef} style={{
                width: 200, height: 160, borderRadius: 12,
                background: '#FFF8F0',
                border: '3px solid #FFB74D',
                boxShadow: '0 4px 20px rgba(255,152,0,0.2)',
                position: 'relative', overflow: 'hidden',
            }}>
                {/* Paint strokes on canvas (static SVG) */}
                <svg viewBox="0 0 200 160" width="200" height="160" style={{ position: 'absolute', top: 0, left: 0 }}>
                    {SPLATS.map((s, i) => (
                        <ellipse
                            key={i}
                            ref={el => splatRefs.current[i] = el}
                            cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry}
                            fill={s.color} opacity={0.85}
                            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                        />
                    ))}
                    {/* Brush stroke lines */}
                    <path d="M 20 50 Q 80 30 160 70" stroke="#FF9800" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.6" />
                    <path d="M 30 90 Q 100 70 170 100" stroke="#E65100" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.5" />
                    <path d="M 50 120 Q 110 105 175 130" stroke="#FFB74D" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.55" />
                </svg>
            </div>

            {/* Brush */}
            <div ref={brushRef} style={{
                position: 'absolute', top: 10, left: 20,
                transformOrigin: 'bottom center',
                display: 'flex', flexDirection: 'column', alignItems: 'center',
            }}>
                {/* Handle */}
                <div style={{
                    width: 10, height: 80, borderRadius: 5,
                    background: 'linear-gradient(180deg, #8D6E63, #5D4037)',
                    boxShadow: '2px 2px 6px rgba(0,0,0,0.3)',
                }} />
                {/* Ferrule */}
                <div style={{ width: 12, height: 10, background: '#9E9E9E', borderRadius: 2 }} />
                {/* Bristles */}
                <div style={{
                    width: 14, height: 28,
                    background: 'linear-gradient(180deg, #FF9800, #E65100)',
                    borderRadius: '0 0 7px 7px',
                    boxShadow: '0 4px 8px rgba(230,81,0,0.5)',
                }} />
                {/* Paint drop */}
                <div ref={dropRef} style={{
                    width: 8, height: 12,
                    background: '#FF9800',
                    borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                    marginTop: 2,
                    boxShadow: '0 0 6px rgba(255,152,0,0.6)',
                }} />
            </div>

            {/* Floating paint dots */}
            {[
                { top: 15, right: 25, size: 12, color: '#FF9800', hoverOffset: { x: 30, y: -20 } },
                { top: 40, right: 10, size: 8, color: '#FFB74D', hoverOffset: { x: 40, y: 10 } },
                { top: 5, right: 55, size: 6, color: '#E65100', hoverOffset: { x: -20, y: -30 } },
            ].map((dot, i) => (
                <FloatDot key={i} {...dot} delay={i * 0.5} isHovered={isHovered} />
            ))}
        </div>
    );
};

const FloatDot = ({ top, right, size, color, delay, isHovered, hoverOffset }) => {
    const ref = useRef();
    useEffect(() => {
        gsap.to(ref.current, {
            y: -10, scale: 1.2, duration: 1.3 + delay * 0.2,
            ease: 'sine.inOut', yoyo: true, repeat: -1, delay,
        });
    }, [delay]);
    return (
        <div style={{
            position: 'absolute', top, right,
            width: size, height: size,
            transform: isHovered ? `translate(${hoverOffset.x}px, ${hoverOffset.y}px) scale(1.5)` : 'translate(0px, 0px) scale(1)',
            transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}>
            <div ref={ref} style={{
                width: '100%', height: '100%', borderRadius: '50%',
                background: color, boxShadow: `0 0 ${size}px ${color}80`,
            }} />
        </div>
    );
};

export default CreativePaint3D;
