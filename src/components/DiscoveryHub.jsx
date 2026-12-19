import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import BookScene3D from './BookScene3D';
import PuzzleCube3D from './PuzzleCube3D';
import CreativePaint3D from './CreativePaint3D';
import ProgressScene3D from './ProgressScene3D';
import AchievementCard from './AchievementCard';

const DiscoveryHub = () => {
    const navigate = useNavigate();
    const { isDarkMode } = useTheme();
    return (
        <section id="activities" className="px-8 lg:px-24 py-32 z-10 relative">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col gap-4 mb-24 items-center text-center reveal">
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-primary font-label">Interactive Universe</span>
                    <h2 className="text-6xl lg:text-7xl font-black font-headline text-editorial-tight dark:text-white">The Discovery Hub</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {/* Smart Sheets */}
                    <div onClick={() => navigate('/learn/smart-sheets')} className="md:col-span-2 group relative overflow-hidden bg-white rounded-[3rem] p-12 flex flex-col justify-between min-h-[500px] shadow-2xl shadow-primary/5 card-3d border border-outline-variant reveal-left cursor-pointer">
                        <div className="flex justify-between items-start z-10">
                            <div className="flex flex-col gap-6 max-w-md">
                                <div className="w-20 h-20 rounded-[2rem] bg-primary/10 dark:bg-white/10 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-5xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>description</span>
                                </div>
                                <h3 className="text-5xl font-black font-headline tracking-tighter dark:text-white">Smart Sheets</h3>
                                <p className="text-on-surface/60 dark:text-white/60 text-xl leading-relaxed font-medium">
                                    Experience 2,000+ interactive exercises that bring phonics and logic to life.
                                </p>
                            </div>
                        </div>
                        {/* 3D Book Scene */}
                        <div className="absolute right-0 bottom-0 w-[52%] pointer-events-none group-hover:scale-105 transition-transform duration-700">
                            <BookScene3D />
                        </div>
                    </div>

                    {/* 3D Puzzles */}
                    <div onClick={() => navigate('/learn/3d-puzzles')} className="bg-primary/5 rounded-[3rem] p-12 flex flex-col gap-6 card-3d shadow-xl group overflow-hidden border border-primary/10 reveal-zoom-in cursor-pointer">
                        <div className="relative z-10">
                            <div className="w-20 h-20 rounded-[2rem] bg-primary/20 flex items-center justify-center">
                                <span className="material-symbols-outlined text-5xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>extension</span>
                            </div>
                            <h3 className="text-4xl font-black font-headline text-on-surface dark:text-white mt-8 tracking-tighter">3D Puzzles</h3>
                            <p className="text-on-surface/60 dark:text-white/60 text-lg leading-relaxed mt-4 font-medium">
                                Sharpen critical thinking with digital blocks.
                            </p>
                        </div>
                        {/* 3D Cube */}
                        <div className="mt-auto">
                            <PuzzleCube3D />
                        </div>

                    </div>

                    {/* Creative Lab */}
                    <div onClick={() => navigate('/learn/creative-lab')} className="text-white rounded-[3rem] p-12 flex flex-col gap-6 card-3d shadow-2xl overflow-hidden group reveal-right relative cursor-pointer" style={{ background: 'rgb(255 152 0)' }}>
                        <div className="relative z-20">
                            <div className="w-20 h-20 rounded-[2rem] bg-white/20 flex items-center justify-center">
                                <span className="material-symbols-outlined text-5xl text-white" style={{ fontVariationSettings: "'FILL' 1" }}>palette</span>
                            </div>
                            <h3 className="text-4xl font-black font-headline mt-8 tracking-tighter">Creative Lab</h3>
                            <p className="text-white/80 text-lg leading-relaxed mt-4 font-medium">
                                Hands-on activities that turn your room into a workshop.
                            </p>
                        </div>
                        {/* Paint Animation */}
                        <div className="mt-auto relative z-10">
                            <CreativePaint3D />
                        </div>
                    </div>

                    {/* Adventure Path (Maze) */}
                    <div onClick={() => navigate('/adventure-path')} className="group relative overflow-hidden bg-white rounded-[3rem] p-12 flex flex-col justify-between min-h-[500px] shadow-2xl shadow-primary/5 card-3d border border-outline-variant reveal-left cursor-pointer">
                        <div className="flex justify-between items-start z-10">
                            <div className="flex flex-col gap-6 max-w-md">
                                <div className="w-20 h-20 rounded-[2rem] bg-secondary/10 dark:bg-white/10 flex items-center justify-center" style={{ backgroundColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(76, 175, 80, 0.1)' }}>
                                    <span className="material-symbols-outlined text-5xl text-green-500 dark:text-green-400" style={{ fontVariationSettings: "'FILL' 1" }}>route</span>
                                </div>
                                <h3 className="text-5xl font-black font-headline tracking-tighter dark:text-white">Adventure Path</h3>
                                <p className="text-on-surface/60 dark:text-white/60 text-xl leading-relaxed font-medium">
                                    Help our friend find the way to school in this interactive 3D maze challenge.
                                </p>
                            </div>
                        </div>
                        {/* 3D Maze Preview Logic or Icon */}
                        <div className="absolute right-[-10%] bottom-[-5%] w-[65%] pointer-events-none group-hover:scale-110 transition-transform duration-700 opacity-80">
                            <div className="relative">
                                {/* Using a themed vector/shape placeholder since rendering full 3D here might be heavy */}
                                <div className="w-full aspect-square bg-gradient-to-tr from-green-500/20 to-emerald-500/10 rounded-full blur-3xl absolute inset-0" />
                                <span className="material-symbols-outlined text-[20rem] text-green-500/20" style={{ fontVariationSettings: "'FILL' 1" }}>map</span>
                            </div>
                        </div>
                        <div className="mt-auto relative z-10 flex items-center gap-2">
                            <div className="bg-green-500 text-white px-6 py-2 rounded-full font-black text-sm shadow-lg shadow-green-500/20">
                                Start Quest
                            </div>
                        </div>
                    </div>

                    {/* Progress / Achievement card — right of Creative Lab */}
                    <div onClick={() => navigate('/dashboard')} className="group relative overflow-hidden bg-white rounded-[3rem] p-10 flex flex-col justify-between min-h-[360px] shadow-2xl shadow-primary/5 card-3d border border-outline-variant reveal-zoom-out cursor-pointer">
                        <div className="flex flex-col gap-5 z-10">
                            <div className="w-16 h-16 rounded-[1.5rem] bg-primary/10 dark:bg-white/10 flex items-center justify-center">
                                <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>insights</span>
                            </div>
                            <h3 className="text-3xl font-black font-headline tracking-tighter dark:text-white">Progress Tracker</h3>
                            <p className="text-on-surface/60 dark:text-white/60 text-base leading-relaxed font-medium">
                                Watch your child's skills grow with real-time subject reports.
                            </p>
                        </div>
                        <div className="mt-auto">
                            <ProgressScene3D />
                        </div>
                    </div>

                    {/* Achievement Badges card */}
                    <AchievementCard />

                </div>
            </div>
        </section>
    );
};

export default DiscoveryHub;
