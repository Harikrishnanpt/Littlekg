import React, { useState, useEffect } from 'react';
import { BookOpen, User, ChevronRight, ChevronLeft } from 'lucide-react';

const StoryTime = ({ isFullscreen, activeLesson }) => {
  const [page, setPage] = useState(0);

  const chapterTitle = activeLesson?.title || 'Chapter 1: The Jungle';
  const match = chapterTitle.match(/Chapter\s*(\d+)/i);
  const chapterNum = match ? parseInt(match[1]) : 1;

  useEffect(() => {
    setPage(0);
  }, [activeLesson]);

  const chapters = {
    1: [
      "Leo stood at the edge of the deep green Jungle. The trees were tall, and the air was filled with warm breeze.",
      "Suddenly, a small monkey swung down from a branch. 'Hello!' chattered the monkey, 'Welcome to our jungle!'",
      "Leo smiled and took his first step into the wild jungle. A new adventure was beginning!"
    ],
    2: [
      "Leo found a mysterious, dark Cave hidden behind giant vines. He took a deep breath and stepped inside.",
      "Inside, the cave walls sparkled with beautiful glowing crystals. They lit up the darkness like stars!",
      "He heard a soft whisper, 'Who enters the sparkling cavern?' Leo held his flashlight high and walked forward."
    ],
    3: [
      "Leo climbed the steep trails of the giant Mount Whispering. The wind blew cold and crisp.",
      "At the peak, he looked down and saw the entire kingdom. It looked like a tiny toy world!",
      "He planted a colorful flag on the mountain top, feeling proud of his long, brave climb."
    ],
    4: [
      "Leo boarded a wooden boat and sailed across the deep blue Sea. Large waves rocked the boat gently.",
      "A friendly dolphin jumped out of the water, splashing Leo with cool, salty water. 'Join us!' it seemed to say.",
      "He looked at the horizon, excited to discover the hidden secrets of the vast, open ocean."
    ],
    5: [
      "Leo walked into the Whispering Forest, where the leaves glowed in soft, neon shades of purple and green.",
      "He met a wise old owl resting on a thick branch. 'The forest holds many secrets,' hooted the owl.",
      "Following the glowing path, Leo felt the magic of the ancient forest all around him."
    ],
    6: [
      "Leo reached the rushing Blue River. The water was clear and flowed very fast over shiny smooth stones.",
      "He built a sturdy wooden raft using logs and vines, planning to float down the winding stream.",
      "As he pushed off from the bank, the river carried him on a fast and exciting new journey."
    ],
    7: [
      "After all his exciting adventures, Leo walked down the path back to his cozy little home.",
      "His friends were all waiting on the porch with a big cake to celebrate his safe return.",
      "He hugged them tight, knowing that the best part of any adventure is coming back home to those you love."
    ]
  };

  const story = chapters[chapterNum] || chapters[1];

  return (
    <div className={`w-full h-full relative rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center p-8 bg-gradient-to-br from-amber-50 to-orange-100 ${isFullscreen ? 'min-h-screen' : 'aspect-video'}`}>
      
      <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-float"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-float-delayed"></div>

      <div className="z-10 flex gap-12 items-center bg-white/60 backdrop-blur-lg p-12 rounded-[3rem] border-4 border-white shadow-xl max-w-5xl w-full">
        
        <div className="w-80 h-96 bg-purple-100 rounded-[3rem] border-4 border-purple-200 flex flex-col items-center justify-center relative shadow-inner overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-purple-200 to-transparent opacity-50"></div>
            
            <div className="relative z-10 flex flex-col items-center">
                <div className="w-32 h-32 bg-[#FFD1B3] rounded-full border-4 border-gray-800 relative z-20">
                    <div className="absolute -top-4 -left-2 right-0 h-16 bg-gray-900 rounded-t-full rounded-b-xl"></div>
                    <div className="absolute top-14 left-6 w-4 h-6 bg-gray-900 rounded-full"></div>
                    <div className="absolute top-14 right-6 w-4 h-6 bg-gray-900 rounded-full"></div>
                    <div className="absolute top-20 left-4 w-6 h-4 bg-pink-400 rounded-full opacity-50"></div>
                    <div className="absolute top-20 right-4 w-6 h-4 bg-pink-400 rounded-full opacity-50"></div>
                    <div className="absolute top-22 left-1/2 transform -translate-x-1/2 w-8 h-4 border-b-4 border-gray-900 rounded-b-full"></div>
                </div>
                <div className="w-40 h-48 bg-purple-600 rounded-t-3xl border-4 border-gray-800 -mt-4 relative z-10 overflow-hidden">
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-16 h-8 bg-orange-400 rounded-b-xl border-4 border-gray-800"></div>
                </div>
                <div className="absolute top-32 -left-6 w-12 h-32 bg-purple-600 rounded-full border-4 border-gray-800 transform rotate-12"></div>
                <div className="absolute top-32 -right-6 w-12 h-32 bg-purple-600 rounded-full border-4 border-gray-800 transform -rotate-12 flex items-end justify-center pb-2">
                    <div className="w-8 h-8 bg-[#FFD1B3] rounded-full border-4 border-gray-800"></div>
                </div>
            </div>
            
            <div className="mt-8 bg-white px-6 py-2 rounded-full font-bold text-purple-600 shadow-md flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Leo
            </div>
        </div>

        <div className="flex-1 flex flex-col items-center">
            <div className="bg-[#FFFDF0] p-10 rounded-2xl shadow-md border-2 border-orange-100 min-h-[300px] flex items-center justify-center relative font-body text-center">
                <p className="text-3xl text-gray-700 leading-relaxed font-medium">
                    {story[page]}
                </p>
                <div className="absolute top-4 right-4 text-orange-300 font-bold">
                    Page {page + 1}
                </div>
            </div>

            <div className="flex gap-6 mt-8">
                <button 
                    onClick={() => setPage(Math.max(0, page - 1))}
                    disabled={page === 0}
                    className="p-4 bg-white rounded-full shadow-md text-orange-500 hover:bg-orange-50 disabled:opacity-50 transition-all"
                >
                    <ChevronLeft className="w-8 h-8" />
                </button>
                <button 
                    onClick={() => setPage(Math.min(story.length - 1, page + 1))}
                    disabled={page === story.length - 1}
                    className="p-4 bg-orange-500 rounded-full shadow-md text-white hover:bg-orange-600 disabled:opacity-50 transition-all"
                >
                    <ChevronRight className="w-8 h-8" />
                </button>
            </div>
        </div>

      </div>
    </div>
  );
};

export default StoryTime;
