import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Star, ArrowRight, RotateCcw, Award, Trophy, PartyPopper } from 'lucide-react';

const QuizModule = ({ quizData, onComplete }) => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);
    const [shake, setShake] = useState(false);

    const activeQuestion = quizData[currentQuestion];

    const handleOptionSelect = (optionIndex) => {
        if (selectedOption !== null) return;

        setSelectedOption(optionIndex);
        const correct = optionIndex === activeQuestion.correctAnswer;
        setIsCorrect(correct);

        if (correct) {
            setScore(prev => prev + 1);
        } else {
            setShake(true);
            setTimeout(() => setShake(false), 500);
        }

        setTimeout(() => {
            if (currentQuestion < quizData.length - 1) {
                setCurrentQuestion(prev => prev + 1);
                setSelectedOption(null);
                setIsCorrect(null);
            } else {
                setShowResult(true);
            }
        }, 1500);
    };

    const resetQuiz = () => {
        setCurrentQuestion(0);
        setScore(0);
        setShowResult(false);
        setSelectedOption(null);
        setIsCorrect(null);
    };

    if (showResult) {
        return (
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center gap-8 p-12 bg-white/40 backdrop-blur-3xl rounded-[4rem] border-4 border-white shadow-2xl max-w-2xl w-full"
            >
                <div className="relative">
                    <motion.div 
                        animate={{ rotate: [0, 10, -10, 10, 0], scale: [1, 1.1, 1] }}
                        transition={{ duration: 0.5, repeat: score >= 8 ? 3 : 0 }}
                    >
                        {score >= 8 ? <Trophy size={120} className="text-yellow-400 drop-shadow-2xl" /> : <Award size={120} className="text-blue-400" />}
                    </motion.div>
                    {score >= 8 && <PartyPopper className="absolute -top-4 -right-4 text-pink-500 animate-bounce" size={40} />}
                </div>

                <div>
                    <h2 className="text-5xl font-black font-headline tracking-tight text-slate-800 mb-2">
                        {score >= 8 ? "Simply Magical!" : "Great Effort!"}
                    </h2>
                    <p className="text-xl font-bold text-slate-500">You scored {score} out of {quizData.length} stars!</p>
                </div>

                <div className="flex gap-2">
                    {[...Array(10)].map((_, i) => (
                        <motion.div 
                            key={i}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Star size={24} fill={i < score ? "#fbbf24" : "none"} className={i < score ? "text-yellow-400" : "text-slate-200"} />
                        </motion.div>
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full px-8">
                    <button 
                        onClick={resetQuiz}
                        className="flex-1 flex items-center justify-center gap-2 py-5 rounded-3xl bg-slate-100 text-slate-600 font-black uppercase tracking-widest hover:bg-slate-200 transition-all active:scale-95"
                    >
                        <RotateCcw size={20} /> Try Again
                    </button>
                    <button 
                        onClick={() => onComplete?.(score)}
                        className="flex-1 flex items-center justify-center gap-2 py-5 rounded-3xl bg-primary text-white font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all text-sm"
                    >
                        Awesome! <CheckCircle2 size={20} />
                    </button>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="w-full max-w-4xl flex flex-col gap-10">
            {/* Header / Progress */}
            <div className="flex items-center justify-between px-4">
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Chapter Exam</span>
                    <h3 className="text-2xl font-black text-slate-800">Question {currentQuestion + 1} of {quizData.length}</h3>
                </div>
                <div className="flex gap-1">
                    {[...Array(quizData.length)].map((_, i) => (
                        <div 
                            key={i} 
                            className={`h-2 rounded-full transition-all duration-500 ${i === currentQuestion ? 'w-8 bg-primary' : i < currentQuestion ? 'w-2 bg-green-400' : 'w-2 bg-slate-200'}`} 
                        />
                    ))}
                </div>
            </div>

            {/* Question Card */}
            <motion.div 
                key={currentQuestion}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                className={`bg-white/80 backdrop-blur-xl rounded-[4rem] p-12 border-4 border-white shadow-2xl relative overflow-hidden transition-all duration-300 ${shake ? 'animate-shake border-red-200' : ''}`}
            >
                {/* Visual Hint Icon */}
                <div className="absolute -top-10 -right-10 opacity-[0.05] grayscale brightness-50 pointer-events-none">
                    <span className="material-symbols-outlined text-[15rem] leading-none">quiz</span>
                </div>

                <div className="relative z-10 flex flex-col gap-12">
                    <h2 className="text-4xl md:text-5xl font-black font-headline text-center text-slate-800 leading-tight">
                        {activeQuestion.question}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {activeQuestion.options.map((option, idx) => {
                            const isSelected = selectedOption === idx;
                            const isCorrectOption = isCorrect !== null && idx === activeQuestion.correctAnswer;
                            const isWrongOption = isSelected && isCorrect === false;

                            return (
                                <motion.button
                                    key={idx}
                                    whileHover={selectedOption === null ? { scale: 1.02, y: -5 } : {}}
                                    whileTap={selectedOption === null ? { scale: 0.98 } : {}}
                                    onClick={() => handleOptionSelect(idx)}
                                    disabled={selectedOption !== null}
                                    className={`
                                        relative group p-8 rounded-[2.5rem] border-4 text-2xl font-black transition-all duration-300 min-h-[120px] flex items-center justify-center
                                        ${selectedOption === null 
                                            ? 'bg-slate-50 border-slate-100 text-slate-700 hover:bg-white hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5' 
                                            : isCorrectOption 
                                                ? 'bg-green-500 border-green-300 text-white shadow-xl shadow-green-200' 
                                                : isWrongOption 
                                                    ? 'bg-red-500 border-red-300 text-white' 
                                                    : 'bg-slate-50 border-slate-100 text-slate-300 opacity-50'}
                                    `}
                                >
                                    {option}
                                    <div className="absolute top-4 right-4 group-hover:scale-110 transition-transform">
                                        {isCorrectOption && <CheckCircle2 size={32} className="text-white" />}
                                        {isWrongOption && <XCircle size={32} className="text-white" />}
                                    </div>
                                </motion.button>
                            );
                        })}
                    </div>
                </div>
            </motion.div>

            {/* Hint Box (Optional) */}
            <AnimatePresence>
                {selectedOption !== null && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-center font-black p-4 rounded-full ${isCorrect ? 'text-green-500 bg-green-50' : 'text-red-500 bg-red-50'}`}
                    >
                        {isCorrect ? "✨ Amazing Job! Moving to next stars... ✨" : "Oops! Let's keep exploring! 🚀"}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default QuizModule;
