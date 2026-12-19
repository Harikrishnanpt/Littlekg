import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SchoolMaze3D from '../components/SchoolMaze3D';

const AdventurePathPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-50 pt-10 pb-20 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
                    <button 
                        onClick={() => navigate('/')}
                        className="group flex items-center gap-3 bg-white px-6 py-3 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100"
                    >
                        <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">arrow_back</span>
                        <span className="font-black text-slate-600 group-hover:text-slate-900 transition-colors">Back to Hub</span>
                    </button>

                    <div className="text-center">
                        <motion.h1 
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="text-5xl font-black font-headline text-slate-900 tracking-tighter"
                        >
                            School <span className="text-primary italic">Adventure</span>
                        </motion.h1>
                        <p className="text-slate-500 font-bold mt-1 uppercase tracking-widest text-[10px]">Route Finding Challenge</p>
                    </div>

                    <div className="w-[140px] hidden md:block" /> {/* Spacer */}
                </div>

                {/* Game Container */}
                <div className="w-full aspect-video md:aspect-auto md:h-[750px] relative">
                    <SchoolMaze3D />
                </div>

                {/* Instructions Footer */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                        <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-orange-500">grid_view</span>
                        </div>
                        <h4 className="text-xl font-black text-slate-800 mb-2">Find the Path</h4>
                        <p className="text-slate-500 font-medium text-sm leading-relaxed">
                            Navigate through the playful garden maze. Look for the shortest route to the primary school!
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-green-500">touch_app</span>
                        </div>
                        <h4 className="text-xl font-black text-slate-800 mb-2">Easy Controls</h4>
                        <p className="text-slate-500 font-medium text-sm leading-relaxed">
                            Just tap on the path where you want to go. Our friend will hop and skip to follow your lead.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-blue-500">celebration</span>
                        </div>
                        <h4 className="text-xl font-black text-slate-800 mb-2">Win & Celebrate</h4>
                        <p className="text-slate-500 font-medium text-sm leading-relaxed">
                            Reach the school gate to celebrate your victory! How many steps will it take you?
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdventurePathPage;
