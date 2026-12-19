import React, { useState } from 'react';
import WorksheetWrapper from './WorksheetWrapper';
import { motion, Reorder } from 'framer-motion';
import { DrawingCanvas, PlayButton, AnimalAvatar, WordImage, LetterScene } from './InteractiveTools';
import { Sparkles, ArrowUp } from 'lucide-react';

const CHAR_GUIDES = {
    // Letters
    'A': { dot: { x: '25%', y: '80%' }, arrow: { x: '45%', y: '25%', rot: '-5deg' } },
    'B': { dot: { x: '25%', y: '20%' }, arrow: { x: '25%', y: '80%', rot: '180deg' } },
    'C': { dot: { x: '75%', y: '25%' }, arrow: { x: '25%', y: '50%', rot: '-90deg' } },
    'D': { dot: { x: '25%', y: '20%' }, arrow: { x: '25%', y: '80%', rot: '180deg' } },
    'E': { dot: { x: '25%', y: '20%' }, arrow: { x: '75%', y: '20%', rot: '90deg' } },
    'F': { dot: { x: '25%', y: '20%' }, arrow: { x: '75%', y: '20%', rot: '90deg' } },
    'G': { dot: { x: '75%', y: '25%' }, arrow: { x: '25%', y: '50%', rot: '-90deg' } },
    'H': { dot: { x: '25%', y: '20%' }, arrow: { x: '25%', y: '80%', rot: '180deg' } },
    'I': { dot: { x: '50%', y: '20%' }, arrow: { x: '50%', y: '80%', rot: '180deg' } },
    'J': { dot: { x: '75%', y: '20%' }, arrow: { x: '75%', y: '70%', rot: '180deg' } },
    'K': { dot: { x: '25%', y: '20%' }, arrow: { x: '25%', y: '80%', rot: '180deg' } },
    'L': { dot: { x: '25%', y: '20%' }, arrow: { x: '25%', y: '80%', rot: '180deg' } },
    'M': { dot: { x: '20%', y: '80%' }, arrow: { x: '35%', y: '30%', rot: '0deg' } },
    'N': { dot: { x: '20%', y: '80%' }, arrow: { x: '35%', y: '30%', rot: '0deg' } },
    'O': { dot: { x: '50%', y: '15%' }, arrow: { x: '15%', y: '50%', rot: '-90deg' } },
    'P': { dot: { x: '25%', y: '20%' }, arrow: { x: '25%', y: '80%', rot: '180deg' } },
    'Q': { dot: { x: '50%', y: '15%' }, arrow: { x: '15%', y: '50%', rot: '-90deg' } },
    'R': { dot: { x: '25%', y: '20%' }, arrow: { x: '25%', y: '80%', rot: '180deg' } },
    'S': { dot: { x: '75%', y: '25%' }, arrow: { x: '25%', y: '45%', rot: '-135deg' } },
    'T': { dot: { x: '50%', y: '20%' }, arrow: { x: '50%', y: '80%', rot: '180deg' } },
    'U': { dot: { x: '25%', y: '20%' }, arrow: { x: '25%', y: '70%', rot: '180deg' } },
    'V': { dot: { x: '20%', y: '20%' }, arrow: { x: '50%', y: '80%', rot: '135deg' } },
    'W': { dot: { x: '20%', y: '20%' }, arrow: { x: '35%', y: '80%', rot: '135deg' } },
    'X': { dot: { x: '25%', y: '25%' }, arrow: { x: '75%', y: '75%', rot: '135deg' } },
    'Y': { dot: { x: '25%', y: '25%' }, arrow: { x: '50%', y: '50%', rot: '135deg' } },
    'Z': { dot: { x: '25%', y: '25%' }, arrow: { x: '75%', y: '25%', rot: '90deg' } },
    // Numbers
    '1': { dot: { x: '50%', y: '20%' }, arrow: { x: '50%', y: '80%', rot: '180deg' } },
    '2': { dot: { x: '30%', y: '30%' }, arrow: { x: '70%', y: '30%', rot: '45deg' } },
    '3': { dot: { x: '30%', y: '25%' }, arrow: { x: '70%', y: '25%', rot: '45deg' } },
    '4': { dot: { x: '70%', y: '20%' }, arrow: { x: '70%', y: '80%', rot: '180deg' } },
    '5': { dot: { x: '70%', y: '20%' }, arrow: { x: '30%', y: '20%', rot: '-90deg' } },
    '6': { dot: { x: '70%', y: '25%' }, arrow: { x: '30%', y: '50%', rot: '-135deg' } },
    '7': { dot: { x: '25%', y: '20%' }, arrow: { x: '75%', y: '20%', rot: '90deg' } },
    '8': { dot: { x: '50%', y: '20%' }, arrow: { x: '30%', y: '40%', rot: '-135deg' } },
    '9': { dot: { x: '70%', y: '40%' }, arrow: { x: '30%', y: '40%', rot: '-180deg' } },
    '0': { dot: { x: '50%', y: '15%' }, arrow: { x: '20%', y: '50%', rot: '-90deg' } },
};

