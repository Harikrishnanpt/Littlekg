import React, { useRef, useState, useEffect } from 'react';
import { Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const DrawingCanvas = ({ className = "" }) => {
    const canvasRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        
        // Match canvas size to display size
        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
            ctx.lineCap = 'round';
            ctx.lineWidth = 4;
            ctx.strokeStyle = '#f43f5e'; // Rose color for visibility
        };

        resize();
        window.addEventListener('resize', resize);
        return () => window.removeEventListener('resize', resize);
    }, []);

    const startDrawing = (e) => {
        const rect = canvasRef.current.getBoundingClientRect();
        const x = (e.clientX || e.touches[0].clientX) - rect.left;
        const y = (e.clientY || e.touches[0].clientY) - rect.top;
        
        const ctx = canvasRef.current.getContext('2d');
        ctx.beginPath();
        ctx.moveTo(x, y);
        setIsDrawing(true);
    };

    const draw = (e) => {
        if (!isDrawing) return;
        const rect = canvasRef.current.getBoundingClientRect();
        const x = (e.clientX || e.touches[0].clientX) - rect.left;
        const y = (e.clientY || e.touches[0].clientY) - rect.top;
        
        const ctx = canvasRef.current.getContext('2d');
        ctx.lineTo(x, y);
        ctx.stroke();
    };

    const stopDrawing = () => {
        setIsDrawing(false);
    };

    return (
        <canvas
            ref={canvasRef}
            className={`absolute inset-0 cursor-crosshair z-20 ${className}`}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
        />
    );
};

export const speak = (text) => {
    if (!window.speechSynthesis) {
        console.warn('Speech synthesis not supported');
        return;
    }
    
    const doSpeak = () => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Try to find a high-quality human-like voice
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(v => v.lang.includes('en-US') && (v.name.includes('Google') || v.name.includes('Premium'))) || 
                              voices.find(v => v.lang.includes('en-US')) || 
                              voices[0];
                             
        if (preferredVoice) utterance.voice = preferredVoice;
        utterance.rate = 0.85; // Slightly slower for clarity
        utterance.pitch = 1.1; // Cheerful but natural
        utterance.volume = 1.0;
        
        window.speechSynthesis.speak(utterance);
    };

    if (window.speechSynthesis.getVoices().length === 0) {
        window.speechSynthesis.onvoiceschanged = doSpeak;
    } else {
        doSpeak();
    }
};

export const PlayButton = ({ text, className = "" }) => {
    const [isSpeaking, setIsSpeaking] = useState(false);

    const handlePlay = (e) => {
        e.stopPropagation();
        speak(text);
        setIsSpeaking(true);
        setTimeout(() => setIsSpeaking(false), 2000); // Visual feedback
    };

    return (
        <button 
            onClick={handlePlay}
            className={`p-3 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-2xl transition-all shadow-sm active:scale-95 group relative flex items-center justify-center overflow-hidden ${className}`}
            title="Listen"
        >
            <Volume2 size={24} className={isSpeaking ? "animate-bounce" : "group-hover:scale-110 transition-transform"} />
            {isSpeaking && (
                <div className="absolute inset-0 bg-primary/20 animate-pulse"></div>
            )}
        </button>
    );
};

