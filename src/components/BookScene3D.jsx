import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

// Realistic 3D book with GSAP page-flip animation
const BookScene3D = () => {
    const containerRef = useRef();
    const page1Ref = useRef();
    const page2Ref = useRef();
    const page3Ref = useRef();
    const bookRef = useRef();
    const starRef = useRef();

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Book gentle float
            gsap.to(bookRef.current, {
                y: -12,
                rotateY: 8,
                rotateX: -4,
                duration: 3,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1,
            });

            // Page flip sequence - page 1
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });
            tl.to(page1Ref.current, {
                rotateY: -160,
                duration: 0.9,
                ease: 'power2.inOut',
                delay: 0.8,
            });
            // Page 2 flip 
            tl.to(page2Ref.current, {
                rotateY: -160,
                duration: 0.9,
                ease: 'power2.inOut',
                delay: 0.6,
            });
            // Page 3 flip
            tl.to(page3Ref.current, {
                rotateY: -160,
                duration: 0.9,
                ease: 'power2.inOut',
                delay: 0.6,
            });
            // Reset all pages
            tl.to([page1Ref.current, page2Ref.current, page3Ref.current], {
                rotateY: 0,
                duration: 0.01,
                delay: 0.8,
            });

            // Star spin & bounce
            gsap.to(starRef.current, {
                rotation: 360,
                duration: 4,
                ease: 'none',
                repeat: -1,
            });
            gsap.to(starRef.current, {
                y: -8,
                scale: 1.15,
                duration: 1.2,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1,
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="relative flex items-center justify-center" style={{ height: 260, perspective: '700px' }}>
            {/* Book */}
            <div ref={bookRef} style={{ position: 'relative', width: 160, height: 200, transformStyle: 'preserve-3d' }}>
                {/* Book cover back */}
                <div style={{
                    position: 'absolute', width: 160, height: 200,
                    background: 'linear-gradient(135deg, #E65100, #FF9800)',
                    borderRadius: 6,
                    boxShadow: '6px 6px 20px rgba(230,81,0,0.4)',
                    transformStyle: 'preserve-3d',
                }} />
                {/* Spine */}
                <div style={{
                    position: 'absolute', left: -14, top: 4, width: 14, height: 192,
                    background: '#BF360C',
                    borderRadius: '3px 0 0 3px',
                    transform: 'rotateY(90deg)',
                    transformOrigin: 'right center',
                }} />
                {/* Page 3 */}
                <div ref={page3Ref} style={{
                    position: 'absolute', left: 8, top: 8, width: 144, height: 184,
                    background: '#FFF8F0',
                    borderRadius: 3,
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden',
                }}>
                    <div style={{ padding: 12 }}>
                        {[...Array(5)].map((_, i) => (
                            <div key={i} style={{
                                height: 8, borderRadius: 4, margin: '10px 0',
                                background: i === 0 ? '#FF9800' : '#FFE0B2',
                                width: i === 0 ? '70%' : `${60 + Math.random() * 30}%`
                            }} />
                        ))}
                        <div style={{
                            marginTop: 16, width: 48, height: 48,
                            background: 'linear-gradient(135deg,#FF9800,#FFB74D)',
                            borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 22,
                        }}>✏️</div>
                    </div>
                </div>
                {/* Page 2 */}
                <div ref={page2Ref} style={{
                    position: 'absolute', left: 8, top: 8, width: 144, height: 184,
                    background: '#FFFAF4',
                    borderRadius: 3,
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden',
                }}>
                    <div style={{ padding: 12 }}>
                        {[...Array(4)].map((_, i) => (
                            <div key={i} style={{
                                height: 8, borderRadius: 4, margin: '12px 0',
                                background: i % 2 === 0 ? '#FFB74D' : '#FFE0B2',
                                width: `${55 + i * 12}%`
                            }} />
                        ))}
                        <div style={{ marginTop: 12, display: 'flex', gap: 6 }}>
                            {['A', 'B', 'C'].map(l => (
                                <div key={l} style={{
                                    width: 32, height: 32, borderRadius: 6,
                                    background: '#FF9800', color: '#fff',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontWeight: 900, fontSize: 14,
                                }}>{l}</div>
                            ))}
                        </div>
                    </div>
                </div>
                {/* Page 1 (top) */}
                <div ref={page1Ref} style={{
                    position: 'absolute', left: 8, top: 8, width: 144, height: 184,
                    background: '#fff',
                    borderRadius: 3,
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden',
                    boxShadow: '2px 0 8px rgba(0,0,0,0.08)',
                }}>
                    <div style={{ padding: 12 }}>
                        <div style={{ fontWeight: 900, fontSize: 13, color: '#FF9800', marginBottom: 8 }}>Worksheet</div>
                        {[...Array(5)].map((_, i) => (
                            <div key={i} style={{
                                height: 7, borderRadius: 4, margin: '9px 0',
                                background: '#FFE0B2', width: `${50 + i * 12}%`
                            }} />
                        ))}
                    </div>
                </div>
                {/* Book cover front */}
                <div style={{
                    position: 'absolute', width: 160, height: 200,
                    background: 'linear-gradient(135deg, #FF9800, #FFB74D)',
                    borderRadius: 6,
                    opacity: 0,
                }} />
            </div>

            {/* Star badge */}
            <div ref={starRef} style={{
                position: 'absolute', top: 20, right: 30,
                width: 44, height: 44,
                background: 'linear-gradient(135deg,#FF9800,#E65100)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 6px 20px rgba(255,152,0,0.5)',
            }}>
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <path
                        d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.4 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8L12 2.5z"
                        fill="#fff"
                    />
                </svg>
            </div>

            {/* Floating dots */}
            {[
                { x: -60, y: -80, size: 10, color: '#FFB74D', delay: 0 },
                { x: 80, y: -60, size: 7, color: '#FF9800', delay: 0.5 },
                { x: -70, y: 60, size: 8, color: '#E65100', delay: 1 },
            ].map((dot, i) => (
                <DotFloat key={i} {...dot} />
            ))}
        </div>
    );
};

const DotFloat = ({ x, y, size, color, delay }) => {
    const ref = useRef();
    useEffect(() => {
        gsap.to(ref.current, {
            y: -14, scale: 1.2, duration: 1.5 + delay * 0.3,
            ease: 'sine.inOut', yoyo: true, repeat: -1, delay,
        });
    }, [delay]);
    return (
        <div ref={ref} style={{
            position: 'absolute',
            left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`,
            width: size, height: size, borderRadius: '50%', background: color,
            boxShadow: `0 0 ${size * 2}px ${color}`,
            opacity: 0.85,
        }} />
    );
};

export default BookScene3D;
