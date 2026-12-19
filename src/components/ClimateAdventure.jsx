import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PanelRightClose, PanelRight } from 'lucide-react';

const SunGraphic = () => (
    <motion.div 
        animate={{ rotate: 360 }} 
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="w-48 h-48 bg-yellow-400 rounded-full flex items-center justify-center shadow-[0_0_100px_rgba(250,204,21,0.8)] relative"
    >
        <div className="absolute inset-0 border-8 border-yellow-300 rounded-full border-dashed" />
        <div className="w-32 h-32 bg-yellow-300 rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-8xl text-yellow-600">light_mode</span>
        </div>
    </motion.div>
);

const CloudGraphic = ({ size = 'w-48 h-24', delay = 0, opacity = 1 }) => (
    <motion.div 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: [0, 20, 0], opacity }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
        className={`bg-white rounded-full relative shadow-xl ${size} flex flex-col items-center justify-center`}
    >
        <div className="absolute -top-8 left-8 w-20 h-20 bg-white rounded-full" />
        <div className="absolute -top-12 right-12 w-24 h-24 bg-white rounded-full" />
        <span className="material-symbols-outlined text-gray-300 text-6xl relative z-10 z-[1]">cloud</span>
    </motion.div>
);

const RainDrops = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
            <motion.div
                key={i}
                initial={{ y: -100, x: Math.random() * 400 - 200, opacity: 0 }}
                animate={{ y: 800, x: (Math.random() * 400 - 200) + 50, opacity: [0, 1, 0] }}
                transition={{ duration: 1.5 + Math.random() * 1, repeat: Infinity, delay: Math.random() * 2 }}
                className="absolute top-0 w-2 h-8 bg-blue-300/80 rounded-full"
            />
        ))}
    </div>
);

const SnowFlakes = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
            <motion.div
                key={i}
                initial={{ y: -50, x: Math.random() * 800 - 400, rotate: 0, opacity: 0 }}
                animate={{ y: 800, x: Math.random() * 800 - 400, rotate: 360, opacity: [0, 1, 1, 0] }}
                transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 4, ease: "linear" }}
                className="absolute top-0 text-white font-bold text-2xl"
            >
                ❄
            </motion.div>
        ))}
    </div>
);

const Lightning = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0, 0, 1, 0] }}
            transition={{ duration: 4, repeat: Infinity, repeatDelay: Math.random() * 5 + 2 }}
            className="absolute inset-0 bg-yellow-200 mix-blend-overlay"
        />
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: Math.random() * 6 + 3 }}
            className="absolute top-20 right-20 text-yellow-400"
        >
            <span className="material-symbols-outlined text-[10rem]">bolt</span>
        </motion.div>
    </div>
);

const WindSwoosh = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
            <motion.div
                key={i}
                initial={{ x: -400, y: Math.random() * 300, opacity: 0 }}
                animate={{ x: 1000, y: Math.random() * 300, opacity: [0, 0.5, 0] }}
                transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 3 }}
                className="absolute w-64 h-2 bg-white/40 rounded-full blur-sm"
                style={{ transform: 'rotate(-5deg)' }}
            />
        ))}
    </div>
);

