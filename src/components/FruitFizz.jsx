import React, { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';

const FruitFizz = ({ isFullscreen, activeLesson }) => {
  const problemStr = activeLesson?.title || '3 + 2';
  const match = problemStr.match(/(\d+)\s*\+\s*(\d+)/);
  const targetA = match ? parseInt(match[1]) : 3;
  const targetB = match ? parseInt(match[2]) : 2;

  const [grapesIn, setGrapesIn] = useState(0);
  const [limesIn, setLimesIn] = useState(0);

  useEffect(() => {
    setGrapesIn(0);
    setLimesIn(0);
  }, [activeLesson]);

  const addGrape = () => { if(grapesIn < targetA) setGrapesIn(prev => prev + 1); };
  const addLime = () => { if(limesIn < targetB) setLimesIn(prev => prev + 1); };

  const total = grapesIn + limesIn;
  const targetTotal = targetA + targetB;
  const isComplete = grapesIn === targetA && limesIn === targetB;

  return (
    <div className={`w-full h-full relative rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center bg-[#FFF1E6] p-8 ${isFullscreen ? 'min-h-screen' : 'aspect-video'}`}>
      <div 
        className="absolute inset-0 z-0 opacity-50"
        style={{
            backgroundImage: `url('/images/fruit_blender_1779165705107.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(4px)'
        }}
      />
      
      <div className="z-10 bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-2xl flex gap-12 items-center border-4 border-orange-200">
        
        <div className="bg-[#FFFDF0] p-6 rounded-lg shadow-inner border-2 border-gray-200 w-64 relative font-melt">
            <div className="absolute top-0 left-0 right-0 h-8 flex justify-around -mt-4">
                {[1,2,3,4,5].map(i => <div key={i} className="w-4 h-8 bg-gray-300 rounded-full border border-gray-400"></div>)}
            </div>
            <h3 className="text-2xl font-bold text-center mt-4 mb-6 text-orange-600">Fruit Fizz</h3>
            
            <div className="flex items-center justify-between text-3xl font-bold mb-4">
                <span>{targetA}</span>
                <span className="text-purple-600">🍇</span>
            </div>
            <div className="flex items-center justify-between text-3xl font-bold mb-4 pb-4 border-b-4 border-gray-800">
                <span>+ {targetB}</span>
                <span className="text-green-500">🍋</span>
            </div>
            <div className="flex items-center justify-between text-4xl font-bold text-blue-600">
                <span>{total > 0 ? total : '?'}</span>
                {isComplete && <CheckCircle2 className="w-10 h-10 text-green-500" />}
            </div>
        </div>

        <div className="flex flex-col items-center gap-6">
            <div className="w-64 h-80 bg-blue-100 rounded-b-3xl rounded-t-xl border-8 border-blue-400 relative overflow-hidden flex flex-col justify-end p-4 shadow-inner">
                <div 
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-purple-500 to-green-400 opacity-80 transition-all duration-1000"
                    style={{ height: `${(total / targetTotal) * 100}%` }}
                ></div>
                <div className="z-10 flex flex-wrap gap-2 justify-center">
                    {Array.from({ length: grapesIn }).map((_, i) => <span key={`g-${i}`} className="text-4xl animate-bounce-subtle">🍇</span>)}
                    {Array.from({ length: limesIn }).map((_, i) => <span key={`l-${i}`} className="text-4xl animate-bounce-subtle">🍋</span>)}
                </div>
            </div>

            <div className="flex gap-4">
                <button 
                    onClick={addGrape}
                    disabled={grapesIn >= targetA}
                    className="px-6 py-3 bg-purple-100 border-4 border-purple-400 rounded-2xl text-2xl hover:bg-purple-200 transition-all active:scale-95 disabled:opacity-50 font-bold"
                >
                    Add 🍇
                </button>
                <button 
                    onClick={addLime}
                    disabled={limesIn >= targetB}
                    className="px-6 py-3 bg-green-100 border-4 border-green-400 rounded-2xl text-2xl hover:bg-green-200 transition-all active:scale-95 disabled:opacity-50 font-bold"
                >
                    Add 🍋
                </button>
            </div>
        </div>

      </div>
    </div>
  );
};

export default FruitFizz;
