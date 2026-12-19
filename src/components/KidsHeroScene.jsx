import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

// Floating letter/number tile
const Tile = ({ label, bg, x, y, size = 64, delay = 0, shape = 'circle', rotate = 0 }) => {
    const ref = useRef();
    useEffect(() => {
        gsap.to(ref.current, {
            y: -18,
            rotation: rotate + 8,
            duration: 1.6 + delay * 0.3,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay,
        });
    }, [delay, rotate]);

    const borderRadius = shape === 'circle' ? '50%'
        : shape === 'star' ? '30%'
            : '22px';

    return (
        <div ref={ref} style={{
            position: 'absolute',
            left: x, top: y,
            width: size, height: size,
            background: bg,
            borderRadius,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Fredoka One', 'Nunito', sans-serif",
            fontWeight: 900,
            fontSize: size * 0.42,
            color: '#fff',
            boxShadow: `0 8px 24px ${bg}66`,
            transform: `rotate(${rotate}deg)`,
            userSelect: 'none',
            zIndex: 2,
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))',
        }}>
            {label}
        </div>
    );
};

// Big smiley face character
const KidFace = () => {
    const headRef = useRef();
    const eyeLRef = useRef();
    const eyeRRef = useRef();
    const mouthRef = useRef();
    const handLRef = useRef();
    const handRRef = useRef();

    useEffect(() => {
        // Head bob
        gsap.to(headRef.current, {
            y: -10,
            duration: 1.8,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
        });

        // Eye blink
        const blinkEye = (el) => {
            const blink = () => {
                gsap.to(el, {
                    scaleY: 0.05, duration: 0.08, ease: 'power2.in', yoyo: true, repeat: 1, onComplete: () => {
                        gsap.delayedCall(2.5 + Math.random() * 2, blink);
                    }
                });
            };
            gsap.delayedCall(1.2 + Math.random(), blink);
        };
        if (eyeLRef.current) blinkEye(eyeLRef.current);
        if (eyeRRef.current) blinkEye(eyeRRef.current);

        // Wave hands
        gsap.to(handLRef.current, {
            rotation: -25, transformOrigin: 'bottom center',
            duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.2,
        });
        gsap.to(handRRef.current, {
            rotation: 25, transformOrigin: 'bottom center',
            duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: -1,
        });

        // Smile wiggle
        gsap.to(mouthRef.current, {
            scaleX: 1.1, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: -1,
        });
    }, []);

    const faceSize = 140;
    const eyeSize = 18;

    return (
        <div ref={headRef} style={{
            position: 'relative',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
        }}>
            {/* Hat */}
            <div style={{
                width: 80, height: 16, borderRadius: '12px 12px 0 0',
                background: '#FF9800', marginBottom: -4,
                boxShadow: '0 -4px 8px rgba(255,152,0,0.3)',
                position: 'relative', zIndex: 3,
            }} />
            <div style={{
                width: 110, height: 8,
                background: '#E65100', borderRadius: 4, marginBottom: -4, zIndex: 3, position: 'relative',
            }} />

            {/* Head */}
            <div style={{
                width: faceSize, height: faceSize,
                background: 'linear-gradient(145deg, #FFD54F, #FFB300)',
                borderRadius: '50%',
                boxShadow: '0 12px 40px rgba(255,152,0,0.4), inset 0 -8px 16px rgba(0,0,0,0.1)',
                position: 'relative', overflow: 'hidden',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
                {/* Cheeks */}
                <div style={{
                    position: 'absolute', left: 12, top: 68, width: 28, height: 16,
                    background: '#FF7043', borderRadius: '50%', opacity: 0.5,
                }} />
                <div style={{
                    position: 'absolute', right: 12, top: 68, width: 28, height: 16,
                    background: '#FF7043', borderRadius: '50%', opacity: 0.5,
                }} />

                {/* Eyes */}
                <div ref={eyeLRef} style={{
                    position: 'absolute', left: 32, top: 44, width: eyeSize, height: eyeSize,
                    background: '#231f1a', borderRadius: '50%', transformOrigin: 'center',
                }}>
                    <div style={{ position: 'absolute', top: 3, left: 4, width: 6, height: 6, background: '#fff', borderRadius: '50%' }} />
                </div>
                <div ref={eyeRRef} style={{
                    position: 'absolute', right: 32, top: 44, width: eyeSize, height: eyeSize,
                    background: '#231f1a', borderRadius: '50%', transformOrigin: 'center',
                }}>
                    <div style={{ position: 'absolute', top: 3, left: 4, width: 6, height: 6, background: '#fff', borderRadius: '50%' }} />
                </div>

                {/* Mouth */}
                <div ref={mouthRef} style={{
                    position: 'absolute', bottom: 30, left: '50%',
                    transform: 'translateX(-50%)',
                    width: 52, height: 26,
                    borderRadius: '0 0 30px 30px',
                    border: '4px solid #231f1a',
                    borderTop: 'none',
                    background: '#E53935',
                    transformOrigin: 'center',
                }} />

                {/* Teeth */}
                <div style={{
                    position: 'absolute', bottom: 26, left: '50%',
                    transform: 'translateX(-50%)',
                    width: 30, height: 10,
                    background: '#fff',
                }} />
            </div>

            {/* Body */}
            <div style={{
                width: 100, height: 90,
                background: 'linear-gradient(180deg, #FF9800, #FB8C00)',
                borderRadius: '40px 40px 20px 20px',
                marginTop: -8,
                boxShadow: '0 8px 24px rgba(255,152,0,0.3)',
                position: 'relative',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
                {/* Star on shirt */}
                <div style={{ fontSize: 28, marginTop: 8 }}>⭐</div>

                {/* Left hand */}
                <div ref={handLRef} style={{
                    position: 'absolute', left: -30, top: 10,
                    width: 28, height: 28,
                    background: '#FFD54F',
                    borderRadius: '50%',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                    fontSize: 16,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>👋</div>

                {/* Right hand */}
                <div ref={handRRef} style={{
                    position: 'absolute', right: -30, top: 10,
                    width: 28, height: 28,
                    background: '#FFD54F',
                    borderRadius: '50%',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                    fontSize: 16,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>📚</div>
            </div>

            {/* Legs */}
            <div style={{ display: 'flex', gap: 14, marginTop: 4 }}>
                {[0, 1].map(i => (
                    <div key={i} style={{
                        width: 32, height: 44,
                        background: 'linear-gradient(180deg, #FB8C00, #E65100)',
                        borderRadius: '12px 12px 16px 16px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    }} />
                ))}
            </div>
        </div>
    );
};

// Sparkle dot
const Sparkle = ({ x, y, delay, color }) => {
    const ref = useRef();
    useEffect(() => {
        gsap.fromTo(ref.current,
            { scale: 0, opacity: 0 },
            {
                scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)',
                delay, repeat: -1, repeatDelay: 2.5, yoyo: false,
                onRepeat: () => {
                    gsap.to(ref.current, { scale: 0, opacity: 0, duration: 0.3, delay: 0.8 });
                }
            }
        );
        gsap.to(ref.current, {
            y: -12, rotation: 180,
            duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: delay + 0.2,
        });
    }, [delay]);
    return (
        <div ref={ref} style={{
            position: 'absolute', left: x, top: y,
            fontSize: 20, userSelect: 'none', zIndex: 3,
        }}>{color}</div>
    );
};

const KidsHeroScene = ({ className }) => {
    const bgRef = useRef();

    useEffect(() => {
        gsap.to(bgRef.current, {
            scale: 1.05, duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1,
        });
    }, []);

    return (
        <div className={className} style={{
            position: 'relative', minHeight: 480,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
            {/* Soft background blob */}
            <div ref={bgRef} style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(255,152,0,0.12), transparent)',
                borderRadius: '50%', pointerEvents: 'none',
            }} />

            {/* Floating letter/number tiles */}
            <Tile label="A" bg="#FF9800" x="4%" y="8%" size={58} delay={0} rotate={-8} shape="rounded" />
            <Tile label="1" bg="#E65100" x="80%" y="5%" size={52} delay={0.3} rotate={10} shape="circle" />
            <Tile label="B" bg="#FFB74D" x="88%" y="52%" size={50} delay={0.6} rotate={-5} shape="rounded" />
            <Tile label="2" bg="#FB8C00" x="2%" y="65%" size={50} delay={0.9} rotate={7} shape="circle" />
            <Tile label="C" bg="#FF6F00" x="75%" y="80%" size={46} delay={1.2} rotate={-12} shape="rounded" />
            <Tile label="3" bg="#FFA726" x="10%" y="80%" size={46} delay={1.5} rotate={5} shape="circle" />
            <Tile label="🌟" bg="#FF9800" x="60%" y="12%" size={44} delay={0.4} rotate={8} shape="circle" />
            <Tile label="🎨" bg="#E65100" x="20%" y="15%" size={44} delay={0.7} rotate={-6} shape="rounded" />

            {/* Sparkle emojis */}
            <Sparkle x="55%" y="30%" delay={0} color="✨" />
            <Sparkle x="22%" y="42%" delay={0.8} color="⭐" />
            <Sparkle x="78%" y="68%" delay={1.4} color="🌈" />
            <Sparkle x="45%" y="78%" delay={2} color="✨" />

            {/* Main character */}
            <div style={{ position: 'relative', zIndex: 5 }}>
                <KidFace />
            </div>

            {/* Ground shadow */}
            <div style={{
                position: 'absolute', bottom: 10, left: '50%',
                transform: 'translateX(-50%)',
                width: 120, height: 14, borderRadius: '50%',
                background: 'rgba(255,152,0,0.2)', filter: 'blur(6px)',
            }} />
        </div>
    );
};

export default KidsHeroScene;
