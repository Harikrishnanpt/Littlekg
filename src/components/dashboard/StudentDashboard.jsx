import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { Layout, BookOpen, Puzzle as PuzzleIcon, Palette, LineChart, Award, ChevronRight, PlayCircle, Star, Sparkles, Paintbrush } from 'lucide-react';
import DrawingCanvas from './DrawingCanvas';

const courses = [
  {
    id: 'smart-sheets',
    title: 'Smart Sheets',
    description: 'Interactive exercises for phonics and logic.',
    icon: <BookOpen className="text-white w-8 h-8" />,
    color: 'bg-blue-400',
    progress: 45,
    lessons: 24,
  },
  {
    id: '3d-puzzles',
    title: '3D Puzzles',
    description: 'Sharpen critical thinking with blocks.',
    icon: <PuzzleIcon className="text-white w-8 h-8" />,
    color: 'bg-purple-400',
    progress: 12,
    lessons: 15,
  },
  {
    id: 'creative-lab',
    title: 'Creative Lab',
    description: 'Hands-on activities and painting.',
    icon: <Palette className="text-white w-8 h-8" />,
    color: 'bg-orange-400',
    progress: 0,
    lessons: 10,
  },
  {
    id: 'progress-tracker',
    title: 'Skill Growth',
    description: 'Real-time subject reports and milestones.',
    icon: <LineChart className="text-white w-8 h-8" />,
    color: 'bg-green-400',
    progress: 65,
    lessons: 18,
  }
];