const TracingLetter = ({ char, className = "" }) => {
    const guide = CHAR_GUIDES[char.toString().toUpperCase()] || { dot: { x: '50%', y: '20%' }, arrow: { x: '50%', y: '50%', rot: 0 } };
    
    return (
        <div className={`relative flex items-center justify-center ${className}`}>
            <span className="text-6xl font-black text-slate-200 select-none opacity-40">{char}</span>
            {/* Arrow */}
            <ArrowUp 
                size={14} 
                className="absolute text-green-600/50 z-10"
                style={{ 
                    left: guide.arrow.x, 
                    top: guide.arrow.y, 
                    transform: `translate(-50%, -50%) rotate(${guide.arrow.rot})` 
                }}
            />
        </div>
    );
};

const ShapeIcon = ({ name = "", className = "" }) => {
    const props = { className: `fill-primary/5 stroke-primary stroke-[3] transition-all duration-700 ${className}` };
    const shapeName = (name || "").toLowerCase();
    
    switch(shapeName) {
        case 'circle': return <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" {...props} /></svg>;
        case 'square': return <svg viewBox="0 0 100 100"><rect x="5" y="5" width="90" height="90" {...props} /></svg>;
        case 'triangle': return <svg viewBox="0 0 100 100"><path d="M50 5 L95 90 L5 90 Z" {...props} /></svg>;
        case 'rectangle': return <svg viewBox="0 0 100 60"><rect x="5" y="5" width="90" height="50" {...props} /></svg>;
        case 'star': return <svg viewBox="0 0 100 100"><path d="M50 5 L61 39 L97 39 L68 60 L79 94 L50 73 L21 94 L32 60 L3 39 L39 39 Z" {...props} /></svg>;
        case 'heart': return <svg viewBox="0 0 100 100"><path d="M50 85 C-20 45 10 -10 50 25 C90 -10 120 45 50 85 Z" {...props} /></svg>;
        case 'oval': return <svg viewBox="0 0 100 60"><ellipse cx="50" cy="30" rx="45" ry="25" {...props} /></svg>;
        case 'diamond': return <svg viewBox="0 0 100 100"><path d="M50 5 L95 50 L50 95 L5 50 Z" {...props} /></svg>;
        case 'pentagon': return <svg viewBox="0 0 100 100"><path d="M50 5 L95 38 L78 91 L22 91 L5 38 Z" {...props} /></svg>;
        case 'hexagon': return <svg viewBox="0 0 100 100"><path d="M50 5 L93 25 L93 75 L50 95 L7 75 L7 25 Z" {...props} /></svg>;
        default: return <Sparkles className="text-primary/20" />;
    }
};

