import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, CheckCircle2, Play, BookOpen, Clock, PlayCircle, Lock, Crown, ArrowRight, Grid, Maximize2, Minimize2, PanelLeftClose, PanelLeft, Sparkles, Wand2, Zap, Award, Star } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import QuizModule from './QuizModule';
import { useLanguage } from '../../context/LanguageContext';
import { getModuleData } from '../../data/moduleData';

const ModulePlayer = () => {
    const { moduleId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { language } = useLanguage();
    const moduleData = getModuleData(language);
    
    const data = moduleData[moduleId] || moduleData['letters'];
    const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
    const [activeLesson, setActiveLesson] = useState(data.lessons?.[0]?.id !== undefined ? data.lessons[0].id : null);
    const [isAutoPlay, setIsAutoPlay] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const isCalendarOnly = moduleId === 'calendar';
    const [isSidebarOpen, setIsSidebarOpen] = useState(!isCalendarOnly);
    const fullscreenRef = useRef(null);

    useEffect(() => {
        setIsSidebarOpen(!isCalendarOnly);
    }, [isCalendarOnly]);

    const currentLessonData = activeLesson !== null ? data.lessons?.find(l => l.id === activeLesson) : null;

    const saveProgress = async (lessonId, status = 'completed') => {
        try {
            await axios.post('/api/user/progress', {
                moduleSlug: moduleId || 'letters',
                lessonId: lessonId.toString(),
                status: status
            }, { withCredentials: true });
            console.log(`Progress saved for ${moduleId}:${lessonId}`);
        } catch (err) {
            console.error('Error saving progress:', err);
        }
    };
    const toggleFullScreen = () => {
        if (!document.fullscreenElement) {
            fullscreenRef.current?.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    };

    // Listen to Fullscreen changes
    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    // Slideshow interval logic
    useEffect(() => {
        let interval;
        if (isAutoPlay && isFullscreen && currentLessonData) {
            interval = setInterval(() => {
                const currentIndex = data.lessons.findIndex(l => l.id === currentLessonData.id);
                if (currentIndex >= 0 && currentIndex < data.lessons.length - 1) {
                    // Next lesson
                    setActiveLesson(data.lessons[currentIndex + 1].id);
                } else {
                    // Reached the end, exit autoplay/fullscreen
                    setIsAutoPlay(false);
                    if (document.fullscreenElement) document.exitFullscreen();
                }
            }, 8000);
        }
        return () => clearInterval(interval);
    }, [isAutoPlay, isFullscreen, currentLessonData, data.lessons]);

    // Triggers slide-show naturally on clicking an item if AutoPlay is enabled
    const handleLessonSelect = (id) => {
        setActiveLesson(id);
        saveProgress(id, 'in_progress');
        if (isAutoPlay && !document.fullscreenElement) {
            fullscreenRef.current?.requestFullscreen();
        }
    };

    const handleNextLesson = () => {
        const currentIndex = data.lessons.findIndex(l => l.id === activeLesson);
        if (currentIndex < data.lessons.length - 1) {
            handleLessonSelect(data.lessons[currentIndex + 1].id);
        }
    };

    const handlePrevLesson = () => {
        const currentIndex = data.lessons.findIndex(l => l.id === activeLesson);
        if (currentIndex > 0) {
            handleLessonSelect(data.lessons[currentIndex - 1].id);
        }
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowRight') handleNextLesson();
            if (e.key === 'ArrowLeft') handlePrevLesson();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [activeLesson, data.lessons]);

    const activeIndex = data.lessons?.findIndex(l => l.id === activeLesson) ?? -1;
    const isLocked = activeIndex > 0 && !user?.is_paid && user?.role !== 'admin';

    return (
        <div className="min-h-screen bg-white flex flex-col lg:flex-row pt-24 overflow-hidden relative">
            {/* Sidebar - Lesson List */}
            {!isCalendarOnly && (
            <motion.div 
                initial={false}
                animate={{ 
                    width: isSidebarOpen ? 380 : 0,
                    opacity: isSidebarOpen ? 1 : 0,
                    x: isSidebarOpen ? 0 : -380
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="w-full lg:w-[380px] flex flex-col h-[calc(100vh-6rem)] relative z-20 border-r border-orange-100 shadow-2xl"
                style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #FFF9F2 100%)' }}
            >
                {/* Top Rainbow Bar */}
                <div className="h-1.5 w-full flex-shrink-0" style={{ background: 'linear-gradient(90deg, #EF4444, #F59E0B, #FBBF24, #10B981, #3B82F6, #8B5CF6, #EC4899)' }} />

                {/* Header Section — Udemy Style Structure */}
                <div className="px-6 pt-8 pb-6 flex-shrink-0 bg-white/50 backdrop-blur-sm">
                    <div className="flex items-center gap-4 mb-6">
                        <motion.button 
                            whileHover={{ scale: 1.1, x: -2 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => navigate('/syllabus')} 
                            className="w-11 h-11 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500 hover:bg-orange-100 transition-colors shadow-sm"
                        >
                            <ChevronLeft size={22} strokeWidth={3} />
                        </motion.button>
                        <div className="flex-1 min-w-0">
                            <h2 className="font-black text-2xl tracking-tight text-slate-800 truncate leading-tight">{data.title}</h2>
                            <div className="flex items-center gap-2 mt-1">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-5 h-5 rounded-full border-2 border-white bg-orange-200" />
                                    ))}
                                </div>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                                    {data.lessons?.length || 0} Learning Adventures
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Progress Tracker — Udemy Style */}
                    <div className="bg-orange-50/50 rounded-3xl p-4 border border-orange-100/50">
                        <div className="flex justify-between items-end mb-2.5">
                            <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider">Your Progress</span>
                            <span className="text-sm font-black text-orange-600 tabular-nums bg-orange-100 px-2.5 py-0.5 rounded-full">
                                {data.lessons?.length ? Math.round(((activeIndex + 1) / data.lessons.length) * 100) : 0}%
                            </span>
                        </div>
                        <div className="h-2.5 bg-orange-100/50 rounded-full overflow-hidden p-0.5 shadow-inner">
                            <motion.div 
                                className="h-full rounded-full relative overflow-hidden"
                                style={{ background: 'linear-gradient(90deg, #F59E0B, #EF4444)' }}
                                initial={{ width: 0 }}
                                animate={{ width: data.lessons?.length ? `${((activeIndex + 1) / data.lessons.length) * 100}%` : '0%' }}
                                transition={{ duration: 0.8, ease: "circOut" }}
                            >
                                <motion.div 
                                    animate={{ x: ['-100%', '100%'] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-1/2"
                                />
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Control Panel — Premium Style */}
                <div className="px-6 py-4 flex-shrink-0">
                    <motion.div 
                        whileHover={{ scale: 1.02 }}
                        onClick={() => setIsAutoPlay(!isAutoPlay)}
                        className={`rounded-3xl p-4 cursor-pointer transition-all duration-500 border-2 flex items-center justify-between overflow-hidden relative group ${
                            isAutoPlay 
                                ? 'border-amber-400 bg-amber-50 shadow-lg shadow-amber-200/40' 
                                : 'border-orange-100 bg-white hover:border-orange-200'
                        }`}
                    >
                        {isAutoPlay && (
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="absolute inset-0 bg-gradient-to-r from-amber-400/10 to-orange-500/10 pointer-events-none"
                            />
                        )}
                        <div className="flex items-center gap-4 relative z-10">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                                isAutoPlay 
                                    ? 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg rotate-12 group-hover:rotate-0' 
                                    : 'bg-orange-50 group-hover:bg-orange-100'
                            }`}>
                                <Wand2 size={20} className={isAutoPlay ? 'text-white' : 'text-orange-500'} strokeWidth={2.5} />
                            </div>
                            <div>
                                <h4 className={`font-black text-[15px] ${isAutoPlay ? 'text-amber-800' : 'text-slate-700'}`}>Magic Slideshow</h4>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                    <div className={`w-1.5 h-1.5 rounded-full ${isAutoPlay ? 'bg-amber-500 animate-pulse' : 'bg-slate-300'}`} />
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Automated Learning Tour</p>
                                </div>
                            </div>
                        </div>
                        <div className="relative z-10">
                            <div className={`w-11 h-6 rounded-full flex items-center px-1 transition-all duration-300 ${isAutoPlay ? 'bg-amber-500' : 'bg-slate-200'}`}>
                                <motion.div 
                                    className="w-4 h-4 rounded-full bg-white shadow-sm"
                                    animate={{ x: isAutoPlay ? 20 : 0 }}
                                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Scrollable Lesson List — Netflix/Udemy Card Style */}
                <div className="flex-1 overflow-y-scroll px-6 py-2 pb-24 no-scrollbar">
                    <div className="space-y-4">
                        {data.lessons?.length > 0 ? data.lessons.map((lesson, i) => {
                            const isActive = activeLesson === lesson.id;
                            const isLessonLocked = i > 0 && !user?.is_paid && user?.role !== 'admin';
                            const isQuiz = lesson.type === 'quiz';
                            const lessonColor = isQuiz ? '#8B5CF6' : (lesson.color || lesson.colorValue || '#FF9800');
                            const lessonNum = String(i + 1).padStart(2, '0');
                            
                            return (
                                <motion.div
                                    key={lesson.id}
                                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    transition={{ delay: i * 0.05, duration: 0.4 }}
                                    onClick={() => !isLessonLocked && handleLessonSelect(lesson.id)}
                                    className={`group relative rounded-[2rem] p-4 cursor-pointer transition-all duration-500 overflow-hidden border-2 flex items-center gap-5 ${
                                        isActive 
                                            ? 'bg-white border-orange-200 shadow-xl shadow-orange-100 scale-[1.02] z-10' 
                                            : 'bg-white border-slate-50 hover:border-orange-100 hover:scale-[1.01] hover:shadow-lg opacity-80 hover:opacity-100'
                                    } ${isLessonLocked ? 'grayscale opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {/* Background Decor */}
                                    <div className={`absolute inset-0 bg-gradient-to-r transition-opacity duration-500 pointer-events-none opacity-0 group-hover:opacity-10`}
                                         style={{ background: `linear-gradient(90deg, ${lessonColor}00, ${lessonColor}20)` }} />

                                    {/* Badge/Icon */}
                                    <div className="relative flex-shrink-0">
                                        <motion.div
                                            whileHover={!isLessonLocked ? { rotate: [0, -10, 10, 0] } : {}}
                                            className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner transition-all duration-500 ${
                                                isActive ? 'scale-110 shadow-lg' : ''
                                            }`}
                                            style={{ 
                                                background: isActive 
                                                    ? `linear-gradient(135deg, ${lessonColor}, ${lessonColor}CC)` 
                                                    : `#F8FAFC`,
                                                color: isActive ? '#fff' : '#64748B',
                                            }}
                                        >
                                            {isLessonLocked ? <Lock size={20} strokeWidth={3} /> : isQuiz ? <Award size={24} /> : lesson.title.toString().charAt(0)}
                                            
                                            {/* Micro-status dot */}
                                            {!isLessonLocked && (
                                                <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${isActive ? 'bg-green-400' : 'bg-slate-300'}`} />
                                            )}
                                        </motion.div>
                                        <div className="absolute -bottom-2 inset-x-0 flex justify-center">
                                            <span className="text-[9px] font-black px-1.5 py-0.5 rounded-md bg-white border border-slate-100 text-slate-400 shadow-sm leading-none tabular-nums">
                                                {isQuiz ? 'FINAL' : `L${lessonNum}`}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Lesson Content Info */}
                                    <div className="flex-1 min-w-0 pr-2">
                                        <div className="flex items-center gap-1.5 mb-1">
                                            <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-40">{isQuiz ? 'Boss Level' : 'Adventure'}</span>
                                            {isActive && <motion.div layoutId="playingIcon" className="w-1 h-3 flex items-center gap-[1px]"><div className="w-[1px] h-full bg-orange-400 animate-bounce" style={{ animationDelay: '0s' }} /><div className="w-[1px] h-full bg-orange-400 animate-bounce" style={{ animationDelay: '0.2s' }} /></motion.div>}
                                        </div>
                                        <h3 className={`font-black text-[15px] leading-tight truncate ${isActive ? 'text-slate-800' : 'text-slate-600 group-hover:text-slate-800'}`}>
                                            {lesson.title}
                                        </h3>
                                        <div className="flex items-center gap-2 mt-1.5">
                                            <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 leading-none">
                                                {isQuiz ? <Sparkles size={10} /> : lesson.type === 'shape' ? <Grid size={10} /> : <BookOpen size={10} />}
                                                {isQuiz ? 'CHALLENGE' : lesson.type === 'shape' ? '3D OBJECT' : 'INTERACTIVE'}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Icon */}
                                    <div className="flex-shrink-0">
                                        {isActive ? (
                                            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${lessonColor}10` }}>
                                                <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                                                    <PlayCircle size={24} style={{ color: lessonColor }} strokeWidth={2.5} fill={lessonColor + '20'} />
                                                </motion.div>
                                            </div>
                                        ) : isLessonLocked ? (
                                            <Crown size={18} className="text-amber-400 opacity-60" />
                                        ) : (
                                            <motion.div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all group-hover:scale-110">
                                                <Play size={14} className="text-slate-400 ml-0.5" fill="currentColor" strokeWidth={3} />
                                            </motion.div>
                                        )}
                                    </div>
                                </motion.div>
                            );
                        }) : (
                            <div className="p-8 text-center text-slate-400 font-bold">
                                New learning adventures coming soon!
                            </div>
                        )}
                    </div>
                </div>

                {/* Bottom Active Lesson Card — Floating Netflix Style */}
                {currentLessonData && (
                    <div className="absolute bottom-6 left-6 right-6 z-30">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentLessonData.id}
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                className="bg-slate-900/90 backdrop-blur-xl p-4 rounded-[1.5rem] border border-white/10 shadow-2xl flex items-center gap-4"
                            >
                                <div 
                                    className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-white text-lg shadow-lg flex-shrink-0"
                                    style={{ background: `linear-gradient(135deg, ${currentLessonData.color || '#FF9800'}, ${currentLessonData.color || '#FF9800'}BB)` }}
                                >
                                    {currentLessonData.title.charAt(0)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <span className="text-[10px] font-black text-orange-400 uppercase tracking-[0.2rem] leading-none">ON AIR</span>
                                        <div className="flex gap-[2px] items-end h-2">
                                            {[1, 2, 3].map(i => (
                                                <motion.div 
                                                    key={i}
                                                    animate={{ height: [4, 8, 4] }}
                                                    transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                                                    className="w-[2px] bg-orange-400 rounded-full"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <h4 className="text-[13px] font-black text-white truncate leading-tight">
                                        Adventure {currentLessonData.title}
                                    </h4>
                                    <p className="text-[10px] text-white/50 font-medium truncate mt-0.5">{currentLessonData.details?.split('.')[0] || 'Ready for Chapter Exam!'}</p>
                                </div>
                                <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                                    <Play size={16} fill="currentColor" />
                                </button>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                )}
            </motion.div>
            )}

            {/* Sidebar Toggle Button */}
            {!isCalendarOnly && (
            <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="fixed lg:absolute top-1/2 -translate-y-1/2 z-50 w-8 h-20 bg-white hover:bg-orange-50 backdrop-blur-md rounded-r-2xl shadow-lg border border-l-0 border-orange-200 flex items-center justify-center text-orange-300 hover:text-orange-500 transition-all duration-300"
                style={{ 
                    left: isSidebarOpen ? '380px' : '0px',
                    opacity: isSidebarOpen ? 0.6 : 1
                }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                onMouseLeave={(e) => { if(isSidebarOpen) e.currentTarget.style.opacity = '0.6'; }}
            >
                {isSidebarOpen ? <PanelLeftClose size={18} /> : <PanelLeft size={18} />}
            </button>
            )}

            {/* Main Content Area */}
            <div className={`flex-1 flex flex-col h-[calc(100vh-6rem)] overflow-y-auto ${isCalendarOnly ? 'p-2 lg:p-4' : 'p-8 lg:p-12'} relative`}>
                {/* Content Header */}
                {!isCalendarOnly && (
                <div className="flex justify-between items-center mb-10">
                    <div>
                       <h1 className="text-4xl font-black font-headline tracking-tight">{currentLessonData?.title || data.title}</h1>
                       {currentLessonData && (
                           <div className="flex items-center gap-2 mt-2">
                               <span className="w-2 h-2 rounded-full bg-primary animate-ping"></span>
                               <span className="text-sm font-black text-primary uppercase tracking-widest">Ongoing Session</span>
                           </div>
                       )}
                    </div>
                    <button className="bg-primary text-white px-8 py-3 rounded-full font-black shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                        Complete Lesson
                    </button>
                </div>
                )}

                {/* Content Placeholder / Interactive */}
                <div className={`flex-1 bg-white relative overflow-hidden flex items-center justify-center ${isCalendarOnly ? 'rounded-3xl' : 'rounded-[3rem] border-2 border-dashed border-outline-variant p-12'}`}>
                     <div className="absolute inset-0 z-0 opacity-10 blur-3xl pointer-events-none bg-gradient-to-br from-primary via-transparent to-pink-500"></div>
                     
                     <div className="relative z-10 w-full h-full flex items-center justify-center">
                        <AnimatePresence mode="wait">
                            {isLocked ? (
                                <motion.div 
                                    key="lock-screen"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="flex flex-col items-center text-center gap-8 max-w-xl p-12 bg-white/40 backdrop-blur-3xl rounded-[3rem] border border-white relative overflow-hidden shadow-2xl"
                                >
                                    <div className="w-24 h-24 rounded-3xl bg-primary/10 flex items-center justify-center text-primary mb-2 shadow-inner">
                                        <Lock size={48} />
                                    </div>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 w-fit mx-auto text-primary">
                                            <Crown size={14} />
                                            <span className="text-[10px] font-black uppercase tracking-widest">Premium Content</span>
                                        </div>
                                        <h2 className="text-4xl font-black font-headline tracking-tight">Level Up Your Journey!</h2>
                                        <p className="text-on-surface/60 font-bold text-lg leading-relaxed">
                                            Lesson 1 was just the beginning! Unlock all <span className="text-primary">2,000+ interactive activities</span> and the full LittleKG experience for a one-time fee.
                                        </p>
                                    </div>
                                    <button 
                                        onClick={() => navigate('/pricing')}
                                        className="bg-primary hover:bg-primary-hover text-white px-10 py-5 rounded-full font-black text-xl shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
                                    >
                                        Unlock Everything for ₹299 <ArrowRight size={20} />
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.div 
                                    key="content-screen"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="w-full h-full flex items-center justify-center"
                                >
                                    {currentLessonData?.type === 'quiz' ? (
                                        <QuizModule 
                                            quizData={data.quizData} 
                                            onComplete={(score) => {
                                                console.log('Quiz finished with score:', score);
                                                saveProgress('exam', 'completed');
                                            }} 
                                        />
                                    ) : currentLessonData?.type === 'interactive' || currentLessonData?.type === 'shape' ? (
                                        <div ref={fullscreenRef} className={`w-full h-full relative group ${isFullscreen ? 'bg-white p-4' : ''}`}>
                                            <div key={currentLessonData.id} className="w-full h-full"> 
                                                {typeof data.interactive === 'function' ? data.interactive(currentLessonData, isFullscreen) : data.interactive}
                                            </div>

                                            {/* Navigation Buttons Overlay */}
                                            <div className={`absolute inset-y-0 left-0 right-0 pointer-events-none flex items-center justify-between px-6 z-40 transition-opacity duration-300 ${isFullscreen ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                                                <motion.button 
                                                    whileHover={{ scale: 1.1, x: -5 }}
                                                    whileTap={{ scale: 0.9 }}
                                                    onClick={handlePrevLesson}
                                                    disabled={activeIndex === 0}
                                                    className={`w-14 h-14 rounded-2xl bg-white/40 hover:bg-white/80 backdrop-blur-md border border-white/50 shadow-xl pointer-events-auto flex items-center justify-center text-slate-700 transition-all disabled:opacity-0 disabled:pointer-events-none ${activeIndex === 0 ? 'invisible' : ''}`}
                                                >
                                                    <ChevronLeft size={32} strokeWidth={3} />
                                                </motion.button>
                                                <motion.button 
                                                    whileHover={{ scale: 1.1, x: 5 }}
                                                    whileTap={{ scale: 0.9 }}
                                                    onClick={handleNextLesson}
                                                    disabled={activeIndex === data.lessons.length - 1}
                                                    className={`w-14 h-14 rounded-2xl bg-white/40 hover:bg-white/80 backdrop-blur-md border border-white/50 shadow-xl pointer-events-auto flex items-center justify-center text-slate-700 transition-all disabled:opacity-0 disabled:pointer-events-none ${activeIndex === data.lessons.length - 1 ? 'invisible' : ''}`}
                                                >
                                                    <ChevronRight size={32} strokeWidth={3} />
                                                </motion.button>
                                            </div>
                                            
                                            {/* Fullscreen Button Overlay with Progress Indicator */}
                                            <div className="absolute top-6 right-6 z-50 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button 
                                                    onClick={toggleFullScreen}
                                                    className="w-12 h-12 bg-white/80 hover:bg-white backdrop-blur-md rounded-full shadow-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:text-primary hover:scale-110 active:scale-95 transition-all"
                                                    title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                                                >
                                                    {isFullscreen ? <Minimize2 size={22} /> : <Maximize2 size={22} />}
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center gap-8 text-center max-w-md">
                                            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                                <Play size={40} fill="currentColor" />
                                            </div>
                                            <h2 className="text-3xl font-black font-headline">Video Lesson</h2>
                                            <p className="text-on-surface/50 font-medium">Enjoy this demo video lesson. Subscribe to access the full curriculum!</p>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                     </div>
                </div>

                {/* Bottom Bar Mobile Only */}
                <div className="lg:hidden mt-8">
                     {/* ... mobile controls ... */}
                </div>
            </div>
        </div>
    );
};

export default ModulePlayer;
