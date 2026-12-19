import React, { useState, useEffect } from 'react';
import { ArrowDownCircle } from 'lucide-react';

const GorillaTracing = ({ isFullscreen, activeLesson }) => {
  const [traced, setTraced] = useState(0);

  const letter = activeLesson?.title?.split(' ')[1] || 'G';

  useEffect(() => {
    setTraced(0);
  }, [activeLesson]);

  const paths = {
    'G': "M 80 30 C 80 10, 20 10, 20 60 C 20 110, 80 110, 80 70 L 50 70",
    'H': "M 25 10 L 25 110 M 25 60 L 75 60 M 75 10 L 75 110",
    'I': "M 50 10 L 50 110",
    'J': "M 80 10 L 80 90 C 80 115, 20 115, 20 90",
    'K': "M 25 10 L 25 110 M 75 10 L 25 60 L 75 110",
    'L': "M 35 10 L 35 105 L 75 105",
    'M': "M 15 110 L 15 10 L 50 70 L 85 10 L 85 110"
  };

  const currentPath = paths[letter] || paths['G'];

  const handleTrace = (e) => {
    if (traced < 100) {
      setTraced(prev => Math.min(prev + 2.5, 100));
    }
  };

  return (
    <div className={`w-full h-full relative rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center p-8 ${isFullscreen ? 'min-h-screen' : 'aspect-video'}`}>
      <div 
        className="absolute inset-0 z-0"
        style={{
            backgroundImage: `url('/images/gorilla_tracing_1779165608464.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}
      />
      
      <div className="absolute inset-0 bg-black/20" />

      <div className="z-10 relative flex items-center justify-center">
        <div 
          className="relative w-80 h-96 cursor-crosshair group"
          onMouseMove={handleTrace}
          onTouchMove={handleTrace}
        >
          <svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-2xl">
            <path 
              d={currentPath} 
              fill="none" 
              stroke="#FFF" 
              strokeWidth="15" 
              strokeLinecap="round"
              strokeDasharray="1 10"
              opacity="0.5"
            />
            <path 
              d={currentPath} 
              fill="none" 
              stroke="#EF4444" 
              strokeWidth="15" 
              strokeLinecap="round"
              strokeDasharray="400"
              strokeDashoffset={400 - (traced * 4)}
              className="transition-all duration-100 ease-out"
            />
          </svg>
          
          {traced === 0 && (
            <div className="absolute top-4 right-2 animate-bounce">
                <ArrowDownCircle className="w-12 h-12 text-blue-400 bg-white rounded-full" />
            </div>
          )}

          {traced === 100 && (
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white px-8 py-4 rounded-full text-green-500 font-bold text-4xl shadow-2xl animate-bounce">
                    Perfect! 🌟
                </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GorillaTracing;