export const AlphabetWorksheet = ({ letter, word, id, isPreview }) => {
    const L = (letter || 'A').toUpperCase();
    return (
        <div className="worksheet-multipage flex flex-col gap-8">

            {/* ═══════════════ PAGE 1 — Discover & Trace Big Letter ═══════════════ */}
            <div className="worksheet-page">
                <WorksheetWrapper title={`${letter} for ${word}`} id={id ? `${id}-p1` : undefined} isPreview={isPreview}>
                    <div className="flex-1 flex flex-col items-center py-2 px-2">

                        {/* 3D Hero Scene */}
                        <div className="w-full h-[280px] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white mb-6 relative">
                            <LetterScene letter={L} word={word} />
                            <PlayButton text={word} className="absolute bottom-4 right-4 bg-white text-primary shadow-xl z-30" />
                        </div>

                        {/* Trace Big Letters */}
                        <div className="w-full bg-gradient-to-b from-amber-50 to-white rounded-[2rem] p-5 mb-5 border-2 border-amber-100">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-black text-sm">1</div>
                                <h3 className="text-xl font-black text-slate-700" style={{ fontFamily: "'Baloo 2', sans-serif" }}>
                                    Trace the Big Letter
                                </h3>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {/* Uppercase */}
                                <div className="relative bg-white rounded-[1.5rem] border-2 border-dashed border-primary/30 h-52 flex items-center justify-center overflow-hidden">
                                    <span className="absolute leading-none select-none pointer-events-none"
                                        style={{
                                            fontFamily: "'Fredoka One', sans-serif",
                                            fontSize: '200px',
                                            color: 'transparent',
                                            WebkitTextStroke: '4px #FF9800',
                                            opacity: 0.35,
                                        }}>{L}</span>
                                    <span className="absolute bottom-2 left-3 text-[9px] font-black text-primary/60 uppercase tracking-widest">Uppercase</span>
                                    <DrawingCanvas className="rounded-[1.5rem]" />
                                </div>
                                {/* Lowercase */}
                                <div className="relative bg-white rounded-[1.5rem] border-2 border-dashed border-primary/30 h-52 flex items-center justify-center overflow-hidden">
                                    <span className="absolute leading-none select-none pointer-events-none"
                                        style={{
                                            fontFamily: "'Fredoka One', sans-serif",
                                            fontSize: '200px',
                                            color: 'transparent',
                                            WebkitTextStroke: '4px #FF9800',
                                            opacity: 0.35,
                                        }}>{L.toLowerCase()}</span>
                                    <span className="absolute bottom-2 left-3 text-[9px] font-black text-primary/60 uppercase tracking-widest">Lowercase</span>
                                    <DrawingCanvas className="rounded-[1.5rem]" />
                                </div>
                            </div>
                        </div>

                        {/* Word Buddy */}
                        <div className="w-full bg-gradient-to-b from-sky-50 to-white rounded-[2rem] p-5 border-2 border-sky-100">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-sky-500 text-white flex items-center justify-center font-black text-sm">2</div>
                                <h3 className="text-xl font-black text-slate-700" style={{ fontFamily: "'Baloo 2', sans-serif" }}>
                                    Meet Your Word Buddy!
                                </h3>
                            </div>
                            <div className="flex items-center justify-center gap-6">
                                <WordImage word={word} className="w-32 h-32" animated={false} />
                                <div className="flex flex-col gap-1">
                                    <p className="text-3xl font-black text-slate-800" style={{ fontFamily: "'Baloo 2', sans-serif" }}>
                                        {L} is for <span className="text-primary">{word}</span>
                                    </p>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Say it, spell it, love it!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </WorksheetWrapper>
            </div>

            {/* ═══════════════ PAGE 2 — Practice Writing ═══════════════ */}
            <div className="worksheet-page">
                <WorksheetWrapper title={`Practice: ${letter} ${letter.toLowerCase()}`} id={id ? `${id}-p2` : undefined} isPreview={isPreview}>
                    <div className="flex-1 flex flex-col items-center py-2 px-2">

                        {/* Section header */}
                        <div className="w-full bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 rounded-[2rem] p-5 mb-5 border-2 border-green-100">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-black">✏️</div>
                                <div>
                                    <h3 className="text-2xl font-black text-slate-800" style={{ fontFamily: "'Baloo 2', sans-serif" }}>
                                        Practice Writing — {L} {L.toLowerCase()}
                                    </h3>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Trace the dashed letters on the lines</p>
                                </div>
                            </div>
                        </div>

                        {/* 3-line handwriting rows */}
                        <div className="w-full bg-white rounded-[2rem] p-5 mb-5 border-2 border-slate-100">
                            {[0, 1, 2, 3, 4, 5].map((row) => {
                                const isUpper = row % 2 === 0;
                                const ch = isUpper ? L : L.toLowerCase();
                                return (
                                    <div key={row} className="relative h-24 mb-3 last:mb-0">
                                        {/* 3-line ruler */}
                                        <div className="absolute inset-x-0 top-3 h-px bg-red-300" />
                                        <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-blue-300" />
                                        <div className="absolute inset-x-0 bottom-3 h-px bg-red-300" />
                                        {/* Guide letter + dashed copies */}
                                        <div className="relative h-full flex items-center gap-4 px-4">
                                            <span className="leading-none font-black text-primary select-none"
                                                style={{ fontFamily: "'Fredoka One', sans-serif", fontSize: '60px' }}>
                                                {ch}
                                            </span>
                                            <div className="w-px h-16 bg-slate-200" />
                                            {[0, 1, 2, 3, 4, 5].map((i) => (
                                                <span key={i} className="leading-none font-black select-none"
                                                    style={{
                                                        fontFamily: "'Fredoka One', sans-serif",
                                                        fontSize: '60px',
                                                        color: 'transparent',
                                                        WebkitTextStroke: '1.5px #FBBF24',
                                                        opacity: 0.55,
                                                    }}>
                                                    {ch}
                                                </span>
                                            ))}
                                        </div>
                                        <DrawingCanvas className="rounded-xl" />
                                    </div>
                                );
                            })}
                        </div>

                        {/* Trace the Word */}
                        <div className="w-full bg-gradient-to-b from-pink-50 to-white rounded-[2rem] p-5 border-2 border-pink-100">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-pink-500 text-white flex items-center justify-center font-black text-sm">★</div>
                                <h3 className="text-xl font-black text-slate-700" style={{ fontFamily: "'Baloo 2', sans-serif" }}>
                                    Trace the Word
                                </h3>
                            </div>
                            <div className="relative flex items-center justify-center bg-white rounded-[1.5rem] border-2 border-dashed border-pink-300 h-36 overflow-hidden">
                                <div className="absolute inset-x-0 top-4 h-px bg-red-300" />
                                <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-blue-300" />
                                <div className="absolute inset-x-0 bottom-4 h-px bg-red-300" />
                                <span className="leading-none font-black select-none tracking-wide"
                                    style={{
                                        fontFamily: "'Fredoka One', sans-serif",
                                        fontSize: '80px',
                                        color: 'transparent',
                                        WebkitTextStroke: '3px #EC4899',
                                        opacity: 0.45,
                                    }}>{word}</span>
                                <DrawingCanvas className="rounded-[1.5rem]" />
                            </div>
                        </div>

                        {/* Encouragement */}
                        <div className="mt-5 inline-flex items-center gap-3 px-6 py-2 bg-green-50 text-green-700 rounded-full border-2 border-green-200">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            <p className="text-xs font-black uppercase tracking-widest">Great job, little learner!</p>
                        </div>
                    </div>
                </WorksheetWrapper>
            </div>
        </div>
    );
};

