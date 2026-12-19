import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const CTA = () => {
    const { isDarkMode } = useTheme();
    return (
        <section id="join" className="px-8 lg:px-24 mb-32 relative z-20 reveal-zoom-in">
            <div className="max-w-7xl mx-auto rounded-[4rem] overflow-hidden relative p-16 lg:p-28 flex flex-col items-center text-center gap-12 shadow-[0_40px_100px_rgba(255,152,0,0.35)] dark:shadow-none transition-all duration-500" 
                 style={{ background: isDarkMode ? 'rgba(255, 152, 0, 0.2)' : 'rgb(255 152 0)', backdropFilter: isDarkMode ? 'blur(20px)' : 'none', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : 'none' }}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent)]"></div>
                <h2 className="text-6xl lg:text-8xl font-black font-headline text-white max-w-5xl leading-[0.9] tracking-tighter relative z-10">
                    Unlock Their 3D Learning Adventure
                </h2>
                <p className="text-white/90 text-2xl max-w-2xl relative z-10 font-bold">
                    Join 10,000+ forward-thinking families. Start your 7-day premium voyage today.
                </p>
                <div className="flex flex-wrap justify-center gap-6 relative z-10 pt-6">
                    <Link to="/signup" className="px-14 py-8 rounded-full bg-white text-primary font-black text-3xl shadow-2xl hover:scale-105 active:scale-95 transition-all text-center flex items-center justify-center">
                        Join The Journey
                    </Link>
                    <Link to="/pricing" className="px-14 py-8 rounded-full border-4 border-white/40 text-white font-black text-2xl hover:bg-white/10 backdrop-blur-sm transition-all text-center flex items-center justify-center">
                        View Membership
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default CTA;
