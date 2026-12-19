import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, PieChart, Activity, Zap, TrendingUp, Calendar, Loader2, Star } from 'lucide-react';
import axios from 'axios';

const ProgressReport = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('/api/user/progress');
                setData(response.data);
            } catch (err) {
                console.error('Failed to fetch progress data:', err);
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

    const completionRate = data?.summary?.total_available 
        ? Math.round((data.summary.total_completed / data.summary.total_available) * 100) 
        : 0;

    return (
        <div className="min-h-screen pt-32 pb-20 px-8 lg:px-24">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row justify-between items-end gap-10 mb-16">
                    <div>
                        <motion.span 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            className="text-xs font-black uppercase tracking-[0.3em] text-primary"
                        >
                            Your Adventure Report
                        </motion.span>
                        <h1 className="text-6xl font-black font-headline tracking-tighter mt-2">See How You <br/> Grow!</h1>
                    </div>
                    
                    {/* Overall Score Circle */}
                    <div className="bg-white rounded-[3rem] p-10 flex items-center gap-10 shadow-2xl shadow-primary/5 border border-outline-variant">
                        <div className="relative w-32 h-32 flex items-center justify-center">
                            <svg className="w-full h-full -rotate-90">
                                <circle cx="64" cy="64" r="58" fill="transparent" stroke="currentColor" strokeWidth="12" className="text-primary/10" />
                                <motion.circle 
                                    cx="64" cy="64" r="58" fill="transparent" stroke="currentColor" strokeWidth="12" 
                                    strokeDasharray={364.4}
                                    initial={{ strokeDashoffset: 364.4 }}
                                    animate={{ strokeDashoffset: 364.4 - (364.4 * completionRate) / 100 }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    className="text-primary"
                                    strokeLinecap="round"
                                />
                            </svg>
                            <span className="absolute text-3xl font-black text-on-surface">{completionRate}%</span>
                        </div>
                        <div>
                            <p className="text-xs font-black uppercase tracking-widest text-on-surface/30">Total Progress</p>
                            <p className="text-2xl font-black text-on-surface">Wonderful Job!</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Subject Completion Grid */}
                    <div className="lg:col-span-2 space-y-10">
                        <div className="bg-white rounded-[3rem] p-12 border border-outline-variant shadow-xl">
                            <h2 className="text-2xl font-black font-headline mb-10 flex items-center gap-3">
                                <Activity className="text-primary" />
                                Subject Mastery
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                                {data?.progress.map((mod) => (
                                    <div key={mod.id} className="space-y-4">
                                        <div className="flex justify-between items-end px-2">
                                            <span className="font-black text-on-surface tracking-tight">{mod.title}</span>
                                            <span className="text-sm font-black text-primary">{Math.round((mod.completed_count / (mod.total_activities || 1)) * 100)}%</span>
                                        </div>
                                        <div className="h-4 bg-primary/5 rounded-full overflow-hidden border border-primary/5">
                                            <motion.div 
                                                initial={{ width: 0 }}
                                                animate={{ width: `${(mod.completed_count / (mod.total_activities || 1)) * 100}%` }}
                                                transition={{ duration: 1, delay: 0.5 }}
                                                className="h-full bg-gradient-to-r from-primary to-orange-500 rounded-full"
                                            />
                                        </div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-on-surface/30 text-right">
                                            {mod.completed_count} / {mod.total_activities} Activities
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Activity Mock */}
                        <div className="bg-primary text-white rounded-[3rem] p-12 shadow-2xl shadow-primary/20 relative overflow-hidden group">
                             <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:scale-110 transition-transform duration-1000"></div>
                             <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                                <div className="space-y-4 text-center md:text-left">
                                    <div className="flex items-center justify-center md:justify-start gap-3">
                                        <Zap className="fill-white" size={24} />
                                        <span className="text-xs font-black uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">New Milestone!</span>
                                    </div>
                                    <h3 className="text-4xl font-black font-headline tracking-tighter">You're on Fire!</h3>
                                    <p className="text-white/80 font-bold max-w-md">You completed {data?.summary?.total_completed} activities this month. Keep going to reach the top!</p>
                                </div>
                                <div className="flex gap-4">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                                            <Star size={32} />
                                        </div>
                                    ))}
                                </div>
                             </div>
                        </div>
                    </div>

                    {/* Quick Stats Sidebar */}
                    <div className="space-y-10">
                        <div className="bg-white rounded-[3rem] p-10 border border-outline-variant shadow-xl text-center">
                            <TrendingUp size={48} className="text-green-500 mx-auto mb-6" />
                            <h3 className="text-2xl font-black mb-2 tracking-tight">Active Days</h3>
                            <p className="text-5xl font-black text-on-surface mb-2">14</p>
                            <p className="text-on-surface/40 font-bold text-sm">Days of learning adventure!</p>
                        </div>

                        <div className="bg-white rounded-[3rem] p-10 border border-outline-variant shadow-xl text-center">
                            <Calendar size={48} className="text-blue-500 mx-auto mb-6" />
                            <h3 className="text-2xl font-black mb-2 tracking-tight">Time Spent</h3>
                            <p className="text-5xl font-black text-on-surface mb-2">8.5</p>
                            <p className="text-on-surface/40 font-bold text-sm">Hours exploring new worlds!</p>
                        </div>

                        <div className="bg-orange-50 rounded-[2.5rem] p-8 border border-orange-100 text-center relative overflow-hidden">
                             <div className="relative z-10">
                                <h4 className="text-orange-600 font-black uppercase text-[10px] tracking-widest mb-4">Parent Note</h4>
                                <p className="text-orange-800/70 font-bold text-sm leading-relaxed">
                                    Your child is showing exceptional progress in <strong>Phonics</strong> and <strong>Numbers</strong>. 
                                    Encourage them to explore the <strong>Creative Lab</strong> next!
                                </p>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProgressReport;
