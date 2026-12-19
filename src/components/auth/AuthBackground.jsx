import React from 'react';
import { motion } from 'framer-motion';

const floatingElements = [
    { type: 'text', content: 'A', color: 'text-red-400', size: 'text-6xl md:text-8xl', top: '10%', left: '10%', delay: 0, duration: 8 },
    { type: 'text', content: '1', color: 'text-blue-400', size: 'text-7xl md:text-9xl', top: '15%', left: '80%', delay: 1, duration: 7 },
    { type: 'text', content: 'B', color: 'text-green-400', size: 'text-5xl md:text-7xl', top: '65%', left: '15%', delay: 2, duration: 9 },
    { type: 'text', content: '2', color: 'text-yellow-400', size: 'text-6xl md:text-8xl', top: '75%', left: '75%', delay: 0.5, duration: 8.5 },
    { type: 'text', content: 'C', color: 'text-purple-400', size: 'text-8xl md:text-[10rem]', top: '40%', left: '5%', delay: 1.5, duration: 10 },
    { type: 'text', content: '3', color: 'text-pink-400', size: 'text-5xl md:text-7xl', top: '55%', left: '85%', delay: 2.5, duration: 7.5 },
    { type: 'icon', content: 'edit', color: 'text-orange-400', size: 'text-6xl md:text-8xl', top: '12%', left: '45%', delay: 1.2, duration: 6 },
    { type: 'icon', content: 'menu_book', color: 'text-teal-400', size: 'text-7xl md:text-9xl', top: '85%', left: '40%', delay: 0.8, duration: 8 },
    { type: 'icon', content: 'star', color: 'text-yellow-400', size: 'text-5xl md:text-7xl', top: '35%', left: '60%', delay: 2.2, duration: 5 },
    { type: 'icon', content: 'category', color: 'text-indigo-400', size: 'text-6xl md:text-8xl', top: '45%', left: '70%', delay: 1.8, duration: 9 },
    { type: 'icon', content: 'extension', color: 'text-emerald-400', size: 'text-5xl md:text-7xl', top: '25%', left: '25%', delay: 0.3, duration: 7 },
    { type: 'icon', content: 'science', color: 'text-rose-400', size: 'text-6xl md:text-8xl', top: '80%', left: '25%', delay: 1.7, duration: 8.2 },
];

const AuthBackground = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-gradient-to-br from-yellow-100 via-cyan-100 to-pink-100">
            
            {/* Subtle Grid Overlay for notebook feel */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_2px,transparent_2px),linear-gradient(to_bottom,#80808012_2px,transparent_2px)] bg-[size:60px_60px]"></div>

            {/* Huge Soft Colored Orbs for premium feel */}
            <motion.div 
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.7, 0.5] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-primary/40 rounded-full blur-[140px]"
            />
            <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-pink-500/30 rounded-full blur-[150px]"
            />
            <motion.div 
                animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.6, 0.4] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-[30%] left-[30%] w-[40vw] h-[40vw] bg-yellow-400/40 rounded-full blur-[120px]"
            />

            {/* Decorative Squiggles (SVG) */}
            <svg className="absolute top-[20%] left-[30%] w-32 h-32 opacity-40 text-blue-500 animate-[spin_30s_linear_infinite]" viewBox="0 0 100 100">
                <path d="M 10 50 Q 25 10 50 50 T 90 50" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
            </svg>
            <svg className="absolute bottom-[30%] right-[30%] w-40 h-40 opacity-40 text-green-500 animate-[pulse_4s_ease-in-out_infinite]" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray="10 15" />
            </svg>

            {/* Floating Educational Elements */}
            {floatingElements.map((el, i) => (
                <motion.div
                    key={i}
                    className={`absolute font-black ${el.color} ${el.size} opacity-80 drop-shadow-md select-none`}
                    style={{ top: el.top, left: el.left }}
                    initial={{ y: 0, rotate: 0 }}
                    animate={{
                        y: [0, -30, 0],
                        rotate: [0, 15, -15, 0],
                    }}
                    transition={{
                        duration: el.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: el.delay,
                    }}
                >
                    {el.type === 'text' ? (
                        <span className="font-headline tracking-tighter block" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.05)' }}>{el.content}</span>
                    ) : (
                        <span className="material-symbols-outlined !text-inherit block" style={{ fontSize: 'inherit', fontVariationSettings: "'FILL' 1, 'wght' 700" }}>{el.content}</span>
                    )}
                </motion.div>
            ))}
            
            {/* White Vignette to fade edges into content */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(255,255,255,0.3)_100%)]"></div>
        </div>
    );
};

export default AuthBackground;
