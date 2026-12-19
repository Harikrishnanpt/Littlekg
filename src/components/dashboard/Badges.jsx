import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, Star, Shield, Zap, Sparkles, Loader2 } from 'lucide-react';
import axios from 'axios';

const BadgesCabinet = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    const badgeStyles = {
        rocket: { icon: Zap, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100', label: 'Space Explorer' },
        abc: { icon: Star, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-100', label: 'Alpha Hero' },
        calculate: { icon: Trophy, color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-100', label: 'Math Whiz' },
        shield: { icon: Shield, color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-100', label: 'Safety First' },
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('/api/user/progress');
                setData(response.data);
            } catch (err) {
                console.error('Failed to fetch progress/badges:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="animate-spin text-primary" size={48} />
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-32 pb-20 px-8 lg:px-24">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col items-center text-center mb-20 gap-6">
                    <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center text-white shadow-2xl shadow-yellow-200"
                    >
                        <Award size={48} />
                    </motion.div>
                    <div>
                        <h1 className="text-6xl font-black font-headline tracking-tighter text-on-surface">Trophy Cabinet</h1>
                        <p className="text-on-surface/50 font-medium text-xl mt-2">Check out all the magical badges you've earned on your journey!</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {data?.badges.map((badge, i) => {
                        const style = badgeStyles[badge.icon] || badgeStyles.abc;
                        const IconComponent = style.icon;

                        return (
                            <motion.div
                                key={badge.id}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={badge.earned ? { y: -10, rotate: 2 } : {}}
                                className={`relative rounded-[2.5rem] p-8 flex flex-col items-center gap-6 border-4 transition-all duration-500 ${badge.earned ? `${style.bg} ${style.border} shadow-xl shadow-primary/5` : 'bg-slate-50 border-slate-100 grayscale opacity-40'}`}
                            >
                                <div className={`w-24 h-24 rounded-[2rem] flex items-center justify-center relative ${badge.earned ? 'bg-white shadow-lg' : 'bg-slate-200'}`}>
                                    <IconComponent size={40} className={badge.earned ? style.color : 'text-slate-400'} />
                                    {badge.earned && (
                                        <motion.div 
                                            animate={{ rotate: 360 }}
                                            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                                            className="absolute -top-2 -right-2 text-yellow-400"
                                        >
                                            <Sparkles size={24} />
                                        </motion.div>
                                    )}
                                </div>
                                
                                <div className="text-center">
                                    <h3 className={`text-xl font-black tracking-tight ${badge.earned ? 'text-on-surface' : 'text-slate-400'}`}>
                                        {badge.name}
                                    </h3>
                                    <p className={`text-[10px] font-black uppercase tracking-[0.2em] mt-1 ${badge.earned ? style.color : 'text-slate-300'}`}>
                                        {style.label}
                                    </p>
                                </div>

                                {!badge.earned && (
                                    <div className="mt-2 px-4 py-1.5 rounded-full bg-slate-200 text-[8px] font-black uppercase tracking-widest text-slate-500">
                                        Locked
                                    </div>
                                )}
                                
                                {badge.earned && (
                                    <motion.div 
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="absolute top-4 right-4 text-green-500"
                                    >
                                        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm">
                                            <Sparkles size={12} />
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>

                <div className="mt-24 p-12 bg-white/70 backdrop-blur-xl rounded-[3rem] border border-white shadow-2xl flex flex-col items-center gap-8">
                     <div className="text-center">
                        <h2 className="text-3xl font-black mb-2 tracking-tight">How to earn more?</h2>
                        <p className="text-on-surface/50 font-medium">Keep completing activities in your Syllabus Book to unlock new trophies!</p>
                     </div>
                     <div className="flex gap-4">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-300">
                                <Award size={20} />
                            </div>
                        ))}
                     </div>
                </div>
            </div>
        </div>
    );
};

export default BadgesCabinet;
