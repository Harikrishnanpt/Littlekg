import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Features = () => {
    const { isDarkMode } = useTheme();
    return (
        <section id="features" className="px-8 lg:px-24 py-32 z-10 relative overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-24 items-center">
                <div className="w-full lg:w-1/2 grid grid-cols-2 gap-8 relative reveal-left">
                    <div className="absolute inset-0 bg-primary/10 blur-[120px] rounded-full"></div>
                    <div className="flex flex-col gap-5 p-10 bg-white/90 dark:bg-white/5 backdrop-blur-xl rounded-[2.5rem] mt-12 shadow-xl dark:shadow-none border border-primary/5 dark:border-white/10 card-3d">
                        <span className="material-symbols-outlined text-5xl text-primary">auto_awesome</span>
                        <h4 className="font-black font-headline text-xl dark:text-white">Ultra Engaging</h4>
                        <p className="text-sm text-on-surface/60 dark:text-white/60 font-medium">3D depth keeps curiosity peaking.</p>
                    </div>
                    <div className="flex flex-col gap-5 p-10 bg-white/90 dark:bg-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-xl dark:shadow-none border border-primary/5 dark:border-white/10 card-3d">
                        <span className="material-symbols-outlined text-5xl text-primary">shield</span>
                        <h4 className="font-black font-headline text-xl dark:text-white">Safe Harbor</h4>
                        <p className="text-sm text-on-surface/60 dark:text-white/60 font-medium">Ad-free, secure exploration.</p>
                    </div>
                    <div className="flex flex-col gap-5 p-10 bg-white/90 dark:bg-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-xl dark:shadow-none border border-primary/5 dark:border-white/10 card-3d">
                        <span className="material-symbols-outlined text-5xl text-primary">trending_up</span>
                        <h4 className="font-black font-headline text-xl dark:text-white">Progress Map</h4>
                        <p className="text-sm text-on-surface/60 dark:text-white/60 font-medium">Real-time developmental data.</p>
                    </div>
                    <div className="flex flex-col gap-5 p-10 bg-white/90 dark:bg-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-xl dark:shadow-none border border-primary/5 dark:border-white/10 card-3d -mt-12">
                        <span className="material-symbols-outlined text-5xl text-primary">favorite</span>
                        <h4 className="font-black font-headline text-xl dark:text-white">Guilt-Free</h4>
                        <p className="text-sm text-on-surface/60 dark:text-white/60 font-medium">Screen time that truly nourishes.</p>
                    </div>
                </div>

                <div className="w-full lg:w-1/2 flex flex-col gap-10 reveal-right">
                    <h2 className="text-6xl lg:text-7xl font-black font-headline leading-[0.9] tracking-tighter dark:text-white">Beyond Just <br /><span className="text-primary">An App</span></h2>
                    <p className="text-2xl text-on-surface/60 dark:text-white/60 leading-relaxed font-medium">
                        We've built a tactile digital universe where learning feels like play. Our 3D-first approach captures attention and fosters discovery.
                    </p>
                    <ul className="flex flex-col gap-6">
                        <li className="flex gap-6 items-center group">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 dark:bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-primary font-black">check</span>
                            </div>
                            <span className="text-on-surface dark:text-white font-black text-xl tracking-tight">Curriculum-aligned for ages 3-7</span>
                        </li>
                        <li className="flex gap-6 items-center group">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 dark:bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-primary font-black">check</span>
                            </div>
                            <span className="text-on-surface dark:text-white font-black text-xl tracking-tight">Adaptive 3D responsive interface</span>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Features;
