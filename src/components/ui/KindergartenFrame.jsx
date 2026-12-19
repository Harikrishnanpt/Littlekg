import React from 'react';

const KindergartenFrame = ({ color = '#E11D48', children }) => {
    return (
        <div 
            className="w-full h-full relative rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl transition-all duration-1000"
            style={{ 
                background: `linear-gradient(135deg, ${color}dd, ${color}99)`,
                boxShadow: `0 25px 50px -12px ${color}80, inset 0 0 0 16px rgba(255, 255, 255, 0.4), inset 0 0 40px ${color}50` 
            }}
        >
            {/* The Thick Soft Dashed Playroom Border Overlay */}
            <div className="absolute inset-0 pointer-events-none rounded-[3rem] border-[16px] border-white/60 border-dashed z-50"></div>

            {/* Bunting Flags hanging across the top */}
            <div className="absolute top-0 left-0 w-full pointer-events-none z-40 opacity-90 scale-y-[0.8] origin-top">
                <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="w-full h-20 drop-shadow-[0_10px_10px_rgba(0,0,0,0.2)]">
                    {/* The String */}
                    <path d="M -10 10 Q 250 80 500 20 T 1010 10" fill="none" stroke="#FFFFFF" strokeWidth="3" className="opacity-60" strokeLinecap="round" />
                    
                    {/* Multicolored hanging triangles */}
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

            {/* Glowing Blur Physics Native Graphics */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40 z-0">
                <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full mix-blend-overlay blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
                <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-white rounded-full mix-blend-overlay blur-3xl animate-pulse" style={{ animationDelay: '2s', animationDuration: '5s' }} />
                <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-yellow-200 rounded-full mix-blend-overlay blur-2xl animate-bounce" style={{ animationDuration: '8s' }} />
            </div>

            {/* Content Injection */}
            {children}
        </div>
    );
};

export default KindergartenFrame;
