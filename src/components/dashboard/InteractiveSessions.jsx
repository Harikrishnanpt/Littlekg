import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Palette, Puzzle, Camera, Music, Rocket, BookOpen, Swords } from 'lucide-react';

const sessions = [
    {
        id: 'tug-of-war',
        title: 'Tug of War: Math',
        description: 'Solve math problems to pull the rope and defeat your opponent!',
        icon: Swords,
        color: 'bg-red-500',
        lightColor: 'bg-red-50',
        textColor: 'text-red-600',
        borderColor: 'border-red-100',
        available: true
    },
    {
        id: 'creative-lab',
        title: 'Creative Art Studio',
        description: 'Digital painting, paper tearing, and magical clay modeling!',
        icon: Palette,
        color: 'bg-orange-500',
        lightColor: 'bg-orange-50',
        textColor: 'text-orange-600',
        borderColor: 'border-orange-100',
        available: true
    },
    {
        id: '3d-puzzle-room',
        title: 'Emotion Discovery',
        description: 'Discover feelings through magical 3D cards and icons.',
        icon: Puzzle,
        color: 'bg-purple-500',
        lightColor: 'bg-purple-50',
        textColor: 'text-purple-600',
        borderColor: 'border-purple-100',
        available: true
    },
    {
        id: 'number-adventures',
        title: 'Number Adventures',
        description: 'Explore the magical Animal Gallery and learn numbers 1 to 9!',
        icon: Rocket,
        color: 'bg-blue-600',
        lightColor: 'bg-blue-50',
        textColor: 'text-blue-600',
        borderColor: 'border-blue-100',
        available: true
    },
    {
        id: 'phonics-lab',
        title: 'Phonics Audio Lab',
        description: 'Listen to magical sounds and trace letters with audio guides.',
        icon: Music,
        color: 'bg-blue-500',
        lightColor: 'bg-blue-50',
        textColor: 'text-blue-600',
        borderColor: 'border-blue-100',
        available: false
    },
    {
        id: 'live-adventures',
        title: 'Live Story Sessions',
        description: 'Join our weekly live interactive storytelling sessions!',
        icon: Camera,
        color: 'bg-pink-500',
        lightColor: 'bg-pink-50',
        textColor: 'text-pink-600',
        borderColor: 'border-pink-100',
        available: false
    },
    {
        id: 'story-world',
        title: 'Magical Story World',
        description: 'Discover beautiful nature tales with our interactive 2D storyteller!',
        icon: BookOpen,
        color: 'bg-emerald-500',
        lightColor: 'bg-emerald-50',
        textColor: 'text-emerald-600',
        borderColor: 'border-emerald-100',
        available: true
    }
];

const InteractiveSessions = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen pt-32 pb-20 px-8 lg:px-24">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center gap-6"
                    >
                        <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary relative">
                            <Sparkles size={40} className="animate-pulse" />
                            <div className="absolute inset-0 bg-primary/5 rounded-3xl animate-ping opacity-20"></div>
                        </div>
                        <h1 className="text-6xl font-black font-headline tracking-tighter text-on-surface">Interactive Sessions</h1>
                        <p className="text-on-surface/50 font-medium text-xl max-w-2xl">
                            Hands-on magical rooms where you can create, build, and explore live adventures!
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {sessions.map((session, i) => (
                        <motion.div
                            key={session.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={session.available ? { y: -10 } : {}}
                            onClick={() => {
                                if (session.available) {
                                    if (session.id === 'story-world') {
                                        navigate('/story-world');
                                    } else if (session.id === 'tug-of-war') {
                                        navigate('/games/tug-of-war');
                                    } else {
                                        navigate(`/learn/${session.id}`);
                                    }
                                }
                            }}
                            className={`group relative overflow-hidden ${session.lightColor} rounded-[3.5rem] p-12 border-2 ${session.borderColor} ${session.available ? 'cursor-pointer shadow-xl' : 'cursor-not-allowed opacity-70'} transition-all`}
                        >
                            {!session.available && (
                                <div className="absolute top-8 right-8 px-4 py-1.5 rounded-full bg-on-surface/5 border border-on-surface/10 text-[10px] font-black uppercase tracking-widest text-on-surface/30 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-slate-300"></span>
                                    Coming Soon
                                </div>
                            )}

                            <div className="flex flex-col md:flex-row items-center gap-10">
                                <div className={`w-32 h-32 shrink-0 rounded-[2.5rem] ${session.color} flex items-center justify-center text-white shadow-2xl shadow-primary/10 group-hover:scale-110 transition-transform duration-500`}>
                                    <session.icon size={56} />
                                </div>
                                <div className="text-center md:text-left space-y-4">
                                    <h2 className="text-3xl font-black font-headline tracking-tight">{session.title}</h2>
                                    <p className="text-on-surface/50 font-bold leading-relaxed">
                                        {session.description}
                                    </p>
                                    {session.available ? (
                                        <button className={`mt-4 px-8 py-3 rounded-full ${session.color} text-white font-black text-xs uppercase tracking-widest shadow-lg hover:scale-105 transition-all`}>
                                            Enter Room
                                        </button>
                                    ) : (
                                        <div className="mt-4 flex items-center justify-center md:justify-start gap-2 text-[10px] font-black uppercase text-on-surface/30">
                                            Stay Tuned for Updates
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Decorative Background Element */}
                            <div className="absolute -right-10 -bottom-10 opacity-5 rotate-12">
                                <session.icon size={200} />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Live Banner */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="mt-24 p-12 bg-gradient-to-r from-primary to-orange-600 rounded-[4rem] text-white flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <div className="relative z-10 flex flex-col gap-4 text-center md:text-left max-w-xl">
                        <div className="flex items-center justify-center md:justify-start gap-3">
                            <Rocket className="animate-bounce" />
                            <span className="text-xs font-black uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">New Update</span>
                        </div>
                        <h3 className="text-4xl lg:text-5xl font-black font-headline tracking-tighter">Live Journey: The Sea <br/> Adventure Room</h3>
                        <p className="text-white/80 font-bold text-lg leading-relaxed">Join Coach Sarah this Sunday for a live drawing and storytelling session about the deep blue sea!</p>
                    </div>
                    <button className="relative z-10 px-12 py-6 bg-white text-primary rounded-full font-black text-xl shadow-2xl hover:scale-105 active:scale-95 transition-all">
                        REMIND ME
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default InteractiveSessions;