export const NumberWorksheet = ({ number, id, isPreview }) => (
    <WorksheetWrapper title={`${number}`} id={id} isPreview={isPreview}>
        <div className="flex-1 flex flex-col items-center justify-start py-8 text-center">
            <div className="w-full flex flex-col lg:flex-row items-center justify-around mb-16 px-10">
                <div className="relative group">
                    <div className="absolute -top-6 -right-6 w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center border-2 border-dashed border-blue-500/20 z-20">
                         <span className="text-lg font-black text-blue-500/40">#</span>
                    </div>
                    <div className="text-[260px] font-black text-blue-500 leading-none select-none drop-shadow-2xl relative z-10 transition-transform group-hover:scale-105">{number}</div>
                    <DrawingCanvas className="rounded-3xl" />
                </div>

                <div className="flex flex-col items-center">
                    <div className="grid grid-cols-5 gap-4 mb-6">
                        {Array.from({ length: parseInt(number) || 0 }).map((_, i) => (
                            <AnimalAvatar key={i} seed={`num-${number}-${i}`} className="w-16 h-16 border-2" />
                        ))}
                        {(parseInt(number) || 0) === 0 && <div className="text-slate-200 text-sm font-black uppercase tracking-widest italic">Zero is empty!</div>}
                    </div>
                    <div className="px-8 py-3 bg-blue-50 rounded-full border-2 border-blue-100">
                        <p className="text-xs font-black text-blue-400 uppercase tracking-[0.4em]">Count the stickers!</p>
                    </div>
                </div>
            </div>
            
            <div className="w-full relative px-10">
                <div className="flex items-center gap-6 mb-12">
                    <div className="h-1.5 flex-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent rounded-full"></div>
                    <div className="px-8 py-2 bg-white border-2 border-blue-100 rounded-full shadow-sm">
                        <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.3em] whitespace-nowrap flex items-center gap-4">
                            Number Master Practice
                            <PlayButton text={number.toString()} className="bg-blue-500 text-white scale-75" />
                        </h3>
                    </div>
                    <div className="h-1.5 flex-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent rounded-full"></div>
                </div>

                <div className="grid grid-cols-4 gap-8 relative z-10">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                        <div key={i} className="h-40 border-2 border-blue-100 bg-white/80 backdrop-blur-sm rounded-[2.5rem] flex items-center justify-center relative shadow-sm hover:shadow-xl transition-all group overflow-hidden">
                             <div className="absolute top-0 left-0 w-full h-1 bg-blue-500/10"></div>
                            <TracingLetter char={number} className="w-full h-full" />
                            <DrawingCanvas />
                             {/* Guideline */}
                             <div className="absolute inset-x-6 h-px bg-blue-50 top-1/2 -translate-y-1/2 pointer-events-none opacity-50"></div>
                        </div>
                    ))}
                </div>
                
                <div className="mt-10 text-center">
                    <div className="inline-flex items-center gap-3 px-6 py-2 bg-blue-50 text-blue-600 rounded-full border border-blue-100">
                         <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                         <p className="text-[9px] font-black uppercase tracking-[0.4em]">Follow the path to master the number {number}!</p>
                    </div>
                </div>
            </div>
        </div>
    </WorksheetWrapper>
);

