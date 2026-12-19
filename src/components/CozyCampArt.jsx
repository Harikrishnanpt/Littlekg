import React, { useState, useEffect } from 'react';
import { Palette, Brush, CheckCircle2 } from 'lucide-react';

const CozyCampArt = ({ isFullscreen, activeLesson }) => {
  const [activeColor, setActiveColor] = useState('#EF4444');
  const [paintedAreas, setPaintedAreas] = useState([]);

  useEffect(() => {
    setPaintedAreas([]);
  }, [activeLesson]);

  const colors = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6'];

  const handlePaint = (e) => {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setPaintedAreas([...paintedAreas, { x, y, color: activeColor }]);
  };

  return (
    <div className={`w-full h-full relative rounded-3xl overflow-hidden shadow-2xl bg-[#1A1A2E] flex flex-col ${isFullscreen ? 'min-h-screen' : 'aspect-video'}`}>
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border-2 border-white">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Palette className="w-8 h-8 text-orange-500" />
          {activeLesson?.title || '"What a cozy camp!" cheered Kodi.'}
        </h2>
        <div className="flex gap-2 bg-gray-100 p-2 rounded-xl">
          {colors.map(c => (
            <button 
              key={c}
              onClick={() => setActiveColor(c)}
              className={`w-10 h-10 rounded-full border-4 transition-all ${activeColor === c ? 'scale-110 shadow-lg border-white' : 'border-transparent hover:scale-105'}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      <div 
        className="flex-1 relative cursor-crosshair overflow-hidden"
        onClick={handlePaint}
        style={{
            backgroundImage: `url('/images/cozy_camp_art_1779165593853.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}
      >
        {paintedAreas.map((area, i) => (
          <div 
            key={i}
            className="absolute w-12 h-12 rounded-full animate-bounce-subtle mix-blend-multiply opacity-80"
            style={{ 
              left: area.x - 24, 
              top: area.y - 24, 
              backgroundColor: area.color,
              filter: 'blur(8px)'
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default CozyCampArt;
