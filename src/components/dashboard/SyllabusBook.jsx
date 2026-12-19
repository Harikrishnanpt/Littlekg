import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ChevronRight, Star, Sparkles, Rocket, Palette, BrainCircuit, CheckCircle2 } from 'lucide-react';

const subjects = [
    { 
        id: 'letters', 
        name: 'Magic Letters', 
        icon: 'abc', 
        category: 'Foundations',
        unit: 'Unit 01',
        progress: 85,
        color: 'from-orange-400 to-orange-600', 
        accent: 'text-orange-500',
        lightColor: 'bg-orange-50/50',
        borderColor: 'border-orange-100',
        description: 'Learn A-Z with phonics and fun tracings!' 
    },
    { 
        id: 'regional_letters', 
        name: 'Regional Letters', 
        icon: 'language', 
        category: 'Foundations',
        unit: 'Unit 01 B',
        progress: 0,
        color: 'from-fuchsia-400 to-fuchsia-600', 
        accent: 'text-fuchsia-500',
        lightColor: 'bg-fuchsia-50/50',
        borderColor: 'border-fuchsia-100',
        description: 'Learn Malayalam and Tamil letters!' 
    },
    { 
        id: 'numbers', 
        name: 'Counting Stars', 
        icon: 'calculate', 
        category: 'Foundations',
        unit: 'Unit 02',
        progress: 40,
        color: 'from-blue-400 to-blue-600', 
        accent: 'text-blue-500',
        lightColor: 'bg-blue-50/50',
        borderColor: 'border-blue-100',
        description: 'Explore numbers 1-50 and simple math.' 
    },
    { 
        id: 'shapes', 
        name: 'Shape World', 
        icon: 'grid_view', 
        category: 'Creativity',
        unit: 'Unit 03',
        progress: 100,
        color: 'from-purple-400 to-purple-600', 
        accent: 'text-purple-500',
        lightColor: 'bg-purple-50/50',
        borderColor: 'border-purple-100',
        description: 'Circles, squares, and patterns everywhere!' 
    },
    { 
        id: 'colors', 
        name: 'Color Splash', 
        icon: 'palette', 
        category: 'Creativity',
        unit: 'Unit 04',
        progress: 60,
        color: 'from-pink-400 to-pink-600', 
        accent: 'text-pink-500',
        lightColor: 'bg-pink-50/50',
        borderColor: 'border-pink-100',
        description: 'Meet all the colors of the rainbow!' 
    },
    { 
        id: 'logic', 
        name: 'Brain Games', 
        icon: 'psychology', 
        category: 'Discovery',
        unit: 'Unit 05',
        progress: 10,
        color: 'from-green-400 to-green-600', 
        accent: 'text-green-500',
        lightColor: 'bg-green-50/50',
        borderColor: 'border-green-100',
        description: 'Puzzles and memory games for smart kids.' 
    },
    { 
        id: 'calendar', 
        name: 'Interactive Calendar', 
        icon: 'calendar_month', 
        category: 'Discovery',
        unit: 'Unit 06',
        progress: 0,
        color: 'from-cyan-400 to-cyan-600', 
        accent: 'text-cyan-500',
        lightColor: 'bg-cyan-50/50',
        borderColor: 'border-cyan-100',
        description: 'Learn the days and months!' 
    },
    { 
        id: 'calendar_3d', 
        name: '3D Calendar World', 
        icon: '3d_rotation', 
        category: 'Discovery',
        unit: 'Unit 06 B',
        progress: 0,
        color: 'from-emerald-400 to-emerald-600', 
        accent: 'text-emerald-500',
        lightColor: 'bg-emerald-50/50',
        borderColor: 'border-emerald-100',
        description: 'Months, days, and magical festivals in 3D!' 
    },
    { 
        id: 'climate', 
        name: 'Weather Wonders', 
        icon: 'partly_cloudy_day', 
        category: 'Discovery',
        unit: 'Unit 07',
        progress: 0,
        color: 'from-cyan-400 to-cyan-600', 
        accent: 'text-cyan-500',
        lightColor: 'bg-cyan-50/50',
        borderColor: 'border-cyan-100',
        description: 'Sunny skies, rainy clouds, and snowy days!' 
    },
    { 
        id: 'cozy_camp', 
        name: 'Cozy Camp Art', 
        icon: 'palette', 
        category: 'Creativity',
        unit: 'Unit 08',
        progress: 0,
        color: 'from-orange-400 to-orange-600', 
        accent: 'text-orange-500',
        lightColor: 'bg-orange-50/50',
        borderColor: 'border-orange-100',
        description: 'Paint a beautiful campfire scene with Kodi!' 
    },
    { 
        id: 'space_words', 
        name: 'Space Words', 
        icon: 'search', 
        category: 'Discovery',
        unit: 'Unit 09',
        progress: 0,
        color: 'from-blue-400 to-blue-600', 
        accent: 'text-blue-500',
        lightColor: 'bg-blue-50/50',
        borderColor: 'border-blue-100',
        description: 'Find the hidden words in the starry galaxy.' 
    },
    { 
        id: 'fruit_fizz', 
        name: 'Fruit Fizz', 
        icon: 'emoji_food_beverage', 
        category: 'Foundations',
        unit: 'Unit 10',
        progress: 0,
        color: 'from-green-400 to-green-600', 
        accent: 'text-green-500',
        lightColor: 'bg-green-50/50',
        borderColor: 'border-green-100',
        description: 'Add grapes and limes to make a tasty juice!' 
    },
    { 
        id: 'space_clock', 
        name: 'Space Clock', 
        icon: 'schedule', 
        category: 'Discovery',
        unit: 'Unit 11',
        progress: 0,
        color: 'from-purple-400 to-purple-600', 
        accent: 'text-purple-500',
        lightColor: 'bg-purple-50/50',
        borderColor: 'border-purple-100',
        description: 'Learn to read the time in outer space.' 
    },
    { 
        id: 'gorilla_tracing', 
        name: 'Jungle Tracing', 
        icon: 'draw', 
        category: 'Foundations',
        unit: 'Unit 12',
        progress: 0,
        color: 'from-emerald-400 to-emerald-600', 
        accent: 'text-emerald-500',
        lightColor: 'bg-emerald-50/50',
        borderColor: 'border-emerald-100',
        description: 'Trace letters with the friendly jungle gorilla.' 
    },
    { 
        id: 'forest_spelling', 
        name: 'Forest Spelling', 
        icon: 'spellcheck', 
        category: 'Foundations',
        unit: 'Unit 13',
        progress: 0,
        color: 'from-pink-400 to-pink-600', 
        accent: 'text-pink-500',
        lightColor: 'bg-pink-50/50',
        borderColor: 'border-pink-100',
        description: 'Spell simple words with your forest friends.' 
    },
    { 
        id: 'sky_math', 
        name: 'Sky Math', 
        icon: 'calculate', 
        category: 'Foundations',
        unit: 'Unit 14',
        progress: 0,
        color: 'from-cyan-400 to-cyan-600', 
        accent: 'text-cyan-500',
        lightColor: 'bg-cyan-50/50',
        borderColor: 'border-cyan-100',
        description: 'Practice vertical addition in the clouds.' 
    },
    { 
        id: 'story_time', 
        name: 'Story Time', 
        icon: 'menu_book', 
        category: 'Creativity',
        unit: 'Unit 15',
        progress: 0,
        color: 'from-fuchsia-400 to-fuchsia-600', 
        accent: 'text-fuchsia-500',
        lightColor: 'bg-fuchsia-50/50',
        borderColor: 'border-fuchsia-100',
        description: 'Read along with Leo and his amazing friends.' 
    }
];

