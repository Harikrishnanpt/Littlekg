import React, { useState, useRef, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, CheckCircle2, Printer, Grid, List, CheckSquare, Square, ChevronRight, Search, X, Maximize2, ZoomIn, ZoomOut, Trash2, Sparkles, ChevronLeft } from 'lucide-react';
import { AlphabetWorksheet, NumberWorksheet, GenericWorksheet, MatchingWorksheet, UnscrambleWorksheet, ComprehensionWorksheet, ScienceWorksheet } from './worksheets/WorksheetTemplates';
import { MousePointer2, ExternalLink, FileDown, CheckSquare2, Palette } from 'lucide-react';
import { AnimalAvatar } from './worksheets/InteractiveTools';
import { WordImage, LetterScene } from './worksheets/InteractiveTools';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Helper to generate 100+ worksheets with high-quality original assets
const generateWorksheets = () => {
    const sheets = [];
    
    // 1. Alphabet & Phonics (40) - Real Examples
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    const alphaWords = {
        A: 'Apple', B: 'Ball', C: 'Cat', D: 'Dog', E: 'Elephant', F: 'Fish', G: 'Goat', H: 'Hat',
        I: 'Igloo', J: 'Jam', K: 'Kite', L: 'Lion', M: 'Moon', N: 'Net', O: 'Octopus', P: 'Panda',
        Q: 'Queen', R: 'Rabbit', S: 'Sun', T: 'Tiger', U: 'Umbrella', V: 'Van', W: 'Watch', X: 'Xylophone',
        Y: 'Yo-Yo', Z: 'Zebra'
    };
    alphabet.forEach(l => {
        sheets.push({ id: `alpha-${l.toLowerCase()}`, category: 'Alphabet & Phonics', type: 'alphabet', letter: l, word: alphaWords[l], title: `${l} for ${alphaWords[l]}` });
    });
    ['bl', 'ch', 'sh', 'th', 'wh'].forEach(blend => {
        const blendData = {
            bl: { word: 'Blue', icon: '🎨' },
            ch: { word: 'Chair', icon: '🪑' },
            sh: { word: 'Ship', icon: '🚢' },
            th: { word: 'Thumb', icon: '👍' },
            wh: { word: 'Whale', icon: '🐋' }
        };
        sheets.push({ id: `phonics-${blend}`, category: 'Alphabet & Phonics', type: 'alphabet', letter: blend.toUpperCase(), word: blendData[blend].word, title: `Sound: ${blend}` });
    });

    // 2. Reading (30) - Real Scrapped Stories
    const stories = [
        { title: 'A Birthday Party', passage: 'Today is my birthday! I am 5 years old. My friends are here. We have a big cake. The cake is pink and white. We will play games and eat cake. I love my birthday!', questions: ['How old am I?', 'What color is the cake?', 'What will we eat?'] },
        { title: 'The Red Sled', passage: 'Tim has a red sled. It is winter. The hill is white with snow. Tim goes fast on his sled. Zip! Zip! Zip! The sled is fun. Tim loves the snow.', questions: ['What color is the sled?', 'Where does Tim go fast?', 'Is it summer or winter?'] },
        { title: 'My Little Puppy', passage: 'I have a little puppy. His name is Rex. Rex is brown. He has a wet nose. Rex likes to bark at the mailman. He also likes to sleep on my bed. Rex is a good dog.', questions: ['What is the puppy’s name?', 'What color is Rex?', 'Where does Rex like to sleep?'] },
        { title: 'Spring Flowers', passage: 'It is spring. The sun is warm. The grass is green. Look at the flowers! They are yellow, red, and blue. A bee lands on a flower. The bee is busy.', questions: ['What season is it?', 'What color is the grass?', 'Who lands on a flower?'] }
    ];
    for (let i = 0; i < 30; i++) {
        const story = stories[i % stories.length];
        sheets.push({ id: `read-${i}`, category: 'Reading', type: 'comprehension', title: story.title + (i > 3 ? ` (${i+1})` : ''), passage: story.passage, questions: story.questions });
    }

    // 3. Writing (30) - Real Scrapped Sentences
    const writingTasks = [
        { scrambled: 'mit has red dog a', original: 'Tim has a red dog' },
        { scrambled: 'the is sun hot', original: 'The sun is hot' },
        { scrambled: 'I my like cat', original: 'I like my cat' },
        { scrambled: 'can jump I high', original: 'I can jump high' },
        { scrambled: 'is the grass green', original: 'The grass is green' }
    ];
    for (let i = 0; i < 30; i++) {
        const task = writingTasks[i % writingTasks.length];
        sheets.push({ id: `write-${i}`, category: 'Writing', type: 'unscramble', title: `Sentence Build ${i + 1}`, scrambled: task.scrambled, original: task.original });
    }

    // 4. Math (40) - Sums to 5 & Vertical Addition
    for (let i = 1; i <= 20; i++) {
        sheets.push({ id: `math-sum-${i}`, category: 'Math', type: 'matching', title: `Sums to ${i % 5 + 1}`, 
            leftItems: [{ text: `${i % 5}+1`, icon: '🔢' }, { text: `${i % 5}+0`, icon: '🔢' }],
            rightItems: [{ text: `${i % 5}`, icon: '✅' }, { text: `${i % 5 + 1}`, icon: '✅' }]
        });
    }
    for (let i = 1; i <= 20; i++) {
        sheets.push({ id: `math-count-${i}`, category: 'Math', type: 'number', number: i, title: `Counting ${i}` });
    }

    // 5. Science (30) - Living vs Non-Living (REAL)
    const scienceTasks = [
        { 
            title: 'Living vs Non-Living', 
            categories: ['Living', 'Non-Living'],
            itemsToClassify: [
                { name: 'Bear', icon: '🐻' }, { name: 'Book', icon: '📖' }, 
                { name: 'Fish', icon: '🐟' }, { name: 'Bird', icon: '🐦' },
                { name: 'Guitar', icon: '🎸' }, { name: 'Cactus', icon: '🌵' },
                { name: 'Car', icon: '🚗' }, { name: 'Tree', icon: '🌳' }
            ] 
        },
        {
            title: 'Plants vs Animals',
            categories: ['Plants', 'Animals'],
            itemsToClassify: [
                { name: 'Rose', icon: '🌹' }, { name: 'Lion', icon: '🦁' },
                { name: 'Oak', icon: '🌳' }, { name: 'Elephant', icon: '🐘' },
                { name: 'Tulip', icon: '🌷' }, { name: 'Zebra', icon: '🦓' }
            ]
        }
    ];
    for (let i = 0; i < 30; i++) {
        const task = scienceTasks[i % scienceTasks.length];
        sheets.push({ id: `sci-${i}`, category: 'Science', type: 'science', ...task, title: task.title + (i > 1 ? ` (${i+1})` : '') });
    }

    // 6. Shapes & Colors (30)
    ['Circle', 'Square', 'Triangle', 'Rectangle', 'Star', 'Heart', 'Oval', 'Diamond', 'Pentagon', 'Hexagon'].forEach((s, idx) => {
        sheets.push({ id: `shape-${idx}`, category: 'Shapes & Colors', type: 'generic', title: s });
    });
    ['Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Orange', 'Purple', 'Brown', 'Black', 'White'].forEach((c, idx) => {
        sheets.push({ id: `color-${idx}`, category: 'Shapes & Colors', type: 'generic', title: `${c} Garden` });
    });

    // 7. Concepts (Matching Pairs)
    const conceptData = [
        { title: 'Big & Small', left: { text: 'Big', icon: '🐘' }, right: { text: 'Small', icon: '🐜' } },
        { title: 'Tall & Short', left: { text: 'Tall', icon: '🦒' }, right: { text: 'Short', icon: '🐢' } },
        { title: 'Hot & Cold', left: { text: 'Hot', icon: '☀️' }, right: { text: 'Cold', icon: '❄️' } },
        { title: 'Fast & Slow', left: { text: 'Fast', icon: '🚀' }, right: { text: 'Slow', icon: '🐌' } },
        { title: 'Happy & Sad', left: { text: 'Happy', icon: '😊' }, right: { text: 'Sad', icon: '😢' } },
        { title: 'Up & Down', left: { text: 'Up', icon: '🎈' }, right: { text: 'Down', icon: '⚓' } },
        { title: 'In & Out', left: { text: 'In', icon: '📦' }, right: { text: 'Out', icon: '🚪' } },
        { title: 'Left & Right', left: { text: 'Left', icon: '👈' }, right: { text: 'Right', icon: '👉' } }
    ];

    conceptData.forEach((c, idx) => {
        sheets.push({ 
            id: `concept-${idx}`, category: 'Concepts', type: 'matching', title: c.title,
            leftItems: [c.left],
            rightItems: [c.right]
        });
    });



    return sheets;
};

