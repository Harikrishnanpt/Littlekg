import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

/* Animated progress / achievement card scene */
const ProgressScene3D = () => {
    const containerRef = useRef();
    const bar1Ref = useRef();
    const bar2Ref = useRef();
    const bar3Ref = useRef();
    const trophyRef = useRef();
    const ringRef = useRef();
    const ring2Ref = useRef();

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Bars grow from 0 → target height on loop
            const barTl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 });
            barTl
                .fromTo(bar1Ref.current, { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: 'back.out(1.4)' })
                .fromTo(bar2Ref.current, { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: 'back.out(1.4)' }, '-=0.4')
                .fromTo(bar3Ref.current, { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: 'back.out(1.4)' }, '-=0.4');

            // Trophy bounce
            gsap.to(trophyRef.current, {
                y: -12, rotation: 5, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1,
            });

            // Ring pulse
            gsap.to(ringRef.current, {
                scale: 1.15, opacity: 0.5, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1,
            });
            gsap.to(ring2Ref.current, {
                scale: 1.22, opacity: 0.25, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.4,
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const bars = [
        { ref: bar1Ref, h: 90, label: 'English', color: '#FF9800' },
        { ref: bar2Ref, h: 110, label: 'Maths', color: '#E65100' },
        { ref: bar3Ref, h: 75, label: 'EVS', color: '#FB8C00' },
    ];

    return (
        <div ref={containerRef} style={{ position: 'relative', height: 200, width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 0 }}>
            {/* Pulse rings behind trophy */}
            <div ref={ring2Ref} style={{
                position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)',
                width: 100, height: 100, borderRadius: '50%',
                border: '3px solid rgba(255,152,0,0.35)', opacity: 0.25,
            }} />
            <div ref={ringRef} style={{
                position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)',
                width: 72, height: 72, borderRadius: '50%',
                border: '3px solid rgba(255,152,0,0.55)', opacity: 0.5,
            }} />

            {/* Trophy */}
            <div ref={trophyRef} style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'linear-gradient(135deg,#FF9800,#E65100)',
                borderRadius: '50%', boxShadow: '0 8px 24px rgba(255,152,0,0.5)',
                fontSize: 24,
            }}>
                🏆
            </div>

            {/* Bars */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, paddingBottom: 28 }}>
                {bars.map(b => (
                    <div key={b.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                        <div style={{
                            width: 36, height: b.h, background: b.color,
                            borderRadius: '8px 8px 0 0',
                            transformOrigin: 'bottom center',
                            boxShadow: `0 -4px 12px ${b.color}66`,
                        }} ref={b.ref} />
                        <span style={{
                            fontSize: 10, fontWeight: 900, color: '#FF9800',
                            textTransform: 'uppercase', letterSpacing: 1,
                        }}>{b.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProgressScene3D;
