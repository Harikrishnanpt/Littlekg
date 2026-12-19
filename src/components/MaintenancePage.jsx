import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Sparkles, Clock } from 'lucide-react';

const MaintenancePage = () => {
    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8 lg:p-24 overflow-hidden relative">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <motion.div 
                    animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0]
                    }} 
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-20 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
                />
                <motion.div 
                    animate={{ 
                        scale: [1, 1.3, 1],
                        rotate: [0, -45, 0]
                    }} 
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute -bottom-40 -right-40 w-[30rem] h-[30rem] bg-orange-200/20 rounded-full blur-[100px]"
                />
            </div>

            <div className="max-w-4xl w-full text-center relative z-10 flex flex-col items-center gap-10">
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="relative"
                >
                    <div className="w-48 h-48 rounded-[3rem] bg-white shadow-2xl flex items-center justify-center text-primary relative z-10">
                        <Rocket size={80} className="animate-bounce" />
                    </div>
                    <motion.div 
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute -top-8 -right-8 text-orange-400"
                    >
                        <Sparkles size={48} />
                    </motion.div>
                </motion.div>

                <div className="space-y-6">
                    <h1 className="text-6xl lg:text-8xl font-black font-headline tracking-tighter text-on-surface">
                        Adding some <span className="text-primary">Magic!</span>
                    </h1>
                    <p className="text-xl lg:text-2xl text-on-surface/50 font-medium max-w-2xl mx-auto leading-relaxed">
                        We are currently upgrading the LittleKG universe to bring even more 3D fun to our little explorers.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-6 mt-4">
                    <div className="px-8 py-4 rounded-3xl bg-white shadow-xl border border-outline-variant flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <Clock size={24} />
                        </div>
                        <span className="font-black text-on-surface">Back in 2 Hours</span>
                    </div>
                    <p className="text-on-surface/30 font-bold text-sm">Thank you for your patience! ✨</p>
                </div>

                <div className="pt-20 opacity-30">
                    <h2 className="text-3xl font-black font-headline tracking-widest uppercase text-on-surface/40">LittleKG</h2>
                </div>
            </div>
        </div>
    );
};

export default MaintenancePage;
