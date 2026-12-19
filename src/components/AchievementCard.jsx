import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useTheme } from '../context/ThemeContext';

/* ── 3D Trophy / Medal scene (CSS 3D, same style as PuzzleCube3D / CreativePaint3D) ── */
const AchievementCard = () => {
    const containerRef = useRef();
    const trophyRef = useRef();
    const ring1Ref = useRef();
    const ring2Ref = useRef();
    const ring3Ref = useRef();
    const star1Ref = useRef();
    const star2Ref = useRef();
    const star3Ref = useRef();
    const badgeRef = useRef();
    const shineRef = useRef();
    const { isDarkMode } = useTheme();

    useEffect(() => {
        const ctx = gsap.context(() => {
            /* Trophy float & rotate */
            gsap.to(trophyRef.current, {
                y: -14, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1,
            });
            gsap.to(trophyRef.current, {
                rotateY: 12, rotateX: -5, duration: 3.6,
                ease: 'sine.inOut', yoyo: true, repeat: -1,
            });

            /* Pulse rings */
            gsap.to(ring1Ref.current, {
                scale: 1.25, opacity: 0.15, duration: 1.6,
                ease: 'sine.inOut', yoyo: true, repeat: -1,
            });
            gsap.to(ring2Ref.current, {
                scale: 1.35, opacity: 0.1, duration: 2.0,
                ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.3,
            });
            gsap.to(ring3Ref.current, {
                scale: 1.45, opacity: 0.06, duration: 2.4,
                ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.6,
            });

            /* Floating stars */
            [star1Ref, star2Ref, star3Ref].forEach((ref, i) => {
                gsap.to(ref.current, {
                    y: -8 - i * 3, rotation: 360,
                    duration: 3 + i * 0.8, ease: 'none', repeat: -1,
                });
                gsap.to(ref.current, {
                    scale: 1.3, duration: 1 + i * 0.3,
                    ease: 'sine.inOut', yoyo: true, repeat: -1,
                });
            });

            /* Badge pop-in */
            gsap.fromTo(badgeRef.current,
                { scale: 0, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(2)', delay: 0.3 }
            );

            /* Shine sweep */
            gsap.fromTo(shineRef.current,
                { x: -100, opacity: 0.6 },
                { x: 160, opacity: 0, duration: 1.8, ease: 'power2.out', delay: 0.6, repeat: -1, repeatDelay: 4 }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="group relative overflow-hidden rounded-[3rem] p-10 flex flex-col gap-5 min-h-[360px] shadow-2xl dark:shadow-none reveal transition-all duration-500"
            style={{
                background: isDarkMode ? 'rgba(255,152,0,0.05)' : 'linear-gradient(145deg, #FFFFFF 0%, #FFFAF5 50%, #FFF3E0 100%)',
                border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(255,152,0,0.1)',
                backdropFilter: isDarkMode ? 'blur(20px)' : 'none'
            }}>

            <div className="relative z-10 flex flex-col gap-3">
                <div style={{
                    width: 48, height: 48, borderRadius: 16,
                    background: 'linear-gradient(135deg, #FF9800, #F57C00)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 14px rgba(255,152,0,0.3)',
                }}>
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
                        <path d="M5 20h14v-2H5v2zm7-18L2 9l4.06 1.42L5 16h14l-1.06-5.58L22 9l-10-7z" fill="#fff" />
                    </svg>
                </div>
                <h3 className="text-2xl font-black font-headline tracking-tight" style={{ color: isDarkMode ? '#FFFFFF' : '#1A1A2E' }}>
                    Achievement Badges
                </h3>
                <p style={{ color: isDarkMode ? 'rgba(255,255,255,0.6)' : '#777', fontSize: 13, lineHeight: 1.55, fontWeight: 500 }}>
                    Kids earn badges as they master new skills — making learning a rewarding adventure.
                </p>
            </div>

            {/* 3D Trophy Scene */}
            <div ref={containerRef} style={{
                position: 'relative', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                height: 200, perspective: '600px', marginTop: 'auto',
            }}>
                {/* Pulse rings behind */}
                <div ref={ring3Ref} style={{
                    position: 'absolute', width: 140, height: 140, borderRadius: '50%',
                    border: '2px solid rgba(255,152,0,0.2)', opacity: 0.06,
                }} />
                <div ref={ring2Ref} style={{
                    position: 'absolute', width: 110, height: 110, borderRadius: '50%',
                    border: '2px solid rgba(255,152,0,0.3)', opacity: 0.1,
                }} />
                <div ref={ring1Ref} style={{
                    position: 'absolute', width: 80, height: 80, borderRadius: '50%',
                    border: '3px solid rgba(255,152,0,0.4)', opacity: 0.15,
                }} />

                {/* Floating SVG stars */}
                <div ref={star1Ref} style={{ position: 'absolute', top: 10, right: 20, pointerEvents: 'none' }}>
                    <svg viewBox="0 0 24 24" width="16" height="16">
                        <polygon points="12,0 15,8 24,9.2 17.5,15 19.5,24 12,19.5 4.5,24 6.5,15 0,9.2 9,8" fill="#FFD54F" />
                    </svg>
                </div>
                <div ref={star2Ref} style={{ position: 'absolute', top: 40, left: 15, pointerEvents: 'none' }}>
                    <svg viewBox="0 0 24 24" width="12" height="12">
                        <polygon points="12,0 15,8 24,9.2 17.5,15 19.5,24 12,19.5 4.5,24 6.5,15 0,9.2 9,8" fill="#FFB74D" />
                    </svg>
                </div>
                <div ref={star3Ref} style={{ position: 'absolute', bottom: 20, right: 40, pointerEvents: 'none' }}>
                    <svg viewBox="0 0 24 24" width="14" height="14">
                        <polygon points="12,0 15,8 24,9.2 17.5,15 19.5,24 12,19.5 4.5,24 6.5,15 0,9.2 9,8" fill="#FF9800" />
                    </svg>
                </div>

                {/* Main 3D Trophy / Medal */}
                <div ref={trophyRef} style={{ transformStyle: 'preserve-3d', position: 'relative' }}>
                    <div ref={badgeRef} style={{
                        position: 'relative', width: 120, height: 120,
                        transformStyle: 'preserve-3d',
                    }}>
                        {/* Medal back face */}
                        <div style={{
                            position: 'absolute', inset: 0,
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #E65100, #BF360C)',
                            transform: 'translateZ(-6px)',
                            boxShadow: '0 12px 30px rgba(230,81,0,0.4)',
                        }} />
                        {/* Medal front face */}
                        <div style={{
                            position: 'absolute', inset: 0,
                            borderRadius: '50%',
                            background: 'conic-gradient(from 0deg, #FF9800, #FFB74D, #FF9800, #E65100, #FF9800)',
                            boxShadow: 'inset 0 2px 8px rgba(255,255,255,0.3), inset 0 -3px 8px rgba(0,0,0,0.2)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            overflow: 'hidden',
                        }}>
                            {/* Shine sweep */}
                            <div ref={shineRef} style={{
                                position: 'absolute', top: 0, left: -100, width: 40, height: '100%',
                                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
                                transform: 'skewX(-20deg)', pointerEvents: 'none',
                            }} />
                            {/* Inner circle */}
                            <div style={{
                                width: 88, height: 88, borderRadius: '50%',
                                background: 'radial-gradient(circle at 35% 30%, #FFD54F, #FF9800, #E65100)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: 'inset 0 2px 6px rgba(255,255,255,0.25), inset 0 -2px 6px rgba(0,0,0,0.15)',
                                border: '2px solid rgba(255,255,255,0.15)',
                            }}>
                                {/* Trophy SVG icon */}
                                <svg viewBox="0 0 48 48" width="48" height="48" fill="none">
                                    {/* Cup body */}
                                    <path d="M14 8h20v4c0 8-4 14-10 16-6-2-10-8-10-16V8z" fill="#fff" opacity="0.95" />
                                    {/* Left handle */}
                                    <path d="M14 12H10c0 4 1 7 4 8v-8z" fill="#fff" opacity="0.7" />
                                    {/* Right handle */}
                                    <path d="M34 12h4c0 4-1 7-4 8v-8z" fill="#fff" opacity="0.7" />
                                    {/* Star */}
                                    <polygon points="24,12 26,17 31,17 27,20 28.5,25 24,22 19.5,25 21,20 17,17 22,17" fill="#FF9800" />
                                    {/* Stem */}
                                    <rect x="22" y="28" width="4" height="6" rx="1" fill="#fff" opacity="0.8" />
                                    {/* Base */}
                                    <rect x="17" y="34" width="14" height="4" rx="2" fill="#fff" opacity="0.85" />
                                    <rect x="19" y="38" width="10" height="3" rx="1.5" fill="#fff" opacity="0.7" />
                                </svg>
                            </div>
                        </div>
                        {/* Medal edge (3D depth) */}
                        <div style={{
                            position: 'absolute', inset: 2, borderRadius: '50%',
                            border: '3px solid rgba(255,255,255,0.08)',
                            pointerEvents: 'none',
                        }} />
                    </div>
                    {/* Ribbon */}
                    <div style={{
                        position: 'absolute', top: -24, left: '50%', transform: 'translateX(-50%)',
                        width: 0, height: 0,
                        borderLeft: '22px solid #E65100',
                        borderRight: '22px solid #FF9800',
                        borderBottom: '28px solid transparent',
                    }} />
                </div>

                {/* Glow under medal */}
                <div style={{
                    position: 'absolute', bottom: 8, width: 100, height: 16,
                    borderRadius: '50%',
                    background: 'radial-gradient(ellipse, rgba(255,152,0,0.4), transparent)',
                    opacity: 0.5,
                }} />
            </div>
        </div>
    );
};

export default AchievementCard;
