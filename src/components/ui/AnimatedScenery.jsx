import React from 'react';
import { motion } from 'framer-motion';

const AnimatedScenery = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none rounded-[3rem]">
      {/* Sky Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-300 via-sky-200 to-sky-100" />

      {/* Sun */}
      <motion.div
        animate={{ 
          scale: [1, 1.05, 1],
          opacity: [0.8, 1, 0.8] 
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-10 right-10 md:top-20 md:right-20 w-24 h-24 md:w-32 md:h-32 rounded-full bg-yellow-300 blur-[2px] shadow-[0_0_60px_rgba(253,224,71,0.6)] flex items-center justify-center"
      >
        <div className="w-[80%] h-[80%] rounded-full bg-yellow-400" />
      </motion.div>

      {/* Clouds */}
      <Cloud delay={0} duration={60} top="15%" size={1.2} opacity={0.6} />
      <Cloud delay={20} duration={45} top="25%" size={0.8} opacity={0.4} />
      <Cloud delay={40} duration={55} top="10%" size={1} opacity={0.5} />

      {/* Distant Mountains (Layer 3) */}
      <svg className="absolute bottom-0 w-full h-[40%] text-emerald-100/60" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path fill="currentColor" d="M0,160L80,181.3C160,203,320,245,480,245.3C640,245,800,203,960,186.7C1120,171,1280,181,1360,186.7L1440,192L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
      </svg>

      {/* Middle Mountains (Layer 2) */}
      <svg className="absolute bottom-0 w-full h-[30%] text-emerald-200/80" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path fill="currentColor" d="M0,224L60,213.3C120,203,240,181,360,186.7C480,192,600,224,720,224C840,224,960,192,1080,176C1200,160,1320,160,1380,160L1440,160L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
      </svg>

      {/* Foreground Hills (Layer 1) */}
      <svg className="absolute bottom-0 w-full h-[20%] text-emerald-400" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path fill="currentColor" d="M0,256L120,240C240,224,480,192,720,213.3C960,235,1200,309,1320,346.7L1440,384L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z"></path>
      </svg>

      {/* The Hut */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-[12%] left-[15%] md:left-[20%] w-24 h-24 md:w-32 md:h-32 z-10"
      >
        {/* Hut Body */}
        <div className="absolute bottom-0 left-1/4 w-1/2 h-1/2 bg-amber-800 rounded-sm border-b-4 border-amber-950 shadow-lg">
          {/* Door */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 h-1/2 bg-amber-950 rounded-t-sm" />
          {/* Window */}
          <div className="absolute top-1/4 left-1/4 w-1/4 h-1/4 bg-sky-200 border border-amber-950 rounded-sm" />
        </div>
        {/* Roof */}
        <div className="absolute bottom-[48%] left-0 w-full h-1/2">
           <div className="w-0 h-0 border-l-[48px] md:border-l-[64px] border-l-transparent border-r-[48px] md:border-r-[64px] border-r-transparent border-b-[40px] md:border-b-[56px] border-b-red-600 drop-shadow-md" />
        </div>
        {/* Chimney */}
        <div className="absolute bottom-[70%] right-[30%] w-3 h-8 bg-amber-900" />
        {/* Smoke */}
        <Smoke />
      </motion.div>

      {/* Subtle magical elements (Sparkles) */}
      <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                    opacity: [0.2, 0.6, 0.2],
                    scale: [0.8, 1.2, 0.8],
                    y: [0, -10, 0]
                }}
                transition={{ 
                    duration: 3 + i, 
                    repeat: Infinity, 
                    delay: i * 0.5 
                }}
                className="absolute text-yellow-200"
                style={{ 
                    top: `${20 + i * 15}%`, 
                    left: `${10 + i * 20}%` 
                }}
              >
                ✨
              </motion.div>
          ))}
      </div>
    </div>
  );
};

const Cloud = ({ delay, duration, top, size, opacity }) => (
  <motion.div
    initial={{ x: "-20%" }}
    animate={{ x: "120%" }}
    transition={{ 
      duration, 
      repeat: Infinity, 
      ease: "linear",
      delay 
    }}
    className="absolute pointer-events-none"
    style={{ top, transform: `scale(${size})`, opacity }}
  >
    <svg width="120" height="60" viewBox="0 0 120 60" fill="white">
      <circle cx="30" cy="35" r="20" />
      <circle cx="60" cy="25" r="25" />
      <circle cx="90" cy="35" r="20" />
      <rect x="30" y="35" width="60" height="20" />
    </svg>
  </motion.div>
);

const Smoke = () => (
    <div className="absolute bottom-[85%] right-[28%]">
        {[...Array(3)].map((_, i) => (
            <motion.div
                key={i}
                initial={{ y: 0, opacity: 0, scale: 0.5 }}
                animate={{ 
                    y: -40 - (i * 20), 
                    opacity: [0, 0.4, 0],
                    scale: [0.5, 1.5, 2],
                    x: [0, 10, -10, 0]
                }}
                transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    delay: i * 1,
                    ease: "easeOut"
                }}
                className="absolute w-4 h-4 bg-white/40 rounded-full blur-md"
            />
        ))}
    </div>
);

export default AnimatedScenery;