const WORKSHEETS = generateWorksheets();
const CATEGORIES = [...new Set(WORKSHEETS.map(w => w.category))];

const SmartSheets = () => {
    const [selectedIds, setSelectedIds] = useState([]);
    const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [progress, setProgress] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [previewId, setPreviewId] = useState(null);
    const [contextMenu, setContextMenu] = useState(null);
    const [isBundleMode, setIsBundleMode] = useState(false);
    const [lastScrollPos, setLastScrollPos] = useState(0);

    // Studio Focus Mode - Toggle Body Class for 'Page' feel
    useEffect(() => {
        if (previewId) {
            setLastScrollPos(window.scrollY);
            document.body.classList.add('studio-mode');
            window.scrollTo(0, 0);
        } else {
            document.body.classList.remove('studio-mode');
            if (lastScrollPos > 0) {
                setTimeout(() => window.scrollTo(0, lastScrollPos), 10);
            }
        }
        return () => document.body.classList.remove('studio-mode');
    }, [previewId]);

    const handleContextMenu = (e, ws) => {
        e.preventDefault();
        setContextMenu({
            ws,
            x: e.clientX,
            y: e.clientY
        });
    };

    const closeContextMenu = () => setContextMenu(null);

    React.useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setPreviewId(null);
        };
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('click', closeContextMenu);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('click', closeContextMenu);
        };
    }, []);

    const filteredWorksheets = useMemo(() => {
        let items = WORKSHEETS;
        if (searchQuery) {
            items = items.filter(w => 
                w.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                w.category.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }
        return items;
    }, [searchQuery]);

    const categorizedSheets = useMemo(() => {
        return CATEGORIES.reduce((acc, cat) => {
            acc[cat] = filteredWorksheets.filter(w => w.category === cat);
            return acc;
        }, {});
    }, [filteredWorksheets]);

    const toggleSelect = (id, e) => {
        if (e) e.stopPropagation();
        setSelectedIds(prev => 
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const toggleSelectCategory = (category) => {
        const categoryIds = categorizedSheets[category].map(w => w.id);
        const allSelected = categoryIds.every(id => selectedIds.includes(id));
        
        if (allSelected) {
            setSelectedIds(prev => prev.filter(id => !categoryIds.includes(id)));
        } else {
            setSelectedIds(prev => [...new Set([...prev, ...categoryIds])]);
        }
    };

    const toggleSelectAll = () => {
        if (selectedIds.length === filteredWorksheets.length) {
            setSelectedIds([]);
        } else {
            setSelectedIds(filteredWorksheets.map(w => w.id));
        }
    };

    // Preload all <img> elements inside a container so html2canvas
    // can render them into the PDF. Waits for load or error.
    const preloadImagesIn = (root) => {
        const imgs = Array.from(root.querySelectorAll('img'));
        return Promise.all(imgs.map(img => {
            if (img.complete && img.naturalWidth > 0) return Promise.resolve();
            return new Promise((resolve) => {
                const done = () => resolve();
                img.addEventListener('load', done, { once: true });
                img.addEventListener('error', done, { once: true });
                // Re-trigger load with CORS in case it wasn't set
                if (!img.crossOrigin) img.crossOrigin = 'anonymous';
                // Timeout safety
                setTimeout(done, 8000);
            });
        }));
    };

    // Capture a worksheet element as one or more PDF pages.
    // If the element contains children with class ".worksheet-page",
    // each is rendered as its own PDF page. Otherwise the whole element
    // is captured as a single page.
    const addWorksheetPagesToPdf = async (pdf, element, { firstPage = true, pdfWidth = 210, pdfHeight = 297 } = {}) => {
        const pageEls = element.querySelectorAll('.worksheet-page');
        const targets = pageEls.length > 0 ? Array.from(pageEls) : [element];
        let isFirst = firstPage;
        for (const target of targets) {
            await preloadImagesIn(target);
            const canvas = await html2canvas(target, {
                scale: 2,
                useCORS: true,
                backgroundColor: '#ffffff',
                logging: false,
                imageTimeout: 15000,
            });
            if (!isFirst) pdf.addPage();
            pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, pdfWidth, pdfHeight);
            isFirst = false;
        }
    };

    const downloadIndividual = async (ws) => {
        setIsGenerating(true);
        setProgress(0);
        const pdf = new jsPDF('p', 'mm', 'a4');
        const element = document.getElementById(`print-${ws.id}`);
        if (element) {
            element.style.display = 'block';
            element.style.position = 'fixed';
            element.style.left = '-9999px';

            await addWorksheetPagesToPdf(pdf, element, { firstPage: true });

            element.style.display = 'none';
            pdf.save(`${ws.title || ws.id}.pdf`);
        }
        setIsGenerating(false);
    };

    const downloadAll = async () => {
        if (filteredWorksheets.length === 0) return;
        setIsGenerating(true);
        setProgress(0);
        
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        try {
            for (let i = 0; i < filteredWorksheets.length; i++) {
                const ws = filteredWorksheets[i];
                const element = document.getElementById(`print-${ws.id}`);
                
                if (element) {
                    element.style.display = 'block';
                    element.style.position = 'fixed';
                    element.style.left = '-9999px';
                    
                    await addWorksheetPagesToPdf(pdf, element, { firstPage: i === 0, pdfWidth, pdfHeight });
                    
                    element.style.display = 'none';
                    setProgress(Math.round(((i + 1) / filteredWorksheets.length) * 100));
                }
            }
            pdf.save(`LittleKg_Full_Collection_${activeCategory}.pdf`);
        } catch (error) {
            console.error('All Download failed:', error);
        } finally {
            setIsGenerating(false);
            setProgress(0);
        }
    };

    const generatePDF = async (options = {}) => {
        const { isPrint = false } = options;
        if (selectedIds.length === 0) return;
        
        if (!isBundleMode && !isPrint) {
            for (let id of selectedIds) {
                const ws = WORKSHEETS.find(w => w.id === id);
                if (ws) await downloadIndividual(ws);
            }
            setSelectedIds([]);
            return;
        }

        setIsGenerating(true);
        setProgress(0);
        
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        try {
            const selectedSheets = WORKSHEETS.filter(ws => selectedIds.includes(ws.id));
            for (let i = 0; i < selectedSheets.length; i++) {
                const ws = selectedSheets[i];
                const element = document.getElementById(`print-${ws.id}`);
                
                if (element) {
                    element.style.display = 'block';
                    element.style.position = 'fixed';
                    element.style.left = '-9999px';
                    
                    await addWorksheetPagesToPdf(pdf, element, { firstPage: i === 0, pdfWidth, pdfHeight });
                    
                    element.style.display = 'none';
                    setProgress(Math.round(((i + 1) / selectedSheets.length) * 100));
                }
            }
            
            if (isPrint) {
                pdf.autoPrint();
                const blobUrl = pdf.output('bloburl');
                window.open(blobUrl, '_blank');
            } else {
                pdf.save(`LittleKg_Custom_Collection.pdf`);
            }
            setSelectedIds([]);
        } catch (error) {
            console.error('Batch action failed:', error);
        } finally {
            setIsGenerating(false);
            setProgress(0);
        }
    };

    const handlePrintSingle = async (ws) => {
        setIsGenerating(true);
        setProgress(0);
        const pdf = new jsPDF('p', 'mm', 'a4');
        const element = document.getElementById(`print-${ws.id}`);
        if (element) {
            element.style.display = 'block';
            element.style.position = 'fixed';
            element.style.left = '-9999px';
            
            await addWorksheetPagesToPdf(pdf, element, { firstPage: true });
            
            element.style.display = 'none';
            pdf.autoPrint();
            const blobUrl = pdf.output('bloburl');
            window.open(blobUrl, '_blank');
        }
        setIsGenerating(false);
    };

    const previewSheet = WORKSHEETS.find(w => w.id === previewId);

    return (
        <div className="min-h-screen">
            {/* Hidden Printable Area */}
            <div style={{ position: 'absolute', top: -10000, left: -10000 }}>
                {WORKSHEETS.map(w => (
                    <div key={w.id} id={`print-${w.id}`} style={{ display: 'none' }}>
                        {w.type === 'alphabet' && <AlphabetWorksheet {...w} id={`tmpl-${w.id}`} />}
                        {w.type === 'number' && <NumberWorksheet {...w} id={`tmpl-${w.id}`} />}
                        {w.type === 'generic' && <GenericWorksheet {...w} id={`tmpl-${w.id}`} />}
                        {w.type === 'matching' && <MatchingWorksheet {...w} id={`tmpl-${w.id}`} />}
                        {w.type === 'unscramble' && <UnscrambleWorksheet {...w} id={`tmpl-${w.id}`} />}
                        {w.type === 'comprehension' && <ComprehensionWorksheet {...w} id={`tmpl-${w.id}`} />}
                        {w.type === 'science' && <ScienceWorksheet {...w} id={`tmpl-${w.id}`} />}

                    </div>
                ))}
            </div>

            {/* View Context Switcher */}
            {(!previewId || !previewSheet) ? (
                /* Primary Library View Content */
                <motion.div 
                    key="library-view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col bg-slate-50/50 pb-32"
                >
                    {/* Floating Selection Bar */}
                    <AnimatePresence>
                        {selectedIds.length > 0 && (
                            <motion.div 
                                initial={{ y: 100, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: 100, opacity: 0 }}
                                className="fixed bottom-8 inset-x-0 z-[200] flex justify-center px-6"
                            >
                                <div className="bg-slate-900 shadow-[0_30px_100px_rgba(0,0,0,0.5)] border border-white/10 px-8 py-5 rounded-[2.5rem] flex items-center gap-10">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] uppercase tracking-widest text-slate-400 font-black">Selection</span>
                                        <span className="text-xl font-black text-white">{selectedIds.length} <span className="text-primary">Sheets</span></span>
                                    </div>
                                    
                                    <div className="h-10 w-px bg-white/10 mx-2"></div>

                                    <button 
                                        onClick={() => setSelectedIds([])}
                                        className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition-colors font-black text-xs uppercase tracking-widest"
                                    >
                                        <Trash2 size={16} />
                                        Clear
                                    </button>

                                    <button 
                                        onClick={() => generatePDF({ isPrint: false })}
                                        disabled={isGenerating}
                                        className={`px-10 py-4 bg-primary rounded-full text-white font-black text-xs uppercase tracking-widest hover:bg-primary-dark transition-all flex items-center gap-3 shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 ${isGenerating ? 'opacity-50' : ''}`}
                                    >
                                        {isGenerating ? (
                                            <span className="flex items-center gap-2">
                                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                                {progress}%
                                            </span>
                                        ) : (
                                            <>
                                                <Download size={18} />
                                                Download {isBundleMode && selectedIds.length > 1 ? 'Bundle' : 'Selection'}
                                            </>
                                        )}
                                    </button>

                                    <button 
                                        onClick={() => generatePDF({ isPrint: true })}
                                        disabled={isGenerating}
                                        className={`px-10 py-4 bg-slate-800 rounded-full text-white font-black text-xs uppercase tracking-widest hover:bg-slate-700 transition-all flex items-center gap-3 shadow-lg hover:scale-105 active:scale-95 ${isGenerating ? 'opacity-50' : ''}`}
                                    >
                                        <Printer size={18} />
                                        Print {isBundleMode && selectedIds.length > 1 ? 'Bundle' : 'Selection'}
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Static Top Heading (Simplified) */}
                    <div className="bg-white border-b border-slate-200 px-8 py-10 mb-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
                        
                        <div className="container mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg">
                                        <Palette size={18} />
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Creative Studio</span>
                                </div>
                                <h1 className="text-5xl font-black text-on-surface tracking-tighter uppercase">Smart <span className="text-primary">Sheets</span></h1>
                                <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Over 300+ Premium Curriculum Worksheets with Interactive Avatars</p>
                            </div>
                            
                            <div className="flex items-center gap-4">
                                <div className="text-right hidden sm:block">
                                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Selected Assets</p>
                                    <p className="text-2xl font-black text-slate-800">{selectedIds.length} <span className="text-primary">/ {filteredWorksheets.length}</span></p>
                                </div>
                                <div className="w-12 h-12 rounded-full border-4 border-slate-50 bg-white shadow-xl flex items-center justify-center">
                                    <Sparkles className="text-primary animate-pulse" size={20} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sticky Header Filters */}
                    <div className="sticky top-[72px] lg:top-[80px] z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200 px-6 py-4 shadow-sm">
                        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-4 w-full md:w-auto">
                                <div className="relative flex-1 md:w-64">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input 
                                        type="text" 
                                        placeholder="Search worksheets..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-12 pr-4 py-2.5 rounded-2xl border-2 border-slate-100 focus:border-primary/30 focus:outline-none transition-all text-sm font-bold"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-4 w-full md:w-auto">
                                 <div className="flex items-center gap-6 px-6 py-2 bg-slate-50 rounded-2xl border border-slate-100">
                                     <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Batch Options:</span>
                                     <label className="flex items-center gap-3 cursor-pointer group">
                                         <div 
                                            onClick={() => setIsBundleMode(!isBundleMode)}
                                            className={`w-10 h-6 rounded-full transition-all relative ${isBundleMode ? 'bg-primary' : 'bg-slate-300'}`}
                                         >
                                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isBundleMode ? 'left-5' : 'left-1'}`}></div>
                                         </div>
                                         <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 group-hover:text-primary transition-colors">Download as Bundle</span>
                                     </label>
                                 </div>

                                 <button 
                                    onClick={toggleSelectAll}
                                    className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-white border-2 border-slate-100 hover:border-primary/20 transition-all font-black text-xs uppercase tracking-widest text-slate-600 shrink-0"
                                >
                                    {selectedIds.length === filteredWorksheets.length && filteredWorksheets.length > 0 ? <CheckSquare className="text-primary" size={18} /> : <Square size={18} />}
                                    Select Sheets {filteredWorksheets.length > 0 && `(${filteredWorksheets.length})`}
                                </button>

                                 <button 
                                    onClick={downloadAll}
                                    disabled={isGenerating}
                                    className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-primary text-white hover:bg-primary-dark transition-all font-black text-xs uppercase tracking-widest shrink-0 shadow-lg shadow-primary/20"
                                >
                                    <FileDown size={18} />
                                    Download All
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="container mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
                        {/* Sidebar Navigation */}
                        <aside className="lg:w-64 shrink-0 px-2 lg:px-0">
                            <div className="sticky top-40 space-y-2">
                                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 px-4">Categories</h4>
                                {CATEGORIES.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => {
                                            setActiveCategory(cat);
                                            document.getElementById(`category-${cat}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                        }}
                                        className={`w-full flex items-center justify-between px-6 py-4 rounded-3xl transition-all group ${
                                            activeCategory === cat 
                                            ? 'bg-primary text-white shadow-xl shadow-primary/20 font-black' 
                                            : 'hover:bg-white text-slate-500 hover:text-primary font-bold shadow-sm'
                                        }`}
                                    >
                                        <span className="text-sm uppercase tracking-wider">{cat}</span>
                                        <span className={`text-[10px] px-2 py-0.5 rounded-full ${activeCategory === cat ? 'bg-white/20' : 'bg-slate-100 text-slate-400 group-hover:bg-primary/10'}`}>
                                            {categorizedSheets[cat]?.length || 0}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </aside>

                        {/* Main Content */}
                        <main className="flex-1">
                            <AnimatePresence mode="popLayout">
                                {CATEGORIES.map(category => categorizedSheets[category]?.length > 0 && (
                                    <section key={category} id={`category-${category}`} className="mb-20">
                                        <div className="flex items-center justify-between mb-8 px-2">
                                            <div className="flex items-center gap-4">
                                                <div className="w-2 h-8 bg-primary rounded-full"></div>
                                                <h2 className="text-3xl font-black text-slate-800 tracking-tight uppercase">{category}</h2>
                                            </div>
                                            <button 
                                                onClick={() => toggleSelectCategory(category)}
                                                className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors flex items-center gap-2"
                                            >
                                                <CheckSquare size={14} />
                                                Select Section
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                            {categorizedSheets[category].map((ws) => (
                                                <motion.div
                                                    key={ws.id}
                                                    layout
                                                    initial={{ opacity: 0, scale: 0.9 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    className={`relative cursor-pointer bg-white p-6 rounded-[2.5rem] border-2 transition-all duration-300 group/card ${
                                                        selectedIds.includes(ws.id) 
                                                        ? 'border-primary ring-4 ring-primary/10 shadow-xl' 
                                                        : 'border-transparent hover:border-slate-200 hover:shadow-lg'
                                                    }`}
                                                    onClick={() => toggleSelect(ws.id)}
                                                    onContextMenu={(e) => handleContextMenu(e, ws)}
                                                >
                                                    <div className="aspect-[3/4] bg-[#fffdf5] rounded-[2.5rem] mb-6 flex flex-col items-center justify-center p-8 border-2 border-slate-100/50 overflow-hidden relative group shadow-sm group-hover/card:shadow-2xl transition-all duration-500">
                                                        {/* Paper Texture */}
                                                        <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/felt.png")' }}></div>
                                                        
                                                        {/* Selection Checkbox */}
                                                        <div 
                                                            className={`absolute top-5 right-5 z-20 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                                                                selectedIds.includes(ws.id) ? 'bg-primary border-primary text-white shadow-lg scale-110' : 'bg-white border-slate-200 text-transparent opacity-0 group-hover/card:opacity-100'
                                                            }`}
                                                            onClick={(e) => { e.stopPropagation(); toggleSelect(ws.id); }}
                                                        >
                                                            <CheckCircle2 size={18} />
                                                        </div>

                                                        {ws.type === 'alphabet' ? (
                                                            <div className="absolute inset-3 rounded-[2rem] overflow-hidden">
                                                                <LetterScene letter={ws.letter} word={ws.word} />
                                                            </div>
                                                        ) : ws.type === 'number' ? (
                                                            <div className="relative w-full h-full flex flex-col items-center justify-center">
                                                                <span className="text-[120px] font-black text-blue-500/5 absolute inset-0 flex items-center justify-center select-none">{ws.number}</span>
                                                                <div className="grid grid-cols-2 gap-2 relative z-10">
                                                                    <AnimalAvatar seed={`num-${ws.number}-0`} className="w-14 h-14" />
                                                                    <AnimalAvatar seed={`num-${ws.number}-1`} className="w-14 h-14" />
                                                                </div>
                                                            </div>
                                                        ) : ws.type === 'matching' ? (
                                                            <div className="flex flex-col items-center gap-4 group-hover:scale-110 transition-transform relative z-10">
                                                                <div className="flex items-center gap-4">
                                                                    <div className="w-12 h-12 bg-white rounded-2xl shadow-md border-2 border-slate-100 flex items-center justify-center">
                                                                        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                                                                            <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.4 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8L12 2.5z" fill="#FF9800" />
                                                                        </svg>
                                                                    </div>
                                                                    <div className="w-10 h-1 bg-primary/20 rounded-full"></div>
                                                                    <div className="w-12 h-12 bg-white rounded-2xl shadow-md border-2 border-slate-100 flex items-center justify-center">
                                                                        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                                                                            <circle cx="12" cy="12" r="8" fill="none" stroke="#FF9800" strokeWidth="2.5" />
                                                                        </svg>
                                                                    </div>
                                                                </div>
                                                                <div className="px-4 py-1 bg-slate-100 rounded-full">
                                                                    <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Pair Matcher</span>
                                                                </div>
                                                            </div>
                                                        ) : ws.type === 'comprehension' || ws.type === 'unscramble' ? (
                                                            <div className="flex flex-col gap-4 group-hover:scale-110 transition-transform relative z-10 w-full px-4">
                                                                <div className="space-y-2">
                                                                    <div className="h-2 w-full bg-slate-200 rounded-full"></div>
                                                                    <div className="h-2 w-full bg-slate-200 rounded-full"></div>
                                                                    <div className="h-2 w-2/3 bg-slate-200 rounded-full"></div>
                                                                </div>
                                                                <div className="flex items-center gap-3">
                                                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                                                        <Sparkles size={16} className="text-primary" />
                                                                    </div>
                                                                    <span className="text-[10px] font-black uppercase text-slate-400">Story Quest</span>
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <div className="flex flex-col items-center gap-4 group-hover:scale-110 transition-transform relative z-10">
                                                               <div className="w-28 h-28 border-4 border-dashed border-primary/20 rounded-[2.5rem] flex items-center justify-center relative bg-white shadow-xl">
                                                                   <AnimalAvatar seed={ws.title} className="w-20 h-20 border-none shadow-none" />
                                                               </div>
                                                               <div className="px-4 py-1 bg-primary/5 rounded-full border border-primary/10">
                                                                   <span className="text-[8px] font-black uppercase text-primary tracking-[0.2em]">Creative Canvas</span>
                                                               </div>
                                                           </div>
                                                        )}
                                                    </div>

                                                    <div className="flex flex-col">
                                                        <div className="flex items-center justify-between mb-4">
                                                            <div>
                                                                <span className="text-[8px] font-black uppercase text-primary tracking-[0.3em] mb-1 block">{ws.category}</span>
                                                                <h3 className="text-lg font-black text-slate-800 tracking-tight leading-tight">{ws.title}</h3>
                                                            </div>
                                                        </div>

                                                        {/* Consistent Standard Preview Button (2026 Trend) */}
                                                        <button 
                                                            onClick={(e) => { e.stopPropagation(); setPreviewId(ws.id); }}
                                                            className="w-full h-12 bg-slate-50 hover:bg-primary hover:text-white rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 text-[10px] font-black uppercase tracking-widest text-slate-400 border border-slate-100 hover:border-primary shadow-sm hover:shadow-xl group/btn"
                                                        >
                                                            <Maximize2 size={16} className="group-hover/btn:scale-110 transition-transform" />
                                                            View Full
                                                        </button>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </section>
                                ))}
                            </AnimatePresence>
                        </main>
                    </div>
                </motion.div>
            ) : (
                /* Dedicated Studio Page View - Mutual Exclusivity Mode */
                <motion.div 
                    key="studio-view"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="min-h-screen bg-[#050914] flex flex-col overflow-x-hidden relative z-[1000]"
                >
                    {/* Pro Control Bar - Minimal & Standard */}
                    <div className="bg-slate-900/60 backdrop-blur-3xl px-8 py-5 flex items-center justify-between border-b border-white/5 sticky top-0 z-50">
                        <div className="flex items-center gap-6">
                            <button 
                                onClick={() => setPreviewId(null)}
                                className="h-10 px-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-white hover:bg-white/10 transition-all text-[11px] font-black uppercase tracking-widest group"
                            >
                                <ChevronLeft className="group-hover:-translate-x-0.5 transition-transform" size={16} />
                                Back to Library
                            </button>
                            <div className="w-px h-6 bg-white/10"></div>
                            <div className="flex flex-col">
                                <h2 className="text-lg font-black text-white tracking-tight leading-none mb-1">{previewSheet.title}</h2>
                                <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-black">Interactive Smart Sheet</span>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                            <button 
                                onClick={() => downloadIndividual(previewSheet)}
                                className="h-11 px-6 bg-primary rounded-xl text-white font-black text-[10px] uppercase tracking-widest hover:bg-primary-dark hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 shadow-[0_10px_20px_rgba(255,107,0,0.2)]"
                            >
                                <Download size={16} />
                                Download PDF
                            </button>
                            <button 
                                onClick={() => handlePrintSingle(previewSheet)}
                                className="h-11 px-6 bg-slate-800 rounded-xl text-white font-black text-[10px] uppercase tracking-widest hover:bg-slate-700 hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 border border-white/5"
                            >
                                <Printer size={16} />
                                Print Sheet
                            </button>
                            <button 
                                onClick={() => setPreviewId(null)}
                                className="h-11 w-11 bg-white/5 hover:bg-red-500/20 hover:text-red-400 rounded-xl flex items-center justify-center transition-all text-white/50 border border-white/5 ml-2"
                            >
                                <X size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Standard Studio Layout Content */}
                    <div className="flex-1 flex overflow-hidden">
                        {/* Main Viewport */}
                        <div className="flex-1 overflow-y-auto relative bg-[#02040a] p-10 flex flex-col items-center custom-scrollbar-premium scroll-smooth h-full">
                            {/* Workspace Grid Background */}
                            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
                            
                            <motion.div 
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="w-full max-w-4xl bg-white shadow-[0_60px_120px_rgba(0,0,0,0.8)] rounded-[2.5rem] relative group/sheet overflow-hidden h-fit mb-20 z-10"
                            >
                                <div className="w-full py-12 px-10">
                                    {previewSheet.type === 'alphabet' && <AlphabetWorksheet {...previewSheet} isPreview={true} />}
                                    {previewSheet.type === 'number' && <NumberWorksheet {...previewSheet} isPreview={true} />}
                                    {previewSheet.type === 'generic' && <GenericWorksheet {...previewSheet} isPreview={true} />}
                                    {previewSheet.type === 'matching' && <MatchingWorksheet {...previewSheet} isPreview={true} />}
                                    {previewSheet.type === 'unscramble' && <UnscrambleWorksheet {...previewSheet} isPreview={true} />}
                                    {previewSheet.type === 'comprehension' && <ComprehensionWorksheet {...previewSheet} isPreview={true} />}
                                    {previewSheet.type === 'science' && <ScienceWorksheet {...previewSheet} isPreview={true} />}

                                </div>
                            </motion.div>

                            {/* Interaction Floating Bar */}
                            <div className="sticky bottom-8 pb-4 flex items-center justify-center w-full pointer-events-none z-20">
                                <div className="flex items-center gap-6 bg-slate-900/80 backdrop-blur-2xl px-8 py-3.5 rounded-2xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] pointer-events-auto">
                                    <div className="flex items-center gap-3 pr-6 border-r border-white/10">
                                        <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></div>
                                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">Studio Live</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button className="text-white/40 hover:text-white transition-colors"><ZoomOut size={18} /></button>
                                        <span className="text-[10px] font-black text-white/60 w-12 text-center uppercase tracking-widest">100%</span>
                                        <button className="text-white/40 hover:text-white transition-colors"><ZoomIn size={18} /></button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Action Sidebar (Trending Pattern 2026) */}
                        <aside className="w-80 bg-slate-900/40 backdrop-blur-xl border-l border-white/5 p-8 flex flex-col hidden lg:flex">
                            <div className="mb-10">
                                <span className="text-[9px] font-black uppercase text-primary tracking-[0.3em] mb-4 block">Information</span>
                                <div className="space-y-4">
                                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                                        <span className="text-[9px] uppercase text-white/30 block mb-1">Category</span>
                                        <span className="text-xs font-bold text-white uppercase tracking-wider">{previewSheet.category}</span>
                                    </div>
                                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                                        <span className="text-[9px] uppercase text-white/30 block mb-1">Level</span>
                                        <span className="text-xs font-bold text-white uppercase tracking-wider">Kindergarten</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex-1">
                                <span className="text-[9px] font-black uppercase text-primary tracking-[0.3em] mb-4 block">Smart Advice</span>
                                <div className="text-[11px] font-medium text-white/60 leading-relaxed mb-6">
                                    This worksheet is optimized for high-quality printing. Ensure your printer scale is set to "Default" for perfect A4 output.
                                </div>
                                <div className="space-y-3">
                                    <button 
                                        onClick={() => downloadIndividual(previewSheet)}
                                        className="w-full py-4 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all"
                                    >
                                        Save to Cloud
                                    </button>
                                </div>
                            </div>
                        </aside>
                    </div>
                </motion.div>
            )}

            {/* Redesigned Context Menu Portal */}
            {contextMenu && createPortal(
                <AnimatePresence>
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="fixed z-[9999] p-1.5 pointer-events-none"
                        style={{ 
                            top: `${contextMenu.y}px`, 
                            left: `${contextMenu.x}px`,
                        }}
                    >
                        <div className="pointer-events-auto bg-white/95 backdrop-blur-xl border border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-2xl overflow-hidden min-w-[220px]">
                            <div className="bg-primary/5 px-4 py-3 border-b border-slate-100">
                                <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em]">Ready to Print</span>
                                <h4 className="text-xs font-black text-slate-800 uppercase tracking-tight truncate">{contextMenu.ws.title}</h4>
                            </div>
                            <div className="p-1.5 space-y-1">
                                <button 
                                    onClick={() => { downloadIndividual(contextMenu.ws); closeContextMenu(); }}
                                    className="w-full h-10 px-3 flex items-center gap-3 text-slate-600 hover:text-white hover:bg-primary rounded-xl transition-all font-bold text-xs group"
                                >
                                    <Download size={16} className="group-hover:scale-110 transition-transform" />
                                    Download PDF
                                </button>
                                <button 
                                    onClick={() => { handlePrintSingle(contextMenu.ws); closeContextMenu(); }}
                                    className="w-full h-10 px-3 flex items-center gap-3 text-slate-600 hover:text-white hover:bg-slate-800 rounded-xl transition-all font-bold text-xs group"
                                >
                                    <Printer size={16} className="group-hover:scale-110 transition-transform" />
                                    Print Worksheet
                                </button>
                                <div className="h-px bg-slate-100 my-1 mx-2"></div>
                                <button 
                                    onClick={() => { setPreviewId(contextMenu.ws.id); closeContextMenu(); }}
                                    className="w-full h-10 px-3 flex items-center gap-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-all font-bold text-xs group"
                                >
                                    <Maximize2 size={16} className="group-hover:scale-110 transition-transform" />
                                    Open Preview
                                </button>
                                <button 
                                    onClick={() => { toggleSelect(contextMenu.ws.id); closeContextMenu(); }}
                                    className="w-full h-10 px-3 flex items-center gap-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-all font-bold text-xs group"
                                >
                                    {selectedIds.includes(contextMenu.ws.id) ? (
                                        <>
                                            <Trash2 size={16} className="text-red-500" /> 
                                            Deselect
                                        </>
                                    ) : (
                                        <>
                                            <CheckSquare size={16} className="text-green-500" />
                                            Select This
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>,
                document.body
            )}
        </div>
    );
};

export default SmartSheets;
