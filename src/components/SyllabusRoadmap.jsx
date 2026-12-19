import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useTheme } from '../context/ThemeContext';
import AlphabetBlock3D from './AlphabetBlock3D';

const SUBJECTS = [
    {
        icon: 'menu_book',
        title: 'English',
        color: '#FF9800',
        topics: ['Standing & Sleeping Lines', 'A–Z Recognition & Writing', 'Phonics – Letter Sounds', 'Colours, Fruits, Animals', 'Action Rhymes & Stories'],
        span: 'md:col-span-1',
        bg: 'bg-white',
    },
    {
        icon: 'calculate',
        title: 'Mathematics',
        color: '#E65100',
        topics: ['Big / Small, Tall / Short', 'Numbers 1–50 Recognition', 'Writing Numbers 1–20', 'Shapes: Circle, Square, Triangle', 'Patterns: AB, ABB'],
        span: 'md:col-span-1',
        bg: 'bg-white',
    },
    {
        icon: 'spa',
        title: 'Creative Development',
        color: '#FB8C00',
        topics: ['Colouring & Freehand Drawing', 'Paper Tearing & Folding', 'Clay Modelling', 'Vegetable Printing'],
        span: 'md:col-span-1',
        bg: 'bg-white',
    },
    {
        icon: 'self_improvement',
        title: 'Physical Development',
        color: '#FF6F00',
        topics: ['Running & Jumping', 'Balancing Exercises', 'Ball Play', 'Outdoor Play'],
        span: 'md:col-span-1',
        bg: 'bg-white',
    },
    {
        icon: 'psychology',
        title: 'Cognitive Skills',
        color: '#FFA726',
        topics: ['Puzzles & Matching Cards', 'Sorting by Colour & Size', 'Memory Games', 'Sequencing Pictures'],
        span: 'md:col-span-1',
        bg: 'bg-white',
    },
    {
        icon: 'music_note',
        title: 'Rhymes, Music & Movement',
        color: '#FF9800',
        topics: ['English Rhymes', 'Action Songs', 'Basic Rhythm Exercises', 'Simple Dance Movements'],
        span: 'md:col-span-1',
        bg: 'bg-white',
    },
];

const EVS_TOPICS = [
    'My Body',
    'My Family',
    'My Home',
    'My School',
    'Good Manners',
    'Cleanliness & Hygiene',
    'Animals Around Us',
    'Plants Around Us',
    'Seasons',
    'Transport',
    'Community Helpers',
];

