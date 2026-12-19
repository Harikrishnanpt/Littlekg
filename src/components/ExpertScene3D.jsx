import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

// Animated graduation hat + orbiting books/stars – GSAP driven
const ExpertScene3D = () => {
    const containerRef = useRef();
    const hatRef = useRef();
    const boardRef = useRef();
    const starRefs = useRef([]);
    const bookRefs = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hat gentle float & rotate
            gsap.to(hatRef.current, {
                y: -14,
                rotation: 8,
                duration: 2.2,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1,
            });

            // Board bob
            gsap.to(boardRef.current, {
                y: -8,
                rotation: -4,
                duration: 2.8,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1,
                delay: 0.4,
            });

            // Stars sparkle in/out
            starRefs.current.forEach((el, i) => {
                if (!el) return;
                gsap.to(el, {
                    scale: 1.3,
                    opacity: 1,
                    rotation: 30,
                    duration: 0.9 + i * 0.2,
                    ease: 'sine.inOut',
                    yoyo: true,
                    repeat: -1,
                    delay: i * 0.35,
                });
                gsap.to(el, {
                    y: -10,
                    duration: 1.4 + i * 0.3,
                    ease: 'sine.inOut',
                    yoyo: true,
                    repeat: -1,
                    delay: i * 0.2,
                });
            });

            // Books pop & float
            bookRefs.current.forEach((el, i) => {
                if (!el) return;
                gsap.to(el, {
                    y: -12,
                    rotation: i % 2 === 0 ? 6 : -6,
                    duration: 1.8 + i * 0.25,
                    ease: 'sine.inOut',
                    yoyo: true,
                    repeat: -1,
                    delay: i * 0.4,
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const stars = [
        { top: '12%', left: '8%', size: 28, color: '#FF9800', opacity: 0.7 },
        { top: '8%', left: '72%', size: 22, color: '#FFB74D', opacity: 0.8 },
        { top: '70%', left: '78%', size: 20, color: '#E65100', opacity: 0.7 },
        { top: '75%', left: '5%', size: 24, color: '#FFA726', opacity: 0.65 },
    ];

    const books = [
        { top: '20%', left: '78%', emoji: '📚', size: 38, delay: 0 },
        { top: '60%', left: '2%', emoji: '📖', size: 34, delay: 0.5 },
        { top: '15%', left: '18%', emoji: '🎓', size: 32, delay: 0.9 },
    ];

    return (
        <div ref={containerRef} style={{ position: 'relative', height: 220, width: '100%' }}>
            {/* Stars */}
            {stars.map((s, i) => (
                <div
                    key={i}
                    ref={el => starRefs.current[i] = el}
                    style={{
                        position: 'absolute', top: s.top, left: s.left,
                        fontSize: s.size, opacity: s.opacity,
                        lineHeight: 1, userSelect: 'none',
                    }}>
                    ⭐
                </div>
            ))}

            {/* Floating emoji items */}
            {books.map((b, i) => (
                <div
                    key={i}
                    ref={el => bookRefs.current[i] = el}
                    style={{
                        position: 'absolute', top: b.top, left: b.left,
                        fontSize: b.size, lineHeight: 1, userSelect: 'none',
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))',
                    }}>
                    {b.emoji}
                </div>
            ))}

            {/* Graduation hat */}
            <div ref={hatRef} style={{
                position: 'absolute', top: '18%', left: '33%',
                fontSize: 80, lineHeight: 1, userSelect: 'none',
                filter: 'drop-shadow(0 8px 20px rgba(255,152,0,0.45))',
            }}>
                🎓
            </div>

            {/* Certificate board */}
            <div ref={boardRef} style={{
                position: 'absolute', bottom: '8%', left: '38%',
                width: 110, height: 82,
                background: 'linear-gradient(135deg,#FFF3E0,#FFE0B2)',
                borderRadius: 10,
                border: '3px solid #FF9800',
                boxShadow: '0 8px 24px rgba(255,152,0,0.25)',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                gap: 5, padding: 8,
            }}>
                <div style={{ width: '80%', height: 6, borderRadius: 3, background: '#FF9800', opacity: 0.7 }} />
                <div style={{ width: '65%', height: 5, borderRadius: 3, background: '#FFB74D', opacity: 0.6 }} />
                <div style={{ width: '70%', height: 5, borderRadius: 3, background: '#E65100', opacity: 0.5 }} />
                <div style={{
                    marginTop: 6, fontSize: 11, fontWeight: 900,
                    color: '#E65100', letterSpacing: 1, textTransform: 'uppercase',
                }}>Certified ✓</div>
            </div>
        </div>
    );
};

export default ExpertScene3D;
