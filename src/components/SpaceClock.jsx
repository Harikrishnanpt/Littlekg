import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

const SpaceClock = ({ isFullscreen, activeLesson }) => {
  const targetTimeStr = activeLesson?.title || '12:00';
  const parts = targetTimeStr.split(':');
  const targetHour = parseInt(parts[0] || '12') % 12;
  const targetMinute = parseInt(parts[1] || '00');

  const [userHour, setUserHour] = useState(12);
  const [userMinute, setUserMinute] = useState(0);

  useEffect(() => {
    setUserHour(12);
    setUserMinute(0);
  }, [activeLesson]);

  const incrementHour = () => {
    setUserHour(prev => (prev % 12) + 1);
  };

  const decrementHour = () => {
    setUserHour(prev => prev === 1 ? 12 : prev - 1);
  };

  const incrementMinute = () => {
    setUserMinute(prev => (prev + 5) % 60);
  };

  const decrementMinute = () => {
    setUserMinute(prev => prev === 0 ? 55 : prev - 5);
  };

  const hourAngle = (userHour * 30) + (userMinute * 0.5);
  const minuteAngle = userMinute * 6;
  const isCorrect = (userHour % 12) === targetHour && userMinute === targetMinute;

  return (
    <div 
        className={`w-full h-full relative rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center p-8 ${isFullscreen ? 'min-h-screen' : 'aspect-video'}`}
        style={{
            backgroundImage: `url('/images/space_bg_1779165657470.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}
    >
      <div className="absolute inset-0 bg-blue-900/60 backdrop-blur-sm"></div>

      <div className="z-10 flex gap-12 items-center">
          
        <div className="relative w-80 h-80 bg-orange-400 rounded-full border-8 border-orange-600 shadow-[0_0_50px_rgba(251,146,60,0.5)] flex items-center justify-center">
            <div className="absolute inset-2 bg-[#FFF9C4] rounded-full shadow-inner"></div>
            
            {[...Array(12)].map((_, i) => {
                const num = i + 1;
                const angle = (num * 30) * (Math.PI / 180);
                const x = Math.sin(angle) * 120;
                const y = -Math.cos(angle) * 120;
                
                return (
                    <div 
                        key={num} 
                        className="absolute text-2xl font-bold text-gray-800"
                        style={{ transform: `translate(${x}px, ${y}px)` }}
                    >
                        {num}
                    </div>
                );
            })}

             <div className="absolute w-4 h-4 bg-red-500 rounded-full z-30 shadow-md"></div>
 
             <div 
                 className="absolute w-2.5 h-24 bg-gray-900 rounded-full origin-bottom z-20"
                 style={{ transform: `rotate(${hourAngle}deg) translateY(-40px)` }}
             ></div>
             
             <div 
                 className="absolute w-1.5 h-32 bg-blue-500 rounded-full origin-bottom z-10"
                 style={{ transform: `rotate(${minuteAngle}deg) translateY(-50px)` }}
             ></div>
         </div>
 
         <div className="flex flex-col gap-6">
             <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl border-4 border-orange-200 shadow-xl flex flex-col items-center">
                 <span className="text-gray-500 font-bold mb-2">Target Time</span>
                 <span className="text-5xl font-black text-orange-500 font-mono bg-orange-50 px-6 py-2 rounded-2xl">{targetTimeStr}</span>
             </div>
 
             <div className="bg-gray-800 text-green-400 font-mono text-6xl font-bold p-8 rounded-3xl border-4 border-gray-600 shadow-2xl flex flex-col items-center gap-4">
                 <div className="flex items-center gap-4">
                     <Clock className="w-12 h-12 text-gray-400" />
                     {String(userHour).padStart(2, '0')}:{String(userMinute).padStart(2, '0')}
                 </div>
                 
                 <div className="flex gap-2 mt-4 text-lg">
                     <button onClick={decrementHour} className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded-xl text-white font-bold">- Hr</button>
                     <button onClick={incrementHour} className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded-xl text-white font-bold">+ Hr</button>
                     <button onClick={decrementMinute} className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded-xl text-white font-bold">- Min</button>
                     <button onClick={incrementMinute} className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded-xl text-white font-bold">+ Min</button>
                 </div>
             </div>
         </div>
 
         {isCorrect && (
             <div className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center rounded-3xl animate-fade-in">
                 <div className="bg-yellow-400 text-yellow-900 p-12 rounded-full text-5xl font-bold shadow-[0_0_50px_rgba(250,204,21,0.8)] animate-bounce border-4 border-yellow-200 flex flex-col items-center gap-4">
                     <span>⭐ Brilliant! ⭐</span>
                     <span className="text-2xl font-medium">You set the clock to {targetTimeStr}!</span>
                 </div>
             </div>
         )}
      </div>
    </div>
  );
};

export default SpaceClock;