const SubjectCard = ({ icon, title, color, topics, span, bg }) => {
    const cardRef = useRef();
    const { isDarkMode } = useTheme();
    useEffect(() => {
        const el = cardRef.current;
        const onEnter = () => gsap.to(el, { y: -6, scale: 1.02, duration: 0.3, ease: 'power2.out' });
        const onLeave = () => gsap.to(el, { y: 0, scale: 1, duration: 0.3, ease: 'power2.out' });
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
        return () => { el.removeEventListener('mouseenter', onEnter); el.removeEventListener('mouseleave', onLeave); };
    }, []);

    return (
        <div ref={cardRef} className={`${span} bg-white dark:bg-white/5 dark:backdrop-blur-xl rounded-[2.5rem] p-9 flex flex-col gap-6 shadow-xl dark:shadow-none border border-outline-variant dark:border-white/10 reveal-zoom-out transition-colors duration-500`}
            style={{ cursor: 'default', willChange: 'transform' }}>
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-[1.2rem] flex items-center justify-center flex-shrink-0"
                    style={{ background: isDarkMode ? `${color}40` : `${color}18` }}>
                    <span className="material-symbols-outlined text-4xl" style={{ color: isDarkMode ? '#FFFFFF' : color, fontVariationSettings: "'FILL' 1" }}>{icon}</span>
                </div>
                <h4 className="text-2xl font-black font-headline tracking-tight" style={{ color: isDarkMode ? '#FFFFFF' : '#1a1a1a' }}>{title}</h4>
            </div>
            <ul className="flex flex-col gap-2.5">
                {topics.map(t => (
                    <li key={t} className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
                        <span className="text-on-surface/70 dark:text-white/60 font-medium text-base">{t}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const EvsPill = ({ label, index }) => {
    const ref = useRef();
    const { isDarkMode } = useTheme();
    useEffect(() => {
        gsap.fromTo(ref.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, delay: index * 0.07, ease: 'back.out(1.5)', scrollTrigger: undefined }
        );
    }, [index]);
    return (
        <div ref={ref} className="flex items-center gap-3 px-5 py-3 rounded-full font-black text-sm uppercase tracking-wider transition-all duration-200 hover:scale-105 cursor-default"
            style={{ background: isDarkMode ? 'rgba(255,152,0,0.2)' : 'rgba(255,152,0,0.12)', border: isDarkMode ? '1.5px solid rgba(255,152,0,0.4)' : '1.5px solid rgba(255,152,0,0.3)', color: isDarkMode ? '#FFFFFF' : '#E65100' }}>
            <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
            {label}
        </div>
    );
};

const SyllabusRoadmap = () => {
    const { isDarkMode } = useTheme();
    return (
        <section id="curriculum" className="px-8 lg:px-24 py-32 z-10 relative">
            <div className="max-w-7xl mx-auto">

                {/* Section header */}
                <div className="flex flex-col gap-4 mb-20 items-center text-center reveal">
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-primary font-label">ICSE Aligned</span>
                    <h2 className="text-6xl lg:text-7xl font-black font-headline tracking-tighter dark:text-white">
                        LittleKg <span className="text-primary">Syllabus</span>
                    </h2>
                    <p className="text-xl text-on-surface/60 dark:text-white/60 max-w-2xl font-medium leading-relaxed">
                        A complete, curriculum-aligned journey for Lower Kindergarten — covering every skill your child needs to thrive in ICSE schools.
                    </p>
                </div>

                {/* Hero row: 3D block + EVS card */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

                    {/* 3D Block Card — matches Smart Sheets style */}
                    <div className="md:col-span-1 group relative overflow-hidden bg-white dark:bg-white/5 dark:backdrop-blur-xl rounded-[3rem] p-10 flex flex-col justify-between min-h-[420px] shadow-2xl shadow-primary/5 dark:shadow-none card-3d border border-outline-variant dark:border-white/10 reveal-left">
                        <div className="flex flex-col gap-5 z-10">
                            <div className="w-16 h-16 rounded-[1.5rem] bg-primary/10 dark:bg-white/10 flex items-center justify-center">
                                <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>abc</span>
                            </div>
                            <h3 className="text-4xl font-black font-headline tracking-tighter dark:text-white">Alphabet &amp; Numbers</h3>
                            <p className="text-on-surface/60 dark:text-white/60 text-lg leading-relaxed font-medium">
                                Tap, trace and learn A–Z and 1–50 with guided phonics and number sense activities.
                            </p>
                        </div>
                        <div className="absolute right-[-5%] bottom-[-5%] w-[90%] pointer-events-none group-hover:scale-105 transition-transform duration-700">
                            <AlphabetBlock3D size={240} />
                        </div>
                    </div>

                    {/* EVS Card — matches Creative Lab orange */}
                    <div className="md:col-span-2 rounded-[3rem] p-10 flex flex-col gap-8 shadow-2xl dark:shadow-none overflow-hidden reveal-zoom-in relative transition-all duration-500" 
                         style={{ background: isDarkMode ? 'rgba(255, 152, 0, 0.2)' : 'rgb(255 152 0)', backdropFilter: isDarkMode ? 'blur(20px)' : 'none', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : 'none' }}>
                        <div className="relative z-10 flex flex-col gap-5">
                            <div className="w-16 h-16 rounded-[1.5rem] bg-white/20 flex items-center justify-center">
                                <span className="material-symbols-outlined text-4xl text-white" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
                            </div>
                            <h3 className="text-4xl font-black font-headline text-white tracking-tighter">Environmental Studies</h3>
                            <p className="text-white/85 text-lg leading-relaxed font-medium">
                                Hands-on exploration of the world around us — from family and home to community helpers and nature.
                            </p>
                        </div>
                        {/* EVS Pill Roadmap */}
                        <div className="relative z-10 flex flex-wrap gap-3">
                            {EVS_TOPICS.map((t, i) => (
                                <div key={t}
                                    className="px-4 py-2 rounded-full font-black text-sm uppercase tracking-wider transition-all duration-200 hover:scale-105 cursor-default"
                                    style={{ background: 'rgba(255,255,255,0.22)', border: '1.5px solid rgba(255,255,255,0.35)', color: '#fff' }}>
                                    {t}
                                </div>
                            ))}
                        </div>
                        {/* subtle bg decoration */}
                        <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full opacity-20"
                            style={{ background: 'radial-gradient(circle, #fff, transparent)' }} />
                    </div>
                </div>

                {/* Subject cards grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {SUBJECTS.map(s => <SubjectCard key={s.title} {...s} />)}
                </div>

            </div>
        </section>
    );
};

export default SyllabusRoadmap;
