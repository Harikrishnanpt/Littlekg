import React, { useState, useEffect, useMemo } from 'react';
import { Star, CheckCircle } from 'lucide-react';

const SpaceWordSearch = ({ isFullscreen, activeLesson }) => {
  const targetWord = activeLesson?.title?.split(': ')[1] || 'MARCH';
  const wordsToFind = [targetWord];
  const [foundWords, setFoundWords] = useState([]);
  
  useEffect(() => {
      setFoundWords([]);
  }, [activeLesson]);
  
  const { grid, highlights } = useMemo(() => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const size = 7;
      let newGrid = Array(size).fill(0).map(() => Array(size).fill(0).map(() => chars[Math.floor(Math.random() * chars.length)]));
      let newHighlights = { [targetWord]: [] };
      
      const wordLen = targetWord.length;
      const isHorizontal = Math.random() > 0.5;
      
      if (isHorizontal) {
          const row = Math.floor(Math.random() * size);
          const startCol = Math.floor(Math.random() * (size - wordLen + 1));
          for (let i = 0; i < wordLen; i++) {
              newGrid[row][startCol + i] = targetWord[i];
              newHighlights[targetWord].push([row, startCol + i]);
          }
      } else {
          const col = Math.floor(Math.random() * size);
          const startRow = Math.floor(Math.random() * (size - wordLen + 1));
          for (let i = 0; i < wordLen; i++) {
              newGrid[startRow + i][col] = targetWord[i];
              newHighlights[targetWord].push([startRow + i, col]);
          }
      }
      return { grid: newGrid, highlights: newHighlights };
  }, [targetWord]);

  const handleWordClick = (word) => {
    if (!foundWords.includes(word)) {
      setFoundWords([...foundWords, word]);
    }
  };

  const isHighlighted = (r, c) => {
    for (let word of foundWords) {
      if (highlights[word].some(pos => pos[0] === r && pos[1] === c)) {
        return true;
      }
    }
    return false;
  };

  return (
    <div 
        className={`w-full h-full relative rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-center p-8 ${isFullscreen ? 'min-h-screen' : 'aspect-video'}`}
        style={{
            backgroundImage: `url('/images/space_bg_1779165657470.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}
    >
      <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-[2px]"></div>

      <div className="z-10 bg-white/10 backdrop-blur-md p-8 rounded-3xl border-2 border-white/20 shadow-2xl flex flex-col items-center">
        <h2 className="text-2xl font-bold text-white mb-6 tracking-widest">{activeLesson?.title || 'Level 1: MARCH'}</h2>
        <div className="grid grid-cols-7 gap-2 mb-8">
            {grid.map((row, rIdx) => (
                row.map((letter, cIdx) => {
                    const active = isHighlighted(rIdx, cIdx);
                    return (
                        <div 
                            key={`${rIdx}-${cIdx}`}
                            className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center text-2xl font-bold transition-all duration-500 cursor-pointer ${
                                active ? 'bg-green-400 text-white shadow-[0_0_15px_rgba(74,222,128,0.6)] scale-110' : 'bg-white/20 text-white/90 hover:bg-white/30'
                            }`}
                        >
                            {letter}
                        </div>
                    );
                })
            ))}
        </div>

        <div className="flex gap-4 justify-center">
            {wordsToFind.map(word => {
                const found = foundWords.includes(word);
                return (
                    <button
                        key={word}
                        onClick={() => handleWordClick(word)}
                        className={`px-6 py-3 rounded-full font-bold text-lg transition-all duration-300 flex items-center gap-2 ${
                            found ? 'bg-green-500 text-white' : 'bg-white/20 text-pink-300 hover:bg-white/30'
                        }`}
                    >
                        {found && <CheckCircle className="w-5 h-5" />}
                        {word}
                    </button>
                )
            })}
        </div>
      </div>
    </div>
  );
};

export default SpaceWordSearch;