export const AnimalAvatar = ({ seed, className = "" }) => {
    // Using a more consistent, kid-friendly emoji-style set from DiceBear
    // This provides a "Creative Avatar" feel as requested.
    const avatarUrl = `https://api.dicebear.com/7.x/fun-emoji/svg?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;
    
    return (
        <motion.div 
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            className={`relative p-4 bg-white rounded-[2rem] border-4 border-slate-100 shadow-2xl overflow-hidden group ${className}`}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-black/5 pointer-events-none z-10"></div>
            <img 
                src={avatarUrl} 
                alt={seed} 
                className="w-full h-full object-contain relative z-0 group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
            />
            {/* Sticker Shine Effect */}
            <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-br from-white/20 to-transparent rotate-45 pointer-events-none translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out"></div>
        </motion.div>
    );
};

/* ── WordImage ─────────────────────────────────────────────────────────
   Renders a high-quality, standardized image for each word using the
   Twemoji CDN (Twitter's open-source emoji graphics). These are crisp
   colorful SVGs, guaranteed to render, and used across the web as a
   standard visual vocabulary. */
const WORD_TWEMOJI = {
    // Alphabet
    Apple: '1f34e', Ball: '26bd', Cat: '1f431', Dog: '1f436',
    Elephant: '1f418', Fish: '1f41f', Goat: '1f410', Hat: '1f3a9',
    Igloo: '2744', Jam: '1f353', Kite: '1fa81', Lion: '1f981',
    Moon: '1f319', Net: '1f3a3', Octopus: '1f419', Panda: '1f43c',
    Queen: '1f451', Rabbit: '1f430', Sun: '2600', Tiger: '1f42f',
    Umbrella: '2602', Van: '1f690', Watch: '231a', Xylophone: '1f3b9',
    'Yo-Yo': '1fa80', Zebra: '1f993',
    // Blends
    Blue: '1f535', Chair: '1fa91', Ship: '1f6a2', Thumb: '1f44d', Whale: '1f433',
};

// Cache fetched Twemoji SVGs as data URIs so html2canvas can render them into PDFs
const TWEMOJI_CACHE = new Map();

const getTwemojiDataUri = async (code) => {
    if (TWEMOJI_CACHE.has(code)) return TWEMOJI_CACHE.get(code);
    try {
        const res = await fetch(`https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/${code}.svg`);
        const text = await res.text();
        const dataUri = `data:image/svg+xml;utf8,${encodeURIComponent(text)}`;
        TWEMOJI_CACHE.set(code, dataUri);
        return dataUri;
    } catch (e) {
        return null;
    }
};

// Custom hook to load a Twemoji as an inline data URI
const useTwemojiDataUri = (code) => {
    const [uri, setUri] = React.useState(code ? TWEMOJI_CACHE.get(code) || null : null);
    React.useEffect(() => {
        let cancelled = false;
        if (code && !TWEMOJI_CACHE.has(code)) {
            getTwemojiDataUri(code).then(u => { if (!cancelled) setUri(u); });
        }
        return () => { cancelled = true; };
    }, [code]);
    return uri;
};

export const WordImage = ({ word, className = "", animated = true }) => {
    const code = WORD_TWEMOJI[word];
    const dataUri = useTwemojiDataUri(code);

    if (!code) {
        return <AnimalAvatar seed={word} className={className} />;
    }

    const Wrapper = animated ? motion.div : 'div';
    const motionProps = animated ? {
        initial: { scale: 0, rotate: -20 },
        animate: { scale: 1, rotate: 0 },
        whileHover: { scale: 1.08, rotate: 4 },
    } : {};

    return (
        <Wrapper
            {...motionProps}
            className={`relative bg-gradient-to-br from-white to-slate-50 rounded-[2rem] border-4 border-slate-100 shadow-2xl overflow-hidden group flex items-center justify-center p-6 ${className}`}
        >
            {dataUri && (
                <img
                    src={dataUri}
                    alt={word}
                    className="relative z-10 w-4/5 h-4/5 object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-500"
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-black/5 pointer-events-none z-20" />
            <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-br from-white/25 to-transparent rotate-45 pointer-events-none translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out z-30" />
        </Wrapper>
    );
};

/* ── LetterScene ───────────────────────────────────────────────────────
   Pixar-style 3D scene: colorful sky background with clouds & rainbow,
   grass foreground, big extruded 3D letter (CSS text-shadow trick), and
   the word's character illustration floating next to it.
   Inspired by 3D-rendered kids' ABC videos. */
const LETTER_COLORS = {
    A: { main: '#EF4444', dark: '#991B1B', shadow: '#7F1D1D' }, // red
    B: { main: '#F59E0B', dark: '#B45309', shadow: '#78350F' }, // amber
    C: { main: '#FBBF24', dark: '#D97706', shadow: '#92400E' }, // yellow
    D: { main: '#84CC16', dark: '#4D7C0F', shadow: '#365314' }, // lime
    E: { main: '#22C55E', dark: '#15803D', shadow: '#14532D' }, // green
    F: { main: '#10B981', dark: '#047857', shadow: '#064E3B' }, // emerald
    G: { main: '#14B8A6', dark: '#0F766E', shadow: '#134E4A' }, // teal
    H: { main: '#06B6D4', dark: '#0E7490', shadow: '#164E63' }, // cyan
    I: { main: '#3B82F6', dark: '#1D4ED8', shadow: '#1E3A8A' }, // blue
    J: { main: '#6366F1', dark: '#4338CA', shadow: '#312E81' }, // indigo
    K: { main: '#8B5CF6', dark: '#6D28D9', shadow: '#4C1D95' }, // violet
    L: { main: '#A855F7', dark: '#7E22CE', shadow: '#581C87' }, // purple
    M: { main: '#D946EF', dark: '#A21CAF', shadow: '#701A75' }, // fuchsia
    N: { main: '#EC4899', dark: '#BE185D', shadow: '#831843' }, // pink
    O: { main: '#F43F5E', dark: '#BE123C', shadow: '#881337' }, // rose
    P: { main: '#EF4444', dark: '#991B1B', shadow: '#7F1D1D' },
    Q: { main: '#F97316', dark: '#C2410C', shadow: '#7C2D12' }, // orange
    R: { main: '#FBBF24', dark: '#D97706', shadow: '#92400E' },
    S: { main: '#22C55E', dark: '#15803D', shadow: '#14532D' },
    T: { main: '#06B6D4', dark: '#0E7490', shadow: '#164E63' },
    U: { main: '#3B82F6', dark: '#1D4ED8', shadow: '#1E3A8A' },
    V: { main: '#8B5CF6', dark: '#6D28D9', shadow: '#4C1D95' },
    W: { main: '#EC4899', dark: '#BE185D', shadow: '#831843' },
    X: { main: '#F97316', dark: '#C2410C', shadow: '#7C2D12' },
    Y: { main: '#FBBF24', dark: '#D97706', shadow: '#92400E' },
    Z: { main: '#22C55E', dark: '#15803D', shadow: '#14532D' },
};

// Build extruded 3D text-shadow (many stacked shadows create depth)
const buildExtrusion = (color, depth = 14) => {
    const shadows = [];
    for (let i = 1; i <= depth; i++) {
        shadows.push(`${i * 0.5}px ${i * 0.5}px 0 ${color}`);
    }
    shadows.push(`${depth}px ${depth}px 20px rgba(0,0,0,0.35)`);
    return shadows.join(', ');
};

export const LetterScene = ({ letter, word, className = "" }) => {
    const L = (letter || 'A').toUpperCase();
    const c = LETTER_COLORS[L] || LETTER_COLORS.A;
    const code = WORD_TWEMOJI[word];
    const charSrc = useTwemojiDataUri(code);

    return (
        <div
            className={`relative w-full h-full overflow-hidden rounded-[2rem] ${className}`}
            style={{
                background: 'linear-gradient(180deg, #7DD3FC 0%, #A5F3FC 40%, #FBCFE8 70%, #FDE68A 100%)',
            }}
        >
            {/* Rainbow arc */}
            <svg viewBox="0 0 200 120" className="absolute top-2 left-1/2 -translate-x-1/2 w-[130%] opacity-70 pointer-events-none" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="rb-r" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#EF4444" /><stop offset="1" stopColor="#EF4444" stopOpacity="0.3" /></linearGradient>
                </defs>
                {[
                    { c: '#EF4444', r: 90 }, { c: '#F97316', r: 82 }, { c: '#FBBF24', r: 74 },
                    { c: '#22C55E', r: 66 }, { c: '#3B82F6', r: 58 }, { c: '#8B5CF6', r: 50 },
                ].map((a, i) => (
                    <path key={i} d={`M ${100 - a.r} 120 A ${a.r} ${a.r} 0 0 1 ${100 + a.r} 120`}
                        fill="none" stroke={a.c} strokeWidth="6" strokeLinecap="round" opacity="0.85" />
                ))}
            </svg>

            {/* Fluffy clouds */}
            <div className="absolute top-4 left-4 w-16 h-8 bg-white rounded-full opacity-90 blur-[1px]" />
            <div className="absolute top-6 left-8 w-10 h-6 bg-white rounded-full opacity-90 blur-[1px]" />
            <div className="absolute top-8 right-6 w-20 h-9 bg-white rounded-full opacity-90 blur-[1px]" />
            <div className="absolute top-12 right-14 w-8 h-5 bg-white rounded-full opacity-80 blur-[1px]" />

            {/* Twinkling stars */}
            {[[15, 30], [80, 20], [50, 15], [88, 40]].map(([x, y], i) => (
                <div key={i} className="absolute animate-pulse" style={{ left: `${x}%`, top: `${y}%` }}>
                    <svg width="10" height="10" viewBox="0 0 24 24"><path d="M12 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" fill="#FFF9C4" /></svg>
                </div>
            ))}

            {/* Grass foreground */}
            <div className="absolute bottom-0 left-0 right-0 h-[28%]" style={{
                background: 'linear-gradient(180deg, #86EFAC 0%, #22C55E 50%, #15803D 100%)',
                borderTopLeftRadius: '50% 30%',
                borderTopRightRadius: '50% 30%',
            }} />
            {/* Grass blades */}
            <div className="absolute bottom-0 left-0 right-0 h-[30%] pointer-events-none">
                {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="absolute bottom-0" style={{
                        left: `${i * 8 + 2}%`,
                        width: 4, height: `${8 + (i % 3) * 4}px`,
                        background: '#16A34A',
                        borderTopLeftRadius: '50%',
                        borderTopRightRadius: '50%',
                    }} />
                ))}
            </div>

            {/* Little colorful flowers */}
            {[[10, 88, '#F472B6'], [30, 92, '#FBBF24'], [70, 90, '#A78BFA'], [88, 94, '#F87171']].map(([x, y, col], i) => (
                <div key={i} className="absolute w-3 h-3 rounded-full" style={{
                    left: `${x}%`, top: `${y}%`, background: col,
                    boxShadow: `0 0 0 2px ${col}40`,
                }} />
            ))}

            {/* Big 3D extruded letter */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div
                    style={{
                        fontFamily: "'Fredoka One', 'Baloo 2', sans-serif",
                        fontSize: '9rem',
                        color: c.main,
                        textShadow: buildExtrusion(c.dark, 12),
                        transform: 'rotate(-4deg) translateY(-8%)',
                        lineHeight: 1,
                        WebkitTextStroke: `1.5px ${c.shadow}`,
                    }}
                >
                    {L}
                </div>
            </div>

            {/* Character mascot floating next to letter */}
            {charSrc && (
                <motion.img
                    src={charSrc}
                    alt={word}
                    initial={{ scale: 0, rotate: -30, y: 20 }}
                    animate={{ scale: 1, rotate: 0, y: 0 }}
                    whileHover={{ scale: 1.15, rotate: 8 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="absolute w-[38%] object-contain drop-shadow-2xl z-10"
                    style={{
                        right: '6%',
                        top: '18%',
                        filter: 'drop-shadow(0 12px 20px rgba(0,0,0,0.35))',
                    }}
                />
            )}

            {/* Glossy top overlay for polish */}
            <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/25 to-transparent pointer-events-none" />
        </div>
    );
};
