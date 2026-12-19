import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff, Star, Trophy, RefreshCw, X } from 'lucide-react';

const OfflineGame = () => {
    const canvasRef = useRef(null);
    const [score, setScore] = useState(0);
    const [gameState, setGameState] = useState('playing'); // playing, gameover
    const [highScore, setHighScore] = useState(localStorage.getItem('lkg_high_score') || 0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationFrameId;

        // Force full screen sizing
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            // Re-initialize player position if needed or just let the draw loop handle it
        };

        window.addEventListener('resize', resize);
        resize();

        // Player (Bucket)
        const player = {
            x: canvas.width / 2 - 50,
            y: canvas.height - 150,
            width: 100,
            height: 60,
            color: '#FF9800'
        };

        // Falling Stars
        let stars = [];
        let starSpeed = 4;
        const spawnRate = 0.03;

        const handleMouseMove = (e) => {
            player.x = Math.max(0, Math.min(canvas.width - player.width, e.clientX - player.width / 2));
        };

        const handleTouchMove = (e) => {
            if (e.touches && e.touches[0]) {
                const touchX = e.touches[0].clientX;
                player.x = Math.max(0, Math.min(canvas.width - player.width, touchX - player.width / 2));
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('touchmove', handleTouchMove);

        const draw = () => {
            if (gameState !== 'playing') return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Spawn Stars
            if (Math.random() < spawnRate) {
                stars.push({
                    x: Math.random() * (canvas.width - 40),
                    y: -40,
                    size: 30 + Math.random() * 20,
                    speed: starSpeed + Math.random() * 3,
                    rotation: 0,
                    rotSpeed: (Math.random() - 0.5) * 0.1
                });
            }

            // Draw Stars
            stars = stars.filter(star => {
                star.y += star.speed;
                star.rotation += star.rotSpeed;

                // Collision detection
                if (
                    star.y + star.size > player.y &&
                    star.y < player.y + player.height &&
                    star.x + star.size > player.x &&
                    star.x < player.x + player.width
                ) {
                    setScore(s => s + 1);
                    return false;
                }

                // Missed star
                if (star.y > canvas.height) {
                    setGameState('gameover');
                    return false;
                }

                // Draw Star Shape (Robust)
                ctx.save();
                ctx.translate(star.x + star.size/2, star.y + star.size/2);
                ctx.rotate(star.rotation);
                ctx.fillStyle = '#FFD600';
                ctx.beginPath();
                const spikes = 5;
                const outerRadius = star.size / 2;
                const innerRadius = star.size / 4;
                let rot = Math.PI / 2 * 3;
                let step = Math.PI / spikes;

                ctx.moveTo(0, -outerRadius);
                for (let i = 0; i < spikes; i++) {
                    ctx.lineTo(Math.cos(rot + step) * innerRadius, Math.sin(rot + step) * innerRadius);
                    rot += step * 2;
                    ctx.lineTo(Math.cos(rot) * outerRadius, Math.sin(rot) * outerRadius);
                }
                ctx.lineTo(0, -outerRadius); // Back to top
                ctx.closePath();
                ctx.fill();
                ctx.restore();

                return true;
            });

            // Draw Player (Bucket) - Use standard rect for compatibility
            ctx.fillStyle = player.color;
            ctx.fillRect(player.x, player.y, player.width, player.height);
            
            // Bucket mouth line
            ctx.fillStyle = '#E65100';
            ctx.fillRect(player.x, player.y - 5, player.width, 10);

            animationFrameId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('touchmove', handleTouchMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, [gameState]);

    useEffect(() => {
        if (score > highScore) {
            setHighScore(score);
            localStorage.setItem('lkg_high_score', score);
        }
    }, [score, highScore]);

    return (
        <div className="fixed inset-0 w-screen h-screen z-[99999] bg-slate-900 overflow-hidden flex flex-col items-center justify-center">
            {/* Background Canvas */}
            <canvas 
                ref={canvasRef} 
                className="absolute inset-0 w-full h-full z-0 pointer-events-none"
            />

            {/* UI Overlay */}
            <div className="relative z-10 w-full h-full flex flex-col items-center justify-between p-10 pointer-events-none">
                {/* Header */}
                <div className="w-full flex justify-between items-start">
                    <div className="flex items-center gap-4 text-white/40">
                        <WifiOff size={40} className="text-orange-400" />
                        <div className="flex flex-col">
                            <span className="font-black text-sm uppercase tracking-[0.3em] text-orange-400">Offline Planet</span>
                            <span className="text-base font-medium">Catch the falling stars while we wait!</span>
                        </div>
                    </div>
                    
                    <div className="flex flex-col items-end">
                        <span className="text-xs font-black uppercase tracking-widest text-primary">High Score</span>
                        <span className="text-5xl font-black text-white">{highScore}</span>
                    </div>
                </div>

                {/* Score Area */}
                <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-[0.4em] text-white/30">Current Score</span>
                    <motion.span 
                        key={score}
                        initial={{ scale: 1.5, color: '#FF9800' }}
                        animate={{ scale: 1, color: '#FFFFFF' }}
                        className="text-[12rem] font-black font-headline tracking-tighter leading-none"
                    >
                        {score}
                    </motion.span>
                </div>

                {/* Footer Tip */}
                <div className="text-white/20 font-black text-sm uppercase tracking-[0.4em] flex items-center gap-5">
                    <X className="rotate-45" size={20} />
                    Move the orange bucket to catch stars!
                    <X className="rotate-45" size={20} />
                </div>
            </div>

            {/* Game Over Modal */}
            <AnimatePresence>
                {gameState === 'gameover' && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 z-[100] bg-slate-900/90 backdrop-blur-xl flex items-center justify-center p-10"
                    >
                        <motion.div 
                            initial={{ scale: 0.8, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-white rounded-[4rem] p-16 max-w-xl w-full text-center space-y-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
                        >
                            <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center text-red-500 mx-auto">
                                <Trophy size={48} />
                            </div>
                            
                            <div className="space-y-4">
                                <h2 className="text-6xl font-black font-headline text-slate-900 tracking-tighter leading-none">Magic Oops!</h2>
                                <p className="text-xl text-slate-500 font-medium">The star fell away, but you did a great job!</p>
                            </div>

                            <div className="grid grid-cols-2 gap-8 py-6">
                                <div className="bg-slate-50 p-8 rounded-3xl">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">Your Score</span>
                                    <span className="text-4xl font-black text-slate-900">{score}</span>
                                </div>
                                <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-primary/60 block mb-1">Best Score</span>
                                    <span className="text-4xl font-black text-primary">{highScore}</span>
                                </div>
                            </div>

                            <button 
                                onClick={() => { setScore(0); setGameState('playing'); }}
                                className="w-full py-6 bg-primary text-white rounded-[2rem] font-black text-2xl shadow-2xl shadow-primary/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-4"
                            >
                                <RefreshCw size={32} />
                                Play Again
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default OfflineGame;

