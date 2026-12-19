import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Play, Pause, SkipForward, SkipBack, Volume2, Maximize2, Minimize2, Sparkles, BookOpen } from 'lucide-react';
import { createAvatar } from '@dicebear/core';
import { adventurer } from '@dicebear/collection';
import CartoonStoryTeller from './CartoonStoryTeller';
import './StoryWorld.css';

// Using local artifact paths for images if available
const NATURE_BG = '/brain/f443e7fb-c7b9-445b-86d7-0a6c28027730/nature_bg_1777616803781.png';
const KID_CHARACTER = '/brain/f443e7fb-c7b9-445b-86d7-0a6c28027730/kid_character_1777616822462.png';

const stories = [
    {
        id: 'lion-mouse',
        title: 'The Lion & The Mouse',
        description: 'A tiny mouse helps a mighty lion, proving that even the smallest friends can be the greatest helpers.',
        duration: '4:15',
        color: 'from-orange-400 to-red-500',
        seed: 'Leo'
    },
    {
        id: 'thirsty-crow',
        title: 'The Thirsty Crow',
        description: 'A clever crow figures out how to drink water from a tall pitcher by dropping pebbles one by one.',
        duration: '3:45',
        color: 'from-blue-400 to-indigo-500',
        seed: 'Felix'
    },
    {
        id: 'hare-tortoise',
        title: 'Hare & The Tortoise',
        description: 'Slow and steady wins the race! See how the patient tortoise beats the overconfident hare.',
        duration: '5:20',
        color: 'from-green-400 to-emerald-600',
        seed: 'Lucky'
    },
    {
        id: 'boy-wolf',
        title: 'The Boy Who Cried Wolf',
        description: 'A shepherd boy learns the hard way that telling the truth is always better than playing tricks.',
        duration: '4:30',
        color: 'from-yellow-400 to-orange-500',
        seed: 'Milo'
    },
    {
        id: 'ugly-duckling',
        title: 'The Ugly Duckling',
        description: 'A little bird discovers his true beauty and finds where he truly belongs.',
        duration: '6:10',
        color: 'from-cyan-400 to-blue-500',
        seed: 'Oliver'
    }
];

