import React from 'react';
import { motion } from 'framer-motion';

const CartoonStoryTeller = ({ isTalking, colorTheme = '#FF69B4' }) => {
    // Blinking animation
    const eyeVariants = {
        idle: { scaleY: 1 },
        blink: {
            scaleY: [1, 0.1, 1],
            transition: {
                duration: 0.2,
                repeat: Infinity,
                repeatDelay: 3 // blink every 3 seconds
            }
        }
    };

    // Mouth talking animation
    const mouthVariants = {
        idle: { d: "M 35 65 Q 50 75 65 65", strokeWidth: 4, fill: "none" }, // Smile
        talking: {
            d: [
                "M 35 65 Q 50 85 65 65", // Open wide
                "M 40 65 Q 50 70 60 65", // Slightly closed
                "M 35 65 Q 50 80 65 65"  // Open again
            ],
            fill: "#000",
            strokeWidth: 4,
            transition: {
                duration: 0.4,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    // Body bouncing
    const bodyVariants = {
        idle: { y: [0, -5, 0], transition: { duration: 2, repeat: Infinity, ease: "easeInOut" } },
        bouncing: { y: [0, -15, 0], transition: { duration: 0.4, repeat: Infinity, ease: "easeInOut" } }
    };

    return (
        <motion.div 
            className="relative w-full h-full flex items-center justify-center filter drop-shadow-[10px_10px_0px_rgba(0,0,0,0.8)]"
            variants={bodyVariants}
            animate={isTalking ? 'bouncing' : 'idle'}
        >
            <svg viewBox="0 0 100 100" className="w-full h-full max-w-[400px] overflow-visible">
                {/* Main Body Blob */}
                <motion.path 
                    d="M 20 50 C 20 10, 80 10, 80 50 C 80 90, 20 90, 20 50 Z" 
                    fill={colorTheme} 
                    stroke="#000" 
                    strokeWidth="4"
                    animate={{
                        d: [
                            "M 20 50 C 20 15, 80 15, 80 50 C 80 85, 20 85, 20 50 Z",
                            "M 15 50 C 15 10, 85 10, 85 50 C 85 90, 15 90, 15 50 Z",
                            "M 20 50 C 20 15, 80 15, 80 50 C 80 85, 20 85, 20 50 Z"
                        ]
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
                
                {/* Left Eye Container */}
                <g style={{ transformOrigin: '35px 40px' }}>
                    <motion.ellipse 
                        cx="35" cy="40" rx="8" ry="12" 
                        fill="#000" 
                        variants={eyeVariants} 
                        animate="blink" 
                    />
                    <circle cx="37" cy="36" r="3" fill="#fff" />
                    <circle cx="33" cy="43" r="1.5" fill="#fff" />
                </g>
                
                {/* Right Eye Container */}
                <g style={{ transformOrigin: '65px 40px' }}>
                    <motion.ellipse 
                        cx="65" cy="40" rx="8" ry="12" 
                        fill="#000" 
                        variants={eyeVariants} 
                        animate="blink" 
                    />
                    <circle cx="67" cy="36" r="3" fill="#fff" />
                    <circle cx="63" cy="43" r="1.5" fill="#fff" />
                </g>

                {/* Mouth */}
                <motion.path 
                    stroke="#000" 
                    strokeLinecap="round"
                    variants={mouthVariants}
                    animate={isTalking ? "talking" : "idle"}
                />

                {/* Arms */}
                <motion.path 
                    d="M 20 50 Q 0 60 5 80" 
                    fill="none" 
                    stroke="#000" 
                    strokeWidth="4" 
                    strokeLinecap="round" 
                    animate={{ d: isTalking ? ["M 20 50 Q -5 50 0 70", "M 20 50 Q 0 60 5 80", "M 20 50 Q -5 50 0 70"] : "M 20 50 Q 0 60 5 80" }}
                    transition={{ duration: 0.4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.path 
                    d="M 80 50 Q 100 60 95 80" 
                    fill="none" 
                    stroke="#000" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                    animate={{ d: isTalking ? ["M 80 50 Q 105 50 100 70", "M 80 50 Q 100 60 95 80", "M 80 50 Q 105 50 100 70"] : "M 80 50 Q 100 60 95 80" }}
                    transition={{ duration: 0.4, repeat: Infinity, ease: "easeInOut" }}
                />
                
                {/* Cute Storybook in Hand */}
                <motion.g 
                    transform="translate(65, 65) rotate(-15)"
                    animate={{ rotate: isTalking ? [-15, -5, -15] : -15 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                >
                    <path d="M 0 0 L 30 0 L 30 40 L 0 40 Z" fill="#FFF" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
                    <path d="M 0 0 L -30 0 L -30 40 L 0 40 Z" fill="#FFF" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
                    <line x1="-20" y1="10" x2="-5" y2="10" stroke="#000" strokeWidth="3" strokeLinecap="round" />
                    <line x1="-25" y1="20" x2="-5" y2="20" stroke="#000" strokeWidth="3" strokeLinecap="round" />
                    <line x1="5" y1="10" x2="20" y2="10" stroke="#000" strokeWidth="3" strokeLinecap="round" />
                    <line x1="5" y1="20" x2="25" y2="20" stroke="#000" strokeWidth="3" strokeLinecap="round" />
                    {/* Tiny star on book */}
                    <path d="M 15 30 L 17 35 L 22 35 L 18 38 L 20 43 L 15 40 L 10 43 L 12 38 L 8 35 L 13 35 Z" fill="#FFD700" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
                </motion.g>
            </svg>
        </motion.div>
    );
};

export default CartoonStoryTeller;