const ClimateAdventure = ({ activeWeather, isFullscreen }) => {
    const [isPanelMinimized, setIsPanelMinimized] = useState(false);
    if (!activeWeather) return null;

    const getBgGradient = () => {
        switch (activeWeather.weatherType) {
            case 'sunny': return 'from-amber-200 to-orange-300';
            case 'rainy': return 'from-blue-800 to-blue-400';
            case 'snowy': return 'from-blue-200 to-indigo-200';
            case 'cloudy': return 'from-slate-300 to-slate-400';
            case 'windy': return 'from-teal-200 to-emerald-400';
            case 'stormy': return 'from-gray-900 to-indigo-900';
            default: return 'from-blue-200 to-blue-400';
        }
    };

    const renderScene = () => {
        switch (activeWeather.weatherType) {
            case 'sunny':
                return (
                    <div className="flex items-center justify-center h-full">
                        <SunGraphic />
                    </div>
                );
            case 'rainy':
                return (
                    <div className="flex flex-col items-center justify-center h-full gap-8 relative z-10">
                        <CloudGraphic size="w-64 h-32" opacity={0.9} />
                        <RainDrops />
                    </div>
                );
            case 'snowy':
                return (
                    <div className="flex flex-col items-center justify-center h-full gap-8 relative z-10">
                        <CloudGraphic size="w-64 h-32" opacity={0.6} />
                        <SnowFlakes />
                    </div>
                );
            case 'cloudy':
                return (
                    <div className="flex items-center justify-center h-full relative">
                        <motion.div className="absolute top-20 right-20"><SunGraphic /></motion.div>
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-10 opacity-95">
                            <CloudGraphic size="w-80 h-40" />
                            <CloudGraphic size="w-64 h-32" delay={1} />
                        </div>
                    </div>
                );
            case 'windy':
                return (
                    <div className="flex flex-col items-center justify-center h-full relative">
                        <WindSwoosh />
                        <motion.div 
                            animate={{ rotate: [-5, 15, -5], skewX: [-2, 5, -2] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="bg-green-500 w-32 h-48 rounded-t-full rounded-br-full relative z-10 flex items-center justify-center border-b-8 border-green-700"
                        >
                            <div className="w-4 h-32 bg-amber-800 absolute -bottom-32" />
                            <span className="material-symbols-outlined text-green-800 text-6xl">energy_savings_leaf</span>
                        </motion.div>
                    </div>
                );
            case 'stormy':
                return (
                    <div className="flex flex-col items-center justify-center h-full relative">
                        <Lightning />
                        <RainDrops />
                        <div className="absolute inset-0 flex items-center justify-center z-10">
                            <CloudGraphic size="w-80 h-40" opacity={0.8} />
                            <div className="absolute inset-0 mix-blend-multiply bg-gray-600/50 rounded-full" />
                        </div>
                    </div>
                );
            default: return null;
        }
    };

    return (
        <div className="w-full h-full relative rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl border-[16px] border-white/60 border-dashed transition-all duration-1000">
            {/* Animated Background Graphics */}
            <div className="absolute inset-0 pointer-events-none z-[60]">
                <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="w-full h-20 drop-shadow-[0_10px_10px_rgba(0,0,0,0.2)]">
                    <path d="M -10 10 Q 250 80 500 20 T 1010 10" fill="none" stroke="#FFFFFF" strokeWidth="3" className="opacity-60" strokeLinecap="round" />
                    <polygon points="40,23 80,23 60,70" fill="#FDE047" />
                    <polygon points="120,33 160,33 140,80" fill="#F472B6" />
                    <polygon points="220,38 260,38 240,85" fill="#60A5FA" />
                    <polygon points="320,33 360,33 340,80" fill="#34D399" />
                    <polygon points="420,23 460,23 440,70" fill="#F87171" />
                    <polygon points="520,23 560,23 540,70" fill="#A78BFA" />
                    <polygon points="620,33 660,33 640,80" fill="#FDE047" />
                    <polygon points="720,38 760,38 740,85" fill="#F472B6" />
                    <polygon points="820,33 860,33 840,80" fill="#60A5FA" />
                    <polygon points="920,23 960,23 940,70" fill="#34D399" />
                </svg>
            </div>
            {/* Visual Canvas Area */}
            <div className={`flex-1 relative min-h-[300px] overflow-hidden transition-colors duration-1000 bg-gradient-to-br ${getBgGradient()}`}>
                {renderScene()}
                
                {/* Overlay Title */}
                <div className="absolute top-8 left-8 pointer-events-none z-20">
                    <div className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-white shadow-xl">
                        <span className="text-xs font-black uppercase tracking-widest text-cyan-500 block mb-1">
                            Experience Weather
                        </span>
                        <h2 className="text-3xl font-black text-slate-800">{activeWeather.title}</h2>
                    </div>
                </div>
            </div>



            {/* Content Details Panel */}
            <div 
                className={`bg-white flex flex-col justify-center border-t md:border-t-0 md:border-l transition-all duration-[600ms] ease-[cubic-bezier(0.87,0,0.13,1)] z-30 shadow-[-10px_0_30px_rgba(0,0,0,0.05)] overflow-hidden ${isPanelMinimized ? 'w-0 min-w-0 opacity-0 border-none' : 'md:w-[400px] min-w-[300px] opacity-100'}`}
                style={{ borderColor: '#cffafe' }}
            >
                <div className="p-8 md:p-12 w-[300px] md:w-[400px] flex flex-col justify-center min-h-full">
                    <div className="w-16 h-16 bg-cyan-50 text-cyan-600 rounded-3xl flex items-center justify-center mb-6">
                        <span className="material-symbols-outlined text-3xl font-black">{activeWeather.icon || 'partly_cloudy_day'}</span>
                    </div>
                    <h3 className="text-4xl font-black font-headline text-slate-800 mb-4 tracking-tight">
                        {activeWeather.title}
                    </h3>
                    <p className="text-slate-500 font-medium text-lg leading-relaxed mb-8 whitespace-normal overflow-hidden text-clip">
                        {activeWeather.details}
                    </p>
                    <div className="bg-cyan-50 rounded-3xl p-6 border border-cyan-100/50 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <span className="material-symbols-outlined text-6xl">lightbulb</span>
                        </div>
                        <span className="text-cyan-600 font-bold text-sm uppercase tracking-widest block mb-2 relative z-10">
                            Did You Know?
                        </span>
                        <p className="font-black text-xl text-slate-800 relative z-10 whitespace-nowrap">
                            {activeWeather.examples?.split(',')[0].trim()}
                        </p>
                    </div>
                </div>
            </div>

            {/* Fullscreen Minimize Toggle - Only visible when in browser Fullscreen mode */}
            {isFullscreen && (
                <button 
                    onClick={() => setIsPanelMinimized(!isPanelMinimized)}
                    className={`absolute top-6 right-24 z-[100] w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center transition-all bg-white/80 hover:bg-white backdrop-blur-lg border border-slate-200 text-slate-700 hover:text-primary ${isPanelMinimized ? 'scale-95' : 'scale-100 hover:scale-105'}`}
                    title={isPanelMinimized ? "Show Info Panel" : "Hide Info Panel"}
                >
                    {isPanelMinimized ? <PanelRight size={24} /> : <PanelRightClose size={24} />}
                </button>
            )}
        </div>
    );
};

export default ClimateAdventure;
