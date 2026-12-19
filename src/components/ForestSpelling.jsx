import React, { useState, useEffect } from 'react';

const ForestSpelling = ({ isFullscreen, activeLesson }) => {
  const targetWord = (activeLesson?.title?.split(' ')[1] || 'DOG').toLowerCase();
  
  const [letters, setLetters] = useState(['', targetWord[1] || 'o', '']);
  const [activeSlot, setActiveSlot] = useState(0);

  useEffect(() => {
    setLetters(['', targetWord[1] || '', '']);
    setActiveSlot(0);
  }, [activeLesson, targetWord]);

  const missingLetters = [targetWord[0], targetWord[2]];
  const availableLetters = Array.from(
    new Set([...missingLetters, 'a', 'e', 'g', 'p', 'c', 'f', 'w', 's', 'm', 'n'])
  ).slice(0, 6).sort();

  const handleDrop = (letter) => {
    const newLetters = [...letters];
    newLetters[activeSlot] = letter;
    setLetters(newLetters);
    
    if (activeSlot === 0) setActiveSlot(2);
  };

  const isCorrect = letters.join('') === targetWord;

  return (
    <div className={`w-full h-full relative rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-center p-8 ${isFullscreen ? 'min-h-screen' : 'aspect-video'}`}>
      <div 
        className="absolute inset-0 z-0 opacity-70"
        style={{
            backgroundImage: `url('/images/forest_spelling_1779165672092.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(2px)'
        }}
      />
      
      <div className="z-10 flex flex-col items-center gap-12 bg-white/60 backdrop-blur-md p-12 rounded-3xl border-4 border-white shadow-2xl">
        
        <div className="flex gap-6">
            {letters.map((char, index) => (
                <div 
                    key={index}
                    onClick={() => index !== 1 && setActiveSlot(index)}
                    className={`w-24 h-32 rounded-2xl flex items-center justify-center text-7xl font-bold bg-white shadow-lg transition-all border-4 ${
                        index === 1 ? 'border-gray-200 text-gray-800' : 
                        activeSlot === index ? 'border-blue-500 scale-110' : 'border-dashed border-gray-400 text-blue-600 cursor-pointer hover:bg-blue-50'
                    }`}
                >
                    {char || '?'}
                </div>
            ))}
        </div>

        <div className="flex gap-4 p-6 bg-orange-100 rounded-3xl border-4 border-orange-300 shadow-inner">
            {availableLetters.map(letter => (
                <button
                    key={letter}
                    onClick={() => handleDrop(letter)}
                    className="w-16 h-20 bg-white rounded-xl shadow-md text-4xl font-bold text-orange-600 hover:scale-110 hover:bg-orange-50 transition-all active:scale-95"
                >
                    {letter}
                </button>
            ))}
        </div>

        {isCorrect && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="bg-green-500 text-white px-12 py-6 rounded-full text-5xl font-bold shadow-[0_0_50px_rgba(34,197,94,0.6)] animate-bounce">
                    Correct! 🎉
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default ForestSpelling;