const categories = [
    { id: 'Foundations', title: 'Start Here: The Foundations', icon: <Rocket className="w-8 h-8 text-orange-500" />, desc: 'Essential skills to begin your learning journey.' },
    { id: 'Creativity', title: 'Creative Explorers', icon: <Palette className="w-8 h-8 text-pink-500" />, desc: 'Discover shapes and colors in our artistic world.' },
    { id: 'Discovery', title: 'World Discovery', icon: <BrainCircuit className="w-8 h-8 text-cyan-500" />, desc: 'Logic, time, and the world around us.' }
];

const ProgressRing = ({ progress, color }) => {
    const radius = 30;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center w-16 h-16">
            <svg className="w-full h-full -rotate-90">
                <circle
                    className="text-slate-100"
                    strokeWidth="6"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx="32"
                    cy="32"
                />
                <circle
                    className={color}
                    strokeWidth="6"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx="32"
                    cy="32"
                />
            </svg>
            <span className="absolute text-[10px] font-black text-slate-800">{progress}%</span>
        </div>
    );
};

const SubjectCard = ({ sub, i, navigate }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
        whileHover={{ y: -15, scale: 1.02 }}
        onClick={() => navigate(`/learn/${sub.id}`)}
        className={`group relative bg-white/60 backdrop-blur-xl rounded-[3.5rem] p-8 border-2 ${sub.borderColor} cursor-pointer shadow-2xl shadow-slate-200/50 overflow-hidden flex flex-col justify-between h-[380px] transition-all duration-500 hover:shadow-primary/20`}
    >
        {/* Background Accent */}
        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${sub.color} opacity-[0.03] rounded-bl-full transition-all duration-700 group-hover:scale-150`}></div>
        
        <div>
            <div className="flex items-center justify-between mb-8">
                <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${sub.color} flex items-center justify-center text-white shadow-xl shadow-primary/20 group-hover:rotate-6 group-hover:scale-110 transition-all duration-500`}>
                    <span className="material-symbols-outlined text-4xl font-fill">{sub.icon}</span>
                </div>
                <div className="flex flex-col items-end">
                    <span className={`text-[10px] font-black uppercase tracking-widest ${sub.accent} mb-1`}>{sub.unit}</span>
                    <ProgressRing progress={sub.progress} color={sub.accent} />
                </div>
            </div>

            <h2 className="text-3xl font-black font-headline tracking-tighter text-slate-800 mb-3 group-hover:text-primary transition-colors">
                {sub.name}
            </h2>
            <p className="text-slate-500 font-bold leading-snug">
                {sub.description}
            </p>
        </div>

        <div className="flex items-center justify-between mt-auto">
            <div className={`flex items-center gap-2 font-black text-[11px] uppercase tracking-widest ${sub.accent}`}>
                {sub.progress === 100 ? (
                    <span className="flex items-center gap-2"><CheckCircle2 size={16} /> Completed</span>
                ) : (
                    <span className="flex items-center gap-2 group-hover:translate-x-2 transition-transform">Start Adventure <ChevronRight size={14} /></span>
                )}
            </div>
            {sub.progress === 100 && (
                <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white shadow-lg"
                >
                    <Star size={20} fill="currentColor" />
                </motion.div>
            )}
        </div>

        <div className="absolute -bottom-8 -left-8 opacity-[0.02] rotate-12 group-hover:rotate-0 transition-all duration-700">
            <span className="material-symbols-outlined text-[10rem]">{sub.icon}</span>
        </div>
    </motion.div>
);

