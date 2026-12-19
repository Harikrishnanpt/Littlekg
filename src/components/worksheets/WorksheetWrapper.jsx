import React from 'react';
import Logo from '../Logo';
import { speak, PlayButton } from './InteractiveTools';
import { Volume2, Sparkles, Star, Sun, Cloud, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const DoodleLayer = () => (
    <div className="absolute inset-0 pointer-events-none opacity-[0.08] overflow-hidden">
        <Star className="absolute top-10 left-10 rotate-12 text-primary" size={48} />
        <Heart className="absolute top-1/4 right-20 -rotate-12 text-pink-500" size={32} />
        <Cloud className="absolute bottom-1/4 left-20 rotate-6 text-blue-400" size={64} />
        <Sun className="absolute top-1/2 right-10 animate-spin-slow text-amber-400" size={56} />
        <Star className="absolute bottom-20 right-1/4 -rotate-45 text-primary" size={24} />
        <div className="absolute top-1/3 left-1/2 w-40 h-40 border-4 border-dashed border-slate-400 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-20"></div>
    </div>
);

const WorksheetWrapper = ({ children, title, id, isPreview = false }) => {
    return (
        <div
            id={id}
            className={`worksheet-container relative bg-[#fffdf5] overflow-hidden mx-auto shadow-2xl transition-all duration-500 ${isPreview ? 'w-full aspect-[210/297] h-auto rounded-[2.5rem]' : ''}`}
            style={!isPreview ? {
                width: '210mm',
                height: '297mm',
                padding: '15mm',
                boxSizing: 'border-box',
                position: 'relative',
            } : {
                padding: '5%',
                boxSizing: 'border-box',
                position: 'relative'
            }}
        >
            {/* Paper Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/felt.png")' }}></div>
            
            <DoodleLayer />

            {/* Creative Colorful Border */}
            <div className="absolute inset-4 pointer-events-none border-[8px] border-primary/5 rounded-[2.5rem] z-0"></div>
            <div className="absolute inset-8 pointer-events-none border-[2px] border-dashed border-primary/10 rounded-[2rem] z-0"></div>

            {/* Header */}
            <div className={`relative z-10 flex justify-between items-center border-b-2 border-slate-100/50 ${isPreview ? 'mb-6 pb-4' : 'mb-10 pb-6'}`}>
                <div className="flex flex-col">
                    <div className="flex items-center gap-4">
                        <Logo className="text-primary w-32 md:w-40" />
                        <div className="h-8 w-px bg-slate-200"></div>
                        <PlayButton text={title} className="scale-75 md:scale-100 bg-white shadow-lg" />
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                        <Sparkles size={12} className="text-primary" />
                        <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Creative Learning Studio</span>
                    </div>
                </div>
                <div className="text-right">
                    <div className="px-4 py-1 bg-primary/5 rounded-full border border-primary/10 mb-1">
                         <span className="text-[8px] font-black text-primary uppercase tracking-[0.2em]">Sheet ID: LK-{id?.split('-')[1]?.toUpperCase() || 'GEN'}</span>
                    </div>
                    <span className="text-[8px] md:text-[10px] font-black text-slate-300 uppercase tracking-widest block">{title}</span>
                </div>
            </div>

            {/* Content Area */}
            <div className="relative z-10 flex-1 flex flex-col min-h-0 overflow-hidden">
                {children}
            </div>

            {/* Footer */}
            <div className={`absolute bottom-6 left-10 right-10 flex justify-between items-center text-[8px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 border-t border-slate-100 pt-6`}>
                <div className="flex items-center gap-4">
                    <span className="bg-slate-100 px-3 py-1 rounded-full text-slate-500">© LittleKg</span>
                    <span className="hidden sm:inline">Name: _________________</span>
                </div>
                <div className="flex items-center gap-3">
                     <div className="w-6 h-6 rounded-full border-2 border-primary/20 flex items-center justify-center text-[10px]">⭐</div>
                     <span>Date: _______</span>
                </div>
            </div>
        </div>
    );
};

export default WorksheetWrapper;