export const GenericWorksheet = ({ title = "New Worksheet", category = "Explore", image, id, isPreview }) => {
    const isShape = category?.toLowerCase().includes('shape');
    const isColor = category?.toLowerCase().includes('color');

    return (
        <WorksheetWrapper title={title} id={id} isPreview={isPreview}>
            <div className="flex-1 flex flex-col justify-between py-10 px-10 relative">
                <div className="flex justify-between items-start mb-10">
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-4">
                            <span className="px-6 py-2 bg-primary/10 rounded-full text-[10px] font-black uppercase tracking-widest text-primary border border-primary/20">{category}</span>
                            <PlayButton text={title} className="bg-white shadow-md" />
                        </div>
                        <h2 className="text-6xl font-black text-slate-800 tracking-tighter uppercase leading-none mt-2">{title}</h2>
                    </div>
                    {image ? (
                        <AnimalAvatar seed={title} className="w-40 h-40" />
                    ) : isShape ? (
                        <div className="w-40 h-40 p-6 bg-white rounded-[2rem] border-4 border-slate-100 flex items-center justify-center relative shadow-2xl">
                            <ShapeIcon name={title} className="w-full h-full" />
                            <DrawingCanvas />
                        </div>
                    ) : isColor ? (
                        <div className="w-40 h-40 rounded-[2rem] border-4 border-white flex items-center justify-center relative shadow-2xl overflow-hidden" style={{ backgroundColor: title.split(' ')[0].toLowerCase() }}>
                            <div className="absolute inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                <span className="text-5xl">🎨</span>
                            </div>
                        </div>
                    ) : (
                        <AnimalAvatar seed={title} className="w-40 h-40" />
                    )}
                </div>

                <div className="grid grid-cols-1 gap-10">
                    <div className="h-[420px] border-4 border-dashed border-slate-200 rounded-[3rem] p-10 flex flex-col items-center justify-center bg-white/50 backdrop-blur-sm relative overflow-hidden group shadow-inner">
                        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                        
                        {image ? (
                             <div className="text-center relative">
                                <AnimalAvatar seed={title} className="w-64 h-64 mx-auto mb-8 opacity-40 grayscale" />
                                <p className="text-slate-400 font-black uppercase tracking-[0.4em] relative z-20">Creative Drawing Zone</p>
                                <DrawingCanvas />
                            </div>
                        ) : isShape ? (
                            <div className="text-center relative">
                                <ShapeIcon name={title} className="w-64 h-64 mx-auto mb-8 opacity-10" />
                                <p className="text-slate-400 font-black uppercase tracking-[0.4em] relative z-20">Trace and Color the {title}</p>
                                <DrawingCanvas />
                            </div>
                        ) : isColor ? (
                             <div className="text-center relative w-full h-full flex flex-col items-center justify-center">
                                <div className="w-48 h-48 rounded-full mb-10 shadow-2xl animate-pulse" style={{ backgroundColor: title.split(' ')[0].toLowerCase() }}></div>
                                <p className="text-slate-400 font-black uppercase tracking-[0.4em] relative z-20">Draw things that are {title.split(' ')[0]}!</p>
                                <DrawingCanvas />
                            </div>
                        ) : (
                            <div className="text-center relative w-full h-full flex flex-col items-center justify-center">
                                <AnimalAvatar seed={title} className="w-48 h-48 mx-auto mb-8 opacity-10" />
                                <p className="text-slate-400 font-black uppercase tracking-[0.4em] relative z-20">Create your {title} masterpiece!</p>
                                <DrawingCanvas />
                            </div>
                        )}
                    </div>
                    
                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <div className="h-px flex-1 bg-slate-200"></div>
                            <h4 className="font-black text-slate-300 uppercase tracking-[0.4em] text-[10px]">Word Trace Challenge</h4>
                            <div className="h-px flex-1 bg-slate-200"></div>
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="h-24 border-2 border-slate-100 bg-white rounded-3xl flex items-center justify-center relative shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-primary/20"></div>
                                    <span className="text-4xl font-black text-slate-200 uppercase tracking-tighter opacity-80 select-none">{title}</span>
                                    <div className="absolute inset-x-8 h-px bg-slate-100 bottom-6 opacity-50"></div>
                                    <DrawingCanvas />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </WorksheetWrapper>
    );
};

