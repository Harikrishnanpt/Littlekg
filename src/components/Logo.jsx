import React from 'react';

const Logo = ({ className }) => {
    return (
        <svg viewBox="0 0 240 90" xmlns="http://www.w3.org/2000/svg" className={`w-[140px] md:w-[160px] h-auto ${className || ''}`}>
            {/* Little Text */}
            <text 
                x="0" 
                y="63" 
                fontSize="52" 
                fontFamily="Outfit, system-ui, sans-serif" 
                fontWeight="900" 
                fill="currentColor" 
                letterSpacing="-1"
            >
                Little
            </text>

            {/* Custom KG */}
            {/* K */}
            <g transform="translate(135,23)" fill="currentColor">
                <rect x="0" y="0" width="9" height="44" rx="4.5"/>
                <path d="M9 22 L33 0 Q37 -2 39 2 Q41 6 37 10 L18 24 L37 38 Q41 42 39 46 Q37 50 33 48 L9 26 Z"/>
            </g>

            {/* G */}
            <g transform="translate(185,23)" fill="currentColor">
                <circle cx="22" cy="22" r="22" fill="none" stroke="currentColor" strokeWidth="9"/>
                <rect x="22" y="20" width="20" height="9" rx="4.5"/>
            </g>
        </svg>
    );
};

export default Logo;
