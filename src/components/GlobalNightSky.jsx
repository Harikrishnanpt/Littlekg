import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const GlobalNightSky = () => {
    const { isDarkMode } = useTheme();

    return (
        <AnimatePresence>
            {isDarkMode && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5 }}
                    className="fixed inset-0 z-0 overflow-hidden bg-slate-950 pointer-events-none"
                >
                    {/* Deep Space Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 opacity-100" />
                    
                    {/* Distant Star Cluster (Smallest, Dimmer) */}
                    {[...Array(150)].map((_, i) => (
                        <div
                            key={`tiny-${i}`}
                            className="absolute w-[1px] h-[1px] bg-slate-200 rounded-full opacity-30"
                            style={{ 
                                left: `${Math.random() * 100}%`, 
                                top: `${Math.random() * 100}%` 
                            }}
                        />
                    ))}

                    {/* Middle Layer (Medium, Twinkling) */}
                    {[...Array(60)].map((_, i) => (
                        <motion.div
                            key={`mid-${i}`}
                            animate={{ opacity: [0.1, 0.6, 0.1] }}
                            transition={{ duration: 3 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 5 }}
                            className={`absolute w-[2px] h-[2px] bg-white rounded-full ${Math.random() > 0.5 ? 'shadow-[0_0_8px_rgba(59,130,246,0.8)]' : 'shadow-[0_0_8px_rgba(251,191,36,0.8)]'}`}
                            style={{ 
                                left: `${Math.random() * 100}%`, 
                                top: `${Math.random() * 100}%` 
                            }}
                        />
                    ))}

                    {/* Bright Hero Stars (Larger with Glow) */}
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={`hero-${i}`}
                            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 10 }}
                            className="absolute w-[3px] h-[3px] bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,1)]"
                            style={{ 
                                left: `${Math.random() * 100}%`, 
                                top: `${Math.random() * 100}%` 
                            }}
                        />
                    ))}
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default GlobalNightSky;