export const MatchingWorksheet = ({ title, leftItems, rightItems, id, isPreview }) => {
    return (
        <WorksheetWrapper title={title} id={id} isPreview={isPreview}>
            <div className="flex-1 flex flex-col py-10 px-10 relative">
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <h2 className="text-5xl font-black text-slate-800 mb-2 uppercase tracking-tight">Match the Buddy Pairs!</h2>
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Connect items on the left with their match on the right.</p>
                    </div>
                    <PlayButton text="Draw lines to match the items" className="bg-white shadow-lg" />
                </div>
                
                <div className="flex justify-between items-stretch flex-1 px-16 relative bg-white/50 backdrop-blur-sm rounded-[3rem] border-2 border-slate-100 py-12 shadow-inner overflow-hidden">
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 100%' }}></div>
                    <DrawingCanvas className="pointer-events-auto" />
                    
                    {/* Left Column */}
                    <div className="flex flex-col justify-around relative z-10 pointer-events-none">
                        {leftItems.map((item, i) => (
                            <div key={i} className="flex items-center gap-8 group">
                                <div className="w-24 h-24 bg-white border-4 border-slate-100 rounded-[2rem] flex items-center justify-center text-5xl shadow-xl group-hover:scale-110 transition-transform relative">
                                    {item.icon || '⭐'}
                                    <div className="absolute -top-2 -left-2 w-6 h-6 bg-primary/20 rounded-full border-2 border-white"></div>
                                </div>
                                <span className="text-2xl font-black text-slate-700 uppercase tracking-tight">{item.text}</span>
                                <div className="w-6 h-6 rounded-full border-[6px] border-primary/10 bg-primary/20 shadow-sm"></div>
                            </div>
                        ))}
                    </div>

                    {/* Right Column */}
                    <div className="flex flex-col justify-around relative z-10 pointer-events-none text-right">
                        {rightItems.map((item, i) => (
                            <div key={i} className="flex items-center gap-8 justify-end group">
                                <div className="w-6 h-6 rounded-full border-[6px] border-blue-500/10 bg-blue-500/20 shadow-sm"></div>
                                <span className="text-2xl font-black text-slate-700 uppercase tracking-tight">{item.text}</span>
                                <div className="w-24 h-24 bg-white border-4 border-slate-100 rounded-[2rem] flex items-center justify-center text-5xl shadow-xl group-hover:scale-110 transition-transform relative">
                                    {item.icon || '⭕'}
                                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500/20 rounded-full border-2 border-white"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </WorksheetWrapper>
    );
};

export const UnscrambleWorksheet = ({ title, scrambled, original, id, isPreview }) => {
    const [items, setItems] = useState(scrambled.split(' '));
    const isCorrect = items.join(' ').toLowerCase() === original.toLowerCase();

    return (
        <WorksheetWrapper title={title} id={id} isPreview={isPreview}>
            <div className="flex-1 flex flex-col py-10 px-10 text-center relative">
                <div className="absolute top-4 right-4 flex items-center gap-3">
                    <PlayButton text={original} />
                    {isCorrect && (
                        <motion.div 
                            initial={{ scale: 0 }} 
                            animate={{ scale: 1 }} 
                            className="bg-green-500 text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2"
                        >
                            <Sparkles size={14} /> Correct!
                        </motion.div>
                    )}
                </div>

                <h2 className="text-4xl font-black text-slate-800 mb-2 uppercase tracking-tight">Sentence Unscramble!</h2>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-16">Drag and drop the words into the correct order.</p>

                <Reorder.Group 
                    axis="x" 
                    values={items} 
                    onReorder={setItems}
                    className="flex flex-wrap justify-center gap-4 mb-20"
                >
                    {items.map((word) => (
                        <Reorder.Item 
                            key={word} 
                            value={word}
                            className="px-8 py-4 bg-white border-4 border-dashed border-slate-200 rounded-3xl text-3xl font-black text-slate-600 uppercase tracking-tight cursor-grab active:cursor-grabbing hover:shadow-lg transition-shadow"
                        >
                            {word}
                        </Reorder.Item>
                    ))}
                </Reorder.Group>

                <div className="space-y-16 mt-auto pb-20">
                    <div className="h-40 border-4 border-dashed border-slate-100 rounded-[3rem] flex flex-col items-center justify-center bg-slate-50/30">
                        <p className="text-slate-200 text-sm font-black uppercase tracking-widest opacity-40">Assemble sentence above</p>
                    </div>
                </div>

                <div className="mt-10 p-8 bg-primary/5 rounded-[2.5rem] border-2 border-dashed border-primary/10">
                    <p className="text-[10px] font-black text-primary/40 uppercase tracking-[0.3em] mb-4">Hint: The sentence starts with a capital letter!</p>
                    <p className="text-xl font-black text-slate-300 select-none opacity-20 uppercase tracking-widest">{original}</p>
                </div>
            </div>
        </WorksheetWrapper>
    );
};

export const ComprehensionWorksheet = ({ title, passage, questions, id, isPreview }) => (
    <WorksheetWrapper title={title} id={id} isPreview={isPreview}>
        <div className="flex-1 flex flex-col py-10 px-10">
            <div className="mb-12 relative group">
                <div className="flex justify-between items-start mb-4">
                    <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-[0.4em] inline-block">Reading Corner</span>
                    <PlayButton text={passage} />
                </div>
                <h2 className="text-5xl font-black text-slate-800 uppercase tracking-tight leading-none mb-6">{title}</h2>
                <div className="p-10 bg-slate-50 rounded-[3rem] border-2 border-slate-100 relative">
                    <p className="text-2xl text-slate-600 leading-relaxed font-medium font-serif italic italic whitespace-pre-line">
                        "{passage}"
                    </p>
                    <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-white border-4 border-slate-100 rounded-2xl flex items-center justify-center text-3xl shadow-sm">
                        📖
                    </div>
                </div>
            </div>

            <div className="flex-1">
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.3em] mb-8 flex items-center gap-4">
                    <div className="w-8 h-1 bg-primary/30 rounded-full"></div>
                    Answer the Questions
                </h3>
                <div className="space-y-10">
                    {questions.map((q, i) => (
                        <div key={i} className="space-y-4">
                            <p className="text-xl font-black text-slate-700">Q{i+1}. {q}</p>
                            <div className="h-0.5 bg-slate-100 w-full ml-4"></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </WorksheetWrapper>
);
export const ScienceWorksheet = ({ title = "Science Discovery", itemsToClassify = [], categories = [], id, isPreview }) => {
    return (
        <WorksheetWrapper title={title} id={id} isPreview={isPreview}>
            <div className="flex-1 flex flex-col py-10 px-10 relative">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-4xl font-black text-slate-800 mb-2 uppercase tracking-tight">{title}</h2>
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-6">Drag the items below to their correct secret laboratory zone.</p>
                    </div>
                    <PlayButton text={`${title}. Try to classify the items below.`} className="bg-white shadow-lg" />
                </div>

                <div className="grid grid-cols-2 gap-10 mb-12">
                    {(categories || []).map((cat, i) => (
                        <div key={i} className="border-4 border-slate-100 rounded-[3rem] p-8 bg-white/50 backdrop-blur-sm min-h-[180px] relative shadow-inner overflow-hidden group">
                            <div className="absolute top-0 left-0 w-full h-2 bg-primary/10 group-hover:bg-primary/20 transition-colors"></div>
                            <h3 className="text-2xl font-black text-primary uppercase tracking-tight mb-6 text-center">{cat}</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="h-24 border-2 border-dashed border-slate-200 rounded-[2rem] bg-white/40 flex items-center justify-center text-[8px] text-slate-300 font-black uppercase tracking-widest text-center px-4">Secret Zone A</div>
                                <div className="h-24 border-2 border-dashed border-slate-200 rounded-[2rem] bg-white/40 flex items-center justify-center text-[8px] text-slate-300 font-black uppercase tracking-widest text-center px-4">Secret Zone B</div>
                            </div>
                            <DrawingCanvas className="rounded-[3rem] opacity-20 pointer-events-none" />
                        </div>
                    ))}
                </div>

                <div className="mt-auto bg-slate-50/50 p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-inner">
                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em] mb-8 text-center flex items-center justify-center gap-4">
                        <div className="w-8 h-px bg-slate-200"></div>
                        Science Specimens
                        <div className="w-8 h-px bg-slate-200"></div>
                    </h4>
                    <div className="grid grid-cols-4 gap-6 px-4">
                        {(itemsToClassify || []).map((item, i) => (
                            <motion.div 
                                key={i} 
                                drag
                                dragConstraints={{ left: -300, right: 300, top: -500, bottom: 200 }}
                                whileDrag={{ scale: 1.1, zIndex: 50, rotate: 5 }}
                                className="p-4 bg-white border-2 border-slate-100 rounded-3xl flex flex-col items-center justify-center shadow-md cursor-grab active:cursor-grabbing hover:border-primary/30 transition-colors group relative"
                            >
                                <div className="absolute -top-2 -right-2 w-5 h-5 bg-primary/10 rounded-full border border-white"></div>
                                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{item?.icon || '📦'}</div>
                                <span className="text-[9px] font-black uppercase text-slate-500 tracking-tight">{item?.name || 'Item'}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </WorksheetWrapper>
    );
};