const StoryWorld = () => {
    const navigate = useNavigate();
    const [activeStoryIndex, setActiveStoryIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [progress, setProgress] = useState(0);
    const containerRef = useRef(null);

    const activeStory = stories[activeStoryIndex];

    const togglePlay = () => {
        if (!isPlaying) {
            setIsPlaying(true);
            if (window.speechSynthesis.paused) {
                window.speechSynthesis.resume();
            } else {
                const text = `Now reading... ${activeStory.title}. ${activeStory.description}`;
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.rate = 0.85; // Slower for kids
                utterance.pitch = 1.2; // Friendly pitch
                
                utterance.onend = () => {
                    setIsPlaying(false);
                    setProgress(0);
                };
                
                window.speechSynthesis.cancel();
                window.speechSynthesis.speak(utterance);
            }
        } else {
            setIsPlaying(false);
            window.speechSynthesis.pause();
        }
    };

    const handleNext = () => {
        setActiveStoryIndex((prev) => (prev + 1) % stories.length);
        setIsPlaying(false);
        setProgress(0);
        window.speechSynthesis.cancel();
    };

    const handlePrev = () => {
        setActiveStoryIndex((prev) => (prev - 1 + stories.length) % stories.length);
        setIsPlaying(false);
        setProgress(0);
        window.speechSynthesis.cancel();
    };

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            containerRef.current?.requestFullscreen();
            setIsFullscreen(true);
        } else {
            document.exitFullscreen();
            setIsFullscreen(false);
        }
    };

    // Cleanup on unmount or active story change
    useEffect(() => {
        window.speechSynthesis.cancel();
        return () => window.speechSynthesis.cancel();
    }, [activeStoryIndex]);

    // Simulate progress
    useEffect(() => {
        let interval;
        if (isPlaying) {
            interval = setInterval(() => {
                setProgress(p => {
                    if (p >= 100) {
                        setIsPlaying(false);
                        return 0;
                    }
                    // Simulate progress filling over 15 seconds (average read time)
                    return p + (100 / (15 * 20)); 
                });
            }, 50);
        }
        return () => clearInterval(interval);
    }, [isPlaying]);

    return (
        <div ref={containerRef} className="story-world-container min-h-screen relative overflow-hidden bg-sky-100 flex items-center justify-center">
            {/* Nature Background */}
            <div className="absolute inset-0 z-0">
                <img 
                    src={NATURE_BG} 
                    alt="Nature Background" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.classList.add('fallback-bg');
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-white/40"></div>
                {/* Flowing River Overlay if no image */}
                <div className="river-overlay"></div>
            </div>

            {/* Back Button */}
            <motion.button 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => navigate('/interactive')}
                className="absolute top-6 left-6 z-50 w-12 h-12 bg-white hover:bg-gray-100 cartoon-btn rounded-full flex items-center justify-center text-slate-800"
            >
                <ChevronLeft size={28} strokeWidth={3} />
            </motion.button>

            {/* Fullscreen Button */}
            <motion.button 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={toggleFullscreen}
                className="absolute top-6 right-6 z-50 w-12 h-12 bg-white hover:bg-gray-100 cartoon-btn rounded-full flex items-center justify-center text-slate-800"
            >
                {isFullscreen ? <Minimize2 size={24} strokeWidth={3} /> : <Maximize2 size={24} strokeWidth={3} />}
            </motion.button>

            {/* Main Content Area */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-12 h-full min-h-screen">
                
                {/* Left Side: Character */}
                <div className="w-full md:w-1/2 flex justify-center items-center relative mt-16 md:mt-0">
                    <motion.div
                        animate={{ 
                            y: [0, -15, 0],
                            rotate: isPlaying ? [-1, 1, -1] : 0
                        }}
                        transition={{ 
                            duration: isPlaying ? 2 : 4, 
                            repeat: Infinity, 
                            ease: "easeInOut" 
                        }}
                        className="relative z-20 w-[300px] h-[300px] md:w-[450px] md:h-[450px]"
                    >
                        {/* Glow effect */}
                        <div className={`absolute inset-0 rounded-full blur-3xl opacity-40 transition-colors duration-700 bg-gradient-to-r ${activeStory.color}`}></div>
                        
                        <CartoonStoryTeller isTalking={isPlaying} />

                        {/* Magical particles when playing */}
                        <AnimatePresence>
                            {isPlaying && (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute -top-10 -right-10 text-yellow-400"
                                >
                                    <Sparkles size={64} className="animate-pulse" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>

                {/* Right Side: Media Player & Story Selector */}
                <div className="w-full md:w-1/2 max-w-xl flex flex-col gap-6">
                    {/* Media Player Glass Card */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-panel p-8 rounded-[3rem] shadow-2xl relative overflow-hidden"
                    >
                        {/* Dynamic Background Hint */}
                        <div className={`absolute inset-0 opacity-10 bg-gradient-to-br ${activeStory.color} transition-all duration-700`}></div>
                        
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${activeStory.color} shadow-xl flex items-center justify-center mb-6 transform transition-transform ${isPlaying ? 'scale-110' : ''}`}>
                                <img 
                                    src={createAvatar(adventurer, { seed: activeStory.seed, backgroundColor: ['transparent'] }).toDataUri()} 
                                    alt="Story Character" 
                                    className="w-16 h-16 object-contain drop-shadow-md"
                                />
                            </div>
                            
                            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-3 tracking-tight">
                                {activeStory.title}
                            </h2>
                            <p className="text-slate-600 font-medium mb-8 leading-relaxed px-4">
                                {activeStory.description}
                            </p>

                            {/* 4K Audio Badge */}
                            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/50 backdrop-blur-sm border border-white/50 mb-8 shadow-sm">
                                <Volume2 size={16} className="text-primary" />
                                <span className="text-[11px] font-black tracking-widest uppercase text-slate-700">4K Spatial Audio</span>
                            </div>

                            {/* Progress Bar */}
                            <div className="w-full space-y-2 mb-8">
                                <div className="h-3 bg-white/40 rounded-full overflow-hidden shadow-inner border border-white/20">
                                    <motion.div 
                                        className={`h-full rounded-full bg-gradient-to-r ${activeStory.color}`}
                                        style={{ width: `${progress}%` }}
                                        layout
                                    />
                                </div>
                                <div className="flex justify-between text-xs font-bold text-slate-500 tabular-nums">
                                    <span>{Math.floor(progress / 100 * parseFloat(activeStory.duration.replace(':', '.')))}:{(Math.floor((progress / 100 * parseFloat(activeStory.duration.replace(':', '.')) * 60) % 60)).toString().padStart(2, '0')}</span>
                                    <span>{activeStory.duration}</span>
                                </div>
                            </div>

                            {/* Controls */}
                            <div className="flex items-center justify-center gap-6">
                                <button onClick={handlePrev} className="w-14 h-14 rounded-full bg-white hover:bg-gray-100 cartoon-btn flex items-center justify-center text-slate-800">
                                    <SkipBack size={24} fill="currentColor" />
                                </button>
                                
                                <button 
                                    onClick={togglePlay} 
                                    className={`w-20 h-20 rounded-full cartoon-btn flex items-center justify-center text-white bg-gradient-to-br ${activeStory.color}`}
                                >
                                    {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-2" />}
                                </button>

                                <button onClick={handleNext} className="w-14 h-14 rounded-full bg-white hover:bg-gray-100 cartoon-btn flex items-center justify-center text-slate-800">
                                    <SkipForward size={24} fill="currentColor" />
                                </button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Story Carousel */}
                    <div className="glass-panel p-4 rounded-[2rem] flex items-center gap-3 overflow-x-auto no-scrollbar shadow-lg border border-white/40">
                        {stories.map((story, idx) => (
                            <button
                                key={story.id}
                                onClick={() => {
                                    setActiveStoryIndex(idx);
                                    setIsPlaying(false);
                                    setProgress(0);
                                    window.speechSynthesis.cancel();
                                }}
                                className={`flex-shrink-0 relative overflow-hidden rounded-[1.5rem] transition-all duration-300 ${
                                    activeStoryIndex === idx 
                                        ? 'w-48 h-20 bg-white cartoon-border scale-100 opacity-100' 
                                        : 'w-20 h-20 bg-white opacity-70 hover:opacity-100 border-4 border-black'
                                } flex items-center justify-center group`}
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${story.color} opacity-10 group-hover:opacity-20`}></div>
                                
                                <div className="flex items-center gap-3 px-3 relative z-10 w-full">
                                    <div className="flex-shrink-0 w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shadow-sm">
                                        <img 
                                            src={createAvatar(adventurer, { seed: story.seed, backgroundColor: ['transparent'] }).toDataUri()} 
                                            alt={story.title} 
                                            className="w-8 h-8 object-contain"
                                        />
                                    </div>
                                    {activeStoryIndex === idx && (
                                        <div className="flex flex-col items-start truncate">
                                            <span className="text-xs font-black text-slate-800 truncate w-full">{story.title}</span>
                                            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                                                <BookOpen size={10} /> Story {idx + 1}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StoryWorld;