const SyllabusBook = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen pt-40 pb-32 px-6 lg:px-16 bg-[#f8fafc] relative overflow-hidden">
            {/* Animated Background Orbs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-64 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-500/5 rounded-full blur-[100px] -ml-40 -mb-40"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header Redesign */}
                <header className="mb-24 flex flex-col md:flex-row items-end justify-between gap-10">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex-1"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <span className="px-5 py-2 bg-primary/10 rounded-full text-primary text-xs font-black uppercase tracking-widest flex items-center gap-2">
                                <Sparkles size={14} /> Learning Path 2026
                            </span>
                        </div>
                        <h1 className="text-6xl md:text-7xl font-black font-headline tracking-tighter text-slate-900 leading-[0.9]">
                            Your Magical <br /><span className="text-primary">Syllabus Book</span>
                        </h1>
                        <p className="mt-8 text-slate-500 font-bold text-xl max-w-xl leading-relaxed">
                            Adventure awaits! Follow the path and collect magical stars for every subject you complete.
                        </p>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-8 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 flex items-center gap-8 min-w-[320px]"
                    >
                        <div className="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center relative">
                            <ProgressRing progress={45} color="text-primary" />
                        </div>
                        <div>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Overall Mastery</span>
                            <h3 className="text-3xl font-black text-slate-800 tracking-tight">Level 4</h3>
                            <div className="flex gap-1 mt-2">
                                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill={i <= 4 ? "#fbbf24" : "none"} className={i <= 4 ? "text-yellow-400" : "text-slate-200"} />)}
                            </div>
                        </div>
                    </motion.div>
                </header>

                {/* Themed Sections */}
                <div className="space-y-32">
                    {categories.map((cat, catIdx) => (
                        <section key={cat.id} className="relative">
                            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 px-2 gap-6">
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 bg-white rounded-3xl shadow-lg border border-slate-50 flex items-center justify-center">
                                        {cat.icon}
                                    </div>
                                    <div>
                                        <h2 className="text-4xl font-black text-slate-900 tracking-tight">{cat.title}</h2>
                                        <p className="text-slate-400 font-bold">{cat.desc}</p>
                                    </div>
                                </div>
                                <div className="h-px bg-slate-200 flex-1 mx-10 hidden md:block"></div>
                                <div className="text-[11px] font-black text-slate-300 uppercase tracking-widest whitespace-nowrap">
                                    Section {catIdx + 1}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                                {subjects.filter(s => s.category === cat.id).map((sub, i) => (
                                    <SubjectCard key={sub.id} sub={sub} i={i} navigate={navigate} />
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                {/* Bottom Achievement Section */}
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-32 p-16 bg-gradient-to-br from-slate-900 to-slate-800 rounded-[4rem] flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden"
                >
                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                    
                    <div className="relative z-10 flex items-center gap-10">
                        <div className="w-24 h-24 bg-yellow-400 rounded-[2rem] flex items-center justify-center text-white shadow-2xl rotate-12 hover:rotate-0 transition-transform">
                            <Star size={48} fill="currentColor" />
                        </div>
                        <div>
                            <h3 className="text-4xl font-black text-white tracking-tight mb-2">Ready for the Next Level?</h3>
                            <p className="text-slate-400 font-bold text-xl">Unlock special badges by completing every unit!</p>
                        </div>
                    </div>
                    
                    <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/progress')}
                        className="px-12 py-6 bg-white text-slate-900 rounded-[2rem] font-black tracking-widest text-sm hover:bg-primary hover:text-white transition-all shadow-2xl relative z-10"
                    >
                        VIEW MY ACHIEVEMENTS
                    </motion.button>
                </motion.div>
            </div>
        </div>
    );
};

export default SyllabusBook;
