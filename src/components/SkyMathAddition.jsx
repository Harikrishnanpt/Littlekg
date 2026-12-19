import React, { useState, useEffect } from 'react';

const SkyMathAddition = ({ isFullscreen, activeLesson }) => {
  const problemStr = activeLesson?.title || '15 + 20';
  const match = problemStr.match(/(\d+)\s*\+\s*(\d+)/);
  const numA = match ? parseInt(match[1]) : 15;
  const numB = match ? parseInt(match[2]) : 20;
  
  const [answer, setAnswer] = useState('');
  const options = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

  useEffect(() => {
    setAnswer('');
  }, [activeLesson]);

  const handleSelect = (num) => {
    if (answer.length < 3) {
      setAnswer(prev => prev + num);
    }
  };

  const isCorrect = parseInt(answer) === (numA + numB);

  return (
    <div className={`w-full h-full relative rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-center p-8 ${isFullscreen ? 'min-h-screen' : 'aspect-video'}`}>
      <div 
        className="absolute inset-0 z-0 opacity-80"
        style={{
            backgroundImage: `url('/images/sunrise_bg_1779165945585.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(1px)'
        }}
      />
      
      <div className="z-10 flex flex-col items-center gap-12">
        
        <div className="bg-[#FFFDF0] p-10 rounded-2xl shadow-2xl border-4 border-yellow-100 font-melt w-80 relative transform -rotate-2">
            <div className="absolute top-0 left-0 right-0 h-6 flex justify-around -mt-3">
                {[1,2,3,4,5,6,7].map(i => <div key={i} className="w-4 h-6 bg-gray-300 rounded-full shadow-sm"></div>)}
            </div>
            
            <div className="text-6xl font-bold flex flex-col items-end gap-4 mt-8 mr-4 tracking-widest text-gray-800">
                <span>{String(numA).split('').join(' ')}</span>
                <span className="relative">
                    <span className="absolute -left-12">+</span>
                    {String(numB).split('').join(' ')}
                </span>
                <div className="w-full h-1 bg-gray-800 rounded-full my-2"></div>
                <div className={`text-blue-600 transition-all ${isCorrect ? 'text-green-500 scale-110' : ''}`}>
                    {answer.split('').join(' ') || '  '}
                    {answer.length === 1 && <span className="opacity-0"> 0</span>}
                </div>
            </div>
        </div>

        <div className="flex gap-4 p-6 bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border-2 border-white">
            {options.map(num => (
                <button
                    key={num}
                    onClick={() => handleSelect(num)}
                    className="w-16 h-16 bg-white rounded-xl shadow-md text-3xl font-bold text-blue-600 hover:scale-110 hover:bg-blue-50 hover:text-blue-700 transition-all active:scale-95 border-2 border-blue-100"
                >
                    {num}
                </button>
            ))}
            <button 
                onClick={() => setAnswer('')} 
                className="w-16 h-16 bg-red-100 rounded-xl shadow-md text-2xl font-bold text-red-600 hover:scale-110 hover:bg-red-200 transition-all active:scale-95"
            >
                C
            </button>
        </div>

        {isCorrect && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
                <div className="bg-yellow-400 text-yellow-900 px-12 py-6 rounded-full text-5xl font-bold shadow-[0_0_50px_rgba(250,204,21,0.8)] animate-bounce border-4 border-yellow-200">
                    Awesome! ⭐
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default SkyMathAddition;