const StudentDashboard = () => {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const [isCanvasOpen, setIsCanvasOpen] = useState(false);

  React.useEffect(() => {
    if (user?.role === 'admin') {
      navigate('/admin');
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 md:px-8 lg:px-24 overflow-hidden relative kid-canvas-bg transition-colors duration-500">
      
      {/* Floating Letters & Shapes Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Letters */}
        <motion.div 
          className="absolute top-32 left-10 text-6xl font-black text-pink-400 opacity-60 animate-float-slow"
          style={{ fontFamily: 'Comic Sans MS, cursive, sans-serif' }}
        >A</motion.div>
        <motion.div 
          className="absolute top-40 right-20 text-7xl font-black text-blue-400 opacity-60 animate-float-delayed"
          style={{ fontFamily: 'Comic Sans MS, cursive, sans-serif' }}
        >B</motion.div>
        <motion.div 
          className="absolute bottom-40 left-1/4 text-8xl font-black text-yellow-400 opacity-50 animate-float-fast"
          style={{ fontFamily: 'Comic Sans MS, cursive, sans-serif' }}
        >C</motion.div>
        
        {/* Shapes */}
        <div className="absolute top-1/4 left-1/3 w-16 h-16 bg-green-300 rounded-full opacity-50 animate-float-slow blur-sm"></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-purple-300 rounded-lg rotate-12 opacity-50 animate-float-delayed blur-sm"></div>
        <div className="absolute top-1/2 right-10 w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[50px] border-b-orange-300 opacity-50 animate-float-fast blur-sm rotate-45"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Fun Bouncy Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16 relative">
          <div className="flex flex-col gap-4 relative w-full md:w-auto items-center md:items-start text-center md:text-left">
            <motion.div 
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.6 }}
              className="bg-white border-4 border-slate-700 shadow-[8px_8px_0px_#334155] px-8 py-3 rounded-full mb-2 inline-flex items-center gap-3 transform rotate-[-2deg] hover:rotate-0 transition-transform cursor-default"
            >
              <Sparkles className="text-yellow-500 w-6 h-6 animate-pulse" />
              <span className="text-xl md:text-2xl font-black uppercase tracking-wider text-pink-500">
                Hi, {user?.child_name || user?.name || 'Explorer'}!
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
              className="text-5xl md:text-7xl font-black tracking-tighter text-slate-800 drop-shadow-md"
            >
              Let's <span className="text-blue-500 animate-bounce-slow inline-block">Play</span> & <br/>
              <span className="text-orange-500 inline-block rotate-2">Learn!</span>
            </motion.h1>
          </div>

          {/* Achievement Badge - Styled as a sticker */}
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="flex items-center gap-4 bg-yellow-100 border-4 border-yellow-400 p-4 rounded-full shadow-[6px_6px_0px_#facc15] cursor-pointer"
          >
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center border-2 border-yellow-300">
              <Award className="text-yellow-500 w-8 h-8" />
            </div>
            <div className="pr-4">
              <p className="text-xs font-black uppercase text-yellow-700 tracking-wider">My Stars</p>
              <p className="text-2xl font-black text-yellow-600">12 Badges</p>
            </div>
          </motion.div>
        </div>

        {/* The Creative Canvas Section */}
        <section className="mb-16">
           <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="canvas-card rounded-[2rem] p-6 md:p-10 flex flex-col lg:flex-row gap-8 items-center bg-white"
            >
              <div className="flex-1 space-y-6">
                 <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-600 rounded-full border-2 border-pink-200">
                    <Paintbrush size={18} />
                    <span className="text-xs font-black uppercase tracking-widest">Creative Corner</span>
                 </div>
                 <h2 className="text-4xl md:text-5xl font-black text-slate-800 leading-tight">
                    Draw Your <span className="text-purple-500">Dreams!</span>
                 </h2>
                 <p className="text-slate-600 font-bold text-lg">
                    Grab your digital brushes and start painting in our Creative Lab. 
                 </p>
                 <button 
                    onClick={() => setIsCanvasOpen(true)}
                    className="px-8 py-4 bg-purple-500 text-white rounded-full font-black text-xl hover:bg-purple-600 border-4 border-purple-700 shadow-[4px_4px_0px_#581c87] hover:shadow-[6px_6px_0px_#581c87] active:shadow-none active:translate-y-1 active:translate-x-1 transition-all"
                 >
                    Start Painting!
                 </button>
              </div>
              <div 
                onClick={() => setIsCanvasOpen(true)}
                className="w-full lg:w-1/2 aspect-video bg-slate-50 border-4 border-dashed border-slate-300 rounded-3xl flex items-center justify-center relative group overflow-hidden cursor-pointer hover:border-purple-400 hover:bg-purple-50/30 transition-all duration-300"
              >
                  <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiMzMzQxNTUiLz48L3N2Zz4=')] bg-[length:20px_20px]">
                  </div>
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="text-slate-300 group-hover:text-pink-300 transition-colors z-10"
                  >
                     <Palette size={80} />
                  </motion.div>
                  <p className="absolute bottom-6 font-bold text-slate-400 group-hover:text-purple-400 transition-colors z-10">Your Canvas is Waiting...</p>
              </div>
           </motion.div>
        </section>

        {/* Continue Learning - Big Playful Button */}
        <section className="mb-16">
            <h2 className="text-2xl font-black mb-6 flex items-center gap-3 text-slate-800">
               <PlayCircle className="text-blue-500 w-8 h-8" />
               Jump Back In!
            </h2>
            <div 
              onClick={() => navigate('/learn/smart-sheets')}
              className="canvas-card rounded-[2rem] p-6 flex flex-col md:flex-row items-center gap-8 cursor-pointer bg-blue-50/50"
            >
                 <div className="w-full md:w-48 aspect-video bg-blue-400 rounded-2xl flex items-center justify-center border-4 border-blue-600 shadow-[4px_4px_0px_#2563eb] transform -rotate-2 group-hover:rotate-0 transition-transform">
                    <BookOpen size={48} className="text-white" />
                 </div>
                 <div className="flex-1 flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-full bg-blue-200 text-blue-700 text-[10px] font-black uppercase tracking-widest border-2 border-blue-300">In Progress</span>
                    </div>
                    <h3 className="text-3xl font-black text-slate-800">Smart Sheets: Level 1</h3>
                    <div className="w-full h-4 bg-white border-2 border-slate-300 rounded-full overflow-hidden mt-2 relative">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '45%' }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-blue-500 rounded-full relative"
                        >
                          <div className="absolute top-0 right-0 bottom-0 left-0 bg-white/20" style={{ backgroundImage: 'linear-gradient(45deg,rgba(255,255,255,.15) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.15) 50%,rgba(255,255,255,.15) 75%,transparent 75%,transparent)', backgroundSize: '1rem 1rem' }}></div>
                        </motion.div>
                    </div>
                    <p className="text-slate-500 font-bold text-sm">45% Completed • 12 of 24 lessons</p>
                 </div>
                 <div className="w-16 h-16 rounded-full bg-blue-500 text-white flex items-center justify-center border-4 border-blue-700 shadow-[4px_4px_0px_#1d4ed8] group-hover:scale-110 transition-transform">
                    <ChevronRight size={32} />
                 </div>
            </div>
        </section>

        {/* Browse Library - Colorful Blocks */}
        <section>
          <div className="flex justify-between items-center mb-8">
             <h2 className="text-2xl font-black flex items-center gap-3 text-slate-800">
                <Layout className="text-purple-500 w-8 h-8" />
                Your Learning Blocks
             </h2>
             <button 
                onClick={() => navigate('/syllabus')}
                className="px-6 py-3 bg-white border-4 border-slate-700 rounded-full font-black text-sm uppercase tracking-widest shadow-[4px_4px_0px_#334155] hover:shadow-[6px_6px_0px_#334155] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all flex items-center gap-2 text-slate-700"
             >
                See All <ChevronRight size={18} />
             </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {courses.map((course, idx) => (
              <motion.div 
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => navigate(`/learn/${course.id}`)}
                className="canvas-card rounded-[2rem] p-6 cursor-pointer flex flex-col group bg-white"
              >
                <div className={`w-16 h-16 rounded-2xl ${course.color} flex items-center justify-center mb-6 border-4 border-slate-700 shadow-[4px_4px_0px_#334155] group-hover:-translate-y-2 group-hover:rotate-6 transition-transform`}>
                    {course.icon}
                </div>
                <h3 className="text-2xl font-black mb-3 text-slate-800">{course.title}</h3>
                <p className="text-slate-500 font-bold leading-relaxed mb-6 flex-1 text-sm">
                  {course.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t-4 border-dashed border-slate-200">
                  <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Progress</span>
                      <span className="font-black text-slate-700">{course.progress}%</span>
                  </div>
                  <div className="flex flex-col items-end">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Lessons</span>
                      <span className="font-black text-slate-700">{course.lessons}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      {/* Full-screen Drawing Canvas Modal */}
      <DrawingCanvas isOpen={isCanvasOpen} onClose={() => setIsCanvasOpen(false)} />
    </div>
  );
};

export default StudentDashboard;
