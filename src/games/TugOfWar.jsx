import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Heart, Flame, Star, Target, Timer, Calculator,
  Gamepad2, Home, Trophy, Check, X, Dumbbell, Zap, Sparkles,
  Rainbow, Settings2, Swords, ChevronRight, Crown, TrendingUp,
  BarChart3, Shield, Crosshair
} from 'lucide-react';
import './TugOfWar.css';

// ═══════════════════════════════════════════════════════════════
//  SVG DECORATIVE COMPONENTS — No emojis, pure vector graphics
// ═══════════════════════════════════════════════════════════════

// Animated cloud — pure SVG
const CloudSVG = ({ x, y, scale = 1, speed = 25 }) => (
  <motion.div
    className="tow-cloud"
    style={{ top: y, left: x }}
    animate={{ x: [0, 60, 0] }}
    transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
  >
    <svg width={80 * scale} height={40 * scale} viewBox="0 0 80 40">
      <ellipse cx="40" cy="26" rx="38" ry="14" fill="white" opacity="0.95" />
      <ellipse cx="25" cy="20" rx="18" ry="14" fill="white" opacity="0.95" />
      <ellipse cx="52" cy="18" rx="20" ry="16" fill="white" opacity="0.95" />
      <ellipse cx="38" cy="14" rx="16" ry="12" fill="white" opacity="0.95" />
    </svg>
  </motion.div>
);

// SVG Flower component — replaces emoji flowers
const FlowerSVG = ({ color = '#e91e63', size = 20, style }) => (
  <svg width={size} height={size * 1.4} viewBox="0 0 20 28" style={style}>
    {/* Stem */}
    <path d="M 10 14 L 10 26" stroke="#4caf50" strokeWidth="2" strokeLinecap="round" />
    <path d="M 10 20 Q 14 18 16 20" stroke="#4caf50" strokeWidth="1.5" fill="none" />
    {/* Leaf */}
    <ellipse cx="15" cy="19" rx="3" ry="1.5" fill="#66bb6a" transform="rotate(-20, 15, 19)" />
    {/* Petals */}
    <circle cx="10" cy="8" r="3.5" fill={color} opacity="0.9" />
    <circle cx="6" cy="11" r="3.5" fill={color} opacity="0.8" />
    <circle cx="14" cy="11" r="3.5" fill={color} opacity="0.8" />
    <circle cx="7" cy="6" r="3.5" fill={color} opacity="0.85" />
    <circle cx="13" cy="6" r="3.5" fill={color} opacity="0.85" />
    {/* Center */}
    <circle cx="10" cy="8.5" r="2.5" fill="#ffeb3b" />
    <circle cx="10" cy="8.5" r="1.2" fill="#ff9800" />
  </svg>
);

// SVG Bird — replaces emoji bird
const BirdSVG = ({ size = 24, color = '#546e7a' }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 24 14">
    <path d="M 2 8 Q 6 2 12 7 Q 18 2 22 8" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M 8 6 Q 12 1 16 6" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
  </svg>
);

// SVG Heart — replaces emoji hearts
const HeartSVG = ({ filled = true, size = 22, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      fill={filled ? '#ef5350' : 'none'}
      stroke={filled ? '#c62828' : '#bdbdbd'}
      strokeWidth="1.5"
      opacity={filled ? 1 : 0.35}
    />
    {filled && <path d="M 8 9 Q 10 7 12 10" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" />}
  </svg>
);

// SVG Trophy — replaces emoji trophy
const TrophySVG = ({ size = 80 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80">
    {/* Glow */}
    <circle cx="40" cy="35" r="30" fill="#ffc107" opacity="0.15" />
    {/* Cup body */}
    <path d="M 22 16 L 22 36 Q 22 50 40 52 Q 58 50 58 36 L 58 16 Z" fill="url(#trophyGrad)" stroke="#e65100" strokeWidth="2" />
    {/* Handles */}
    <path d="M 22 20 Q 10 20 10 30 Q 10 38 22 38" fill="none" stroke="#ff9800" strokeWidth="3" strokeLinecap="round" />
    <path d="M 58 20 Q 70 20 70 30 Q 70 38 58 38" fill="none" stroke="#ff9800" strokeWidth="3" strokeLinecap="round" />
    {/* Base */}
    <rect x="32" y="52" width="16" height="6" rx="2" fill="#e65100" />
    <rect x="26" y="58" width="28" height="5" rx="2.5" fill="#ff9800" />
    <rect x="24" y="63" width="32" height="4" rx="2" fill="#e65100" />
    {/* Star */}
    <polygon points="40,22 43,30 52,30 45,35 48,44 40,38 32,44 35,35 28,30 37,30" fill="#fff8e1" opacity="0.9" />
    {/* Shine */}
    <path d="M 28 18 L 28 30" stroke="rgba(255,255,255,0.3)" strokeWidth="3" strokeLinecap="round" />
    <defs>
      <linearGradient id="trophyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffd54f" />
        <stop offset="100%" stopColor="#ff8f00" />
      </linearGradient>
    </defs>
  </svg>
);

// SVG Sad Face — replaces emoji sad face
const SadFaceSVG = ({ size = 80 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80">
    <circle cx="40" cy="40" r="34" fill="#ffcc80" stroke="#e65100" strokeWidth="2" />
    {/* Eyes */}
    <ellipse cx="28" cy="34" rx="4" ry="5" fill="#5d4037" />
    <ellipse cx="52" cy="34" rx="4" ry="5" fill="#5d4037" />
    <circle cx="29.5" cy="33" r="1.5" fill="white" opacity="0.6" />
    <circle cx="53.5" cy="33" r="1.5" fill="white" opacity="0.6" />
    {/* Sad mouth */}
    <path d="M 28 52 Q 40 44 52 52" fill="none" stroke="#5d4037" strokeWidth="2.5" strokeLinecap="round" />
    {/* Tear */}
    <path d="M 54 38 Q 56 44 54 48" fill="#64b5f6" stroke="none" />
    <ellipse cx="54" cy="48" rx="2.5" ry="3" fill="#64b5f6" />
    {/* Blush */}
    <ellipse cx="22" cy="42" rx="5" ry="3" fill="#ff8a80" opacity="0.3" />
    <ellipse cx="58" cy="42" rx="5" ry="3" fill="#ff8a80" opacity="0.3" />
  </svg>
);

// SVG Star — replaces emoji stars
const StarSVG = ({ filled = true, size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <defs>
      <linearGradient id="starFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffd54f" />
        <stop offset="100%" stopColor="#ff8f00" />
      </linearGradient>
    </defs>
    <polygon
      points="18,2 22.5,12 33.5,13.5 25.5,21 27.5,32 18,27 8.5,32 10.5,21 2.5,13.5 13.5,12"
      fill={filled ? 'url(#starFill)' : 'none'}
      stroke={filled ? '#e65100' : '#bdbdbd'}
      strokeWidth="1.5"
      opacity={filled ? 1 : 0.3}
    />
    {filled && (
      <polygon
        points="18,6 20.5,13 27,14 22,18.5 23.5,25.5 18,22.5 12.5,25.5 14,18.5 9,14 15.5,13"
        fill="rgba(255,255,255,0.2)"
      />
    )}
  </svg>
);

// ═══════════════════════════════════════════════════════════════
//  SVG CARTOON KID CHARACTER
// ═══════════════════════════════════════════════════════════════
const KidCharacter = ({ teamColor, skinTone, hairColor, hairStyle, shirtPattern, index, facingRight }) => {
  const baseColor = teamColor === 'blue' ? '#2196f3' : '#f44336';
  const darkColor = teamColor === 'blue' ? '#1565c0' : '#c62828';
  const lightColor = teamColor === 'blue' ? '#64b5f6' : '#ef9a9a';
  const skin = skinTone || '#ffcc80';
  const hair = hairColor || '#5d4037';
  const scaleX = facingRight ? -1 : 1;

  return (
    <svg width="72" height="120" viewBox="0 0 72 120" style={{ transform: `scaleX(${scaleX})` }}>
      <ellipse cx="36" cy="116" rx="20" ry="4" fill="rgba(0,0,0,0.12)" />
      {/* Legs */}
      <rect x="22" y="78" width="10" height="26" rx="5" fill={darkColor} />
      <rect x="40" y="78" width="10" height="26" rx="5" fill={darkColor} />
      {/* Shoes */}
      <ellipse cx="27" cy="107" rx="10" ry="6" fill="#37474f" />
      <ellipse cx="27" cy="105" rx="8" ry="3" fill="#455a64" />
      <ellipse cx="45" cy="107" rx="10" ry="6" fill="#37474f" />
      <ellipse cx="45" cy="105" rx="8" ry="3" fill="#455a64" />
      {/* Body */}
      <rect x="17" y="48" width="38" height="34" rx="10" fill={baseColor} />
      <path d="M 28 48 Q 36 56 44 48" fill={lightColor} />
      {shirtPattern === 'star' && <polygon points="36,56 38,62 44,62 39,66 41,72 36,68 31,72 33,66 28,62 34,62" fill={lightColor} opacity="0.4" />}
      {shirtPattern === 'stripe' && (<><rect x="20" y="58" width="32" height="3" rx="1.5" fill={lightColor} opacity="0.3" /><rect x="20" y="64" width="32" height="3" rx="1.5" fill={lightColor} opacity="0.3" /></>)}
      {shirtPattern === 'number' && <text x="36" y="71" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white" opacity="0.6" fontFamily="Fredoka">{index + 1}</text>}
      {/* Arms */}
      <line x1="17" y1="56" x2="2" y2="64" stroke={skin} strokeWidth="8" strokeLinecap="round" />
      <line x1="2" y1="64" x2="-6" y2="66" stroke={skin} strokeWidth="7" strokeLinecap="round" />
      <line x1="55" y1="56" x2="62" y2="60" stroke={skin} strokeWidth="7" strokeLinecap="round" />
      {/* Head */}
      <circle cx="36" cy="32" r="18" fill={skin} />
      <ellipse cx="22" cy="36" rx="5" ry="3" fill="#ff8a80" opacity="0.35" />
      <ellipse cx="50" cy="36" rx="5" ry="3" fill="#ff8a80" opacity="0.35" />
      {/* Hair */}
      {hairStyle === 'spiky' && (<><ellipse cx="36" cy="22" rx="18" ry="12" fill={hair} /><polygon points="22,18 25,6 28,18" fill={hair} /><polygon points="30,16 34,4 38,16" fill={hair} /><polygon points="38,16 42,5 46,16" fill={hair} /><polygon points="44,18 47,8 50,18" fill={hair} /></>)}
      {hairStyle === 'round' && (<><ellipse cx="36" cy="24" rx="19" ry="14" fill={hair} /><rect x="17" y="20" width="38" height="6" rx="3" fill={hair} /></>)}
      {hairStyle === 'curly' && (<><circle cx="24" cy="20" r="8" fill={hair} /><circle cx="36" cy="17" r="9" fill={hair} /><circle cx="48" cy="20" r="8" fill={hair} /><circle cx="30" cy="16" r="6" fill={hair} /><circle cx="42" cy="16" r="6" fill={hair} /></>)}
      {/* Eyes */}
      <ellipse cx="29" cy="32" rx="3.5" ry="4" fill="white" />
      <ellipse cx="43" cy="32" rx="3.5" ry="4" fill="white" />
      <circle cx="30" cy="32" r="2.2" fill="#263238" />
      <circle cx="44" cy="32" r="2.2" fill="#263238" />
      <circle cx="31" cy="31" r="0.8" fill="white" />
      <circle cx="45" cy="31" r="0.8" fill="white" />
      {/* Mouth */}
      <path d="M 30 40 Q 36 44 42 40" fill="none" stroke="#5d4037" strokeWidth="2" strokeLinecap="round" />
      {/* Headband */}
      <rect x="18" y="24" width="36" height="4" rx="2" fill={teamColor === 'blue' ? '#ffeb3b' : '#ff9800'} />
    </svg>
  );
};

const BLUE_TEAM = [
  { skinTone: '#ffcc80', hairColor: '#4e342e', hairStyle: 'spiky', shirtPattern: 'star' },
  { skinTone: '#ffe0b2', hairColor: '#3e2723', hairStyle: 'round', shirtPattern: 'stripe' },
  { skinTone: '#d7ccc8', hairColor: '#212121', hairStyle: 'curly', shirtPattern: 'number' },
];

const RED_TEAM = [
  { skinTone: '#ffcc80', hairColor: '#1b5e20', hairStyle: 'round', shirtPattern: 'number' },
  { skinTone: '#ffe0b2', hairColor: '#bf360c', hairStyle: 'spiky', shirtPattern: 'star' },
  { skinTone: '#d7ccc8', hairColor: '#311b92', hairStyle: 'curly', shirtPattern: 'stripe' },
];

// ═══════════════════════════════════════════════════════════════
//  MATH PROBLEM GENERATOR
// ═══════════════════════════════════════════════════════════════
const generateProblem = (difficulty) => {
  let num1, num2, operator, answer;
  switch (difficulty) {
    case 'easy':
      num1 = Math.floor(Math.random() * 20) + 1;
      num2 = Math.floor(Math.random() * 20) + 1;
      operator = '+'; answer = num1 + num2; break;
    case 'medium': {
      const ops = ['+', '−'];
      operator = ops[Math.floor(Math.random() * 2)];
      if (operator === '+') { num1 = Math.floor(Math.random() * 50) + 1; num2 = Math.floor(Math.random() * 50) + 1; answer = num1 + num2; }
      else { num1 = Math.floor(Math.random() * 50) + 10; num2 = Math.floor(Math.random() * num1) + 1; answer = num1 - num2; }
      break;
    }
    case 'hard': {
      const hardOps = ['+', '−', '×'];
      operator = hardOps[Math.floor(Math.random() * 3)];
      if (operator === '+') { num1 = Math.floor(Math.random() * 99) + 1; num2 = Math.floor(Math.random() * 99) + 1; answer = num1 + num2; }
      else if (operator === '−') { num1 = Math.floor(Math.random() * 99) + 10; num2 = Math.floor(Math.random() * num1) + 1; answer = num1 - num2; }
      else { num1 = Math.floor(Math.random() * 12) + 2; num2 = Math.floor(Math.random() * 12) + 2; answer = num1 * num2; }
      break;
    }
    default:
      num1 = Math.floor(Math.random() * 10) + 1; num2 = Math.floor(Math.random() * 10) + 1;
      operator = '+'; answer = num1 + num2;
  }
  return { num1, num2, operator, answer };
};

const getTimeLimit = (d) => d === 'easy' ? 30 : d === 'medium' ? 20 : 15;

// ═══════════════════════════════════════════════════════════════
//  CONFETTI (pure CSS-based particles, no emoji)
// ═══════════════════════════════════════════════════════════════
const Confetti = ({ active }) => {
  if (!active) return null;
  const colors = ['#ff5722', '#ff9800', '#ffeb3b', '#4caf50', '#2196f3', '#9c27b0', '#e91e63', '#00bcd4'];
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i, left: `${Math.random() * 100}%`, delay: `${Math.random() * 0.6}s`,
    color: colors[i % colors.length], w: Math.random() * 10 + 5, h: Math.random() * 6 + 4,
    rot: Math.random() * 360, dur: 1.5 + Math.random(),
  }));
  return (
    <div className="tow-confetti-container">
      {pieces.map(p => (
        <div key={p.id} className="tow-confetti-bit" style={{
          left: p.left, top: '-20px', animationDelay: p.delay, animationDuration: `${p.dur}s`,
          backgroundColor: p.color, width: `${p.w}px`, height: `${p.h}px`, transform: `rotate(${p.rot}deg)`,
        }} />
      ))}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
//  CONSTANTS
// ═══════════════════════════════════════════════════════════════
const MAX_ROPE = 5;
const TOTAL_ROUNDS = 10;
const MAX_LIVES = 3;

// ═══════════════════════════════════════════════════════════════
//  MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════
const TugOfWar = () => {
  const navigate = useNavigate();

  const [gamePhase, setGamePhase] = useState('start');
  const [difficulty, setDifficulty] = useState('easy');
  const [ropePos, setRopePos] = useState(0);
  const [score, setScore] = useState(0);
  const [oppScore, setOppScore] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [round, setRound] = useState(1);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [problem, setProblem] = useState(null);
  const [input, setInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(30);
  const [ansState, setAnsState] = useState('idle');
  const [feedback, setFeedback] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const timerRef = useRef(null);
  const tl = getTimeLimit(difficulty);

  const startGame = useCallback(() => {
    setGamePhase('playing'); setRopePos(0); setScore(0); setOppScore(0);
    setLives(MAX_LIVES); setRound(1); setStreak(0); setBestStreak(0);
    setInput(''); setAnsState('idle'); setFeedback(null);
    setProblem(generateProblem(difficulty)); setTimeLeft(getTimeLimit(difficulty));
  }, [difficulty]);

  useEffect(() => {
    if (gamePhase !== 'playing' || ansState !== 'idle') return;
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => { if (prev <= 1) { handleWrong(); return 0; } return prev - 1; });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [gamePhase, ansState, problem]);

  const nextRound = useCallback((currentLives) => {
    if (round >= TOTAL_ROUNDS) {
      setTimeout(() => {
        setRopePos(prev => { setGamePhase(prev <= 0 ? 'won' : 'lost'); if (prev <= 0) setShowConfetti(true); return prev; });
      }, 900);
      return;
    }
    setTimeout(() => {
      if (currentLives <= 0) return;
      setRound(r => r + 1); setInput(''); setAnsState('idle'); setFeedback(null);
      setProblem(generateProblem(difficulty)); setTimeLeft(getTimeLimit(difficulty));
    }, 1300);
  }, [round, difficulty]);

  const handleCorrect = useCallback(() => {
    clearInterval(timerRef.current); setAnsState('correct');
    setScore(s => s + 1); setStreak(s => { const n = s + 1; setBestStreak(b => Math.max(b, n)); return n; });
    setFeedback('correct'); setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1600);
    setRopePos(prev => {
      const np = prev - 1;
      if (np <= -MAX_ROPE) setTimeout(() => { setShowConfetti(true); setGamePhase('won'); }, 700);
      return Math.max(np, -MAX_ROPE);
    });
    nextRound(lives);
  }, [lives, nextRound]);

  const handleWrong = useCallback(() => {
    clearInterval(timerRef.current); setAnsState('wrong'); setStreak(0);
    setOppScore(s => s + 1); setIsShaking(true); setFeedback('wrong');
    setTimeout(() => setIsShaking(false), 500);
    let newLives;
    setLives(prev => { newLives = prev - 1; if (newLives <= 0) setTimeout(() => setGamePhase('lost'), 1100); return Math.max(newLives, 0); });
    setRopePos(prev => { const np = prev + 1; if (np >= MAX_ROPE) setTimeout(() => setGamePhase('lost'), 1100); return Math.min(np, MAX_ROPE); });
    nextRound(lives - 1);
  }, [lives, nextRound]);

  const handleSubmit = useCallback(() => {
    if (!problem || input === '' || ansState !== 'idle') return;
    parseInt(input, 10) === problem.answer ? handleCorrect() : handleWrong();
  }, [problem, input, ansState, handleCorrect, handleWrong]);

  const numPress = useCallback((v) => {
    if (ansState !== 'idle') return;
    if (v === 'clear') setInput('');
    else if (v === 'submit') handleSubmit();
    else setInput(prev => prev.length >= 4 ? prev : prev + v);
  }, [ansState, handleSubmit]);

  useEffect(() => {
    if (gamePhase !== 'playing') return;
    const handler = (e) => {
      if (e.key >= '0' && e.key <= '9') numPress(e.key);
      else if (e.key === 'Enter') handleSubmit();
      else if (e.key === 'Backspace') setInput(p => p.slice(0, -1));
      else if (e.key === 'Escape') setInput('');
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [gamePhase, numPress, handleSubmit]);

  const timerPct = (timeLeft / tl) * 100;
  const timerColor = timeLeft > tl * 0.5 ? '#4caf50' : timeLeft > tl * 0.25 ? '#ff9800' : '#f44336';
  const ropeShift = ropePos * 9;
  const progressPct = (round / TOTAL_ROUNDS) * 100;
  const getStars = () => score >= TOTAL_ROUNDS * 0.9 ? 3 : score >= TOTAL_ROUNDS * 0.6 ? 2 : score >= 1 ? 1 : 0;
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const bgStars = Array.from({ length: 30 }, (_, i) => ({
    id: i, left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
    delay: `${Math.random() * 3}s`, size: Math.random() * 3 + 2,
  }));

  // ═══════════════════════════════════════════════════════════
  //  START SCREEN
  // ═══════════════════════════════════════════════════════════
  if (gamePhase === 'start') {
    return (
      <div className="tow-game">
        <div className="tow-bg-stars">
          {bgStars.map(s => <div key={s.id} className="tow-bg-star" style={{ left: s.left, top: s.top, animationDelay: s.delay, width: s.size, height: s.size }} />)}
        </div>
        <div className="tow-start-screen">
          <motion.div initial={{ scale: 0, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 180, damping: 14 }}
            style={{ display: 'flex', alignItems: 'flex-end', gap: 0, marginBottom: 16 }}>
            {BLUE_TEAM.slice(0, 2).map((c, i) => (
              <motion.div key={`b${i}`} animate={{ y: [0, -6, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}>
                <KidCharacter teamColor="blue" index={i} facingRight={false} {...c} />
              </motion.div>
            ))}
            <svg width="100" height="14" viewBox="0 0 100 14" style={{ marginBottom: 36, margin: '0 -4px' }}>
              <rect x="0" y="2" width="100" height="10" rx="5" fill="#8d6e3f" />
              <rect x="0" y="2" width="100" height="4" rx="2" fill="#c9a85c" opacity="0.4" />
              <circle cx="50" cy="7" r="8" fill="#e53935" stroke="#ffcdd2" strokeWidth="2" />
            </svg>
            {RED_TEAM.slice(0, 2).map((c, i) => (
              <motion.div key={`r${i}`} animate={{ y: [0, -6, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 + 0.3 }}>
                <KidCharacter teamColor="red" index={i} facingRight={true} {...c} />
              </motion.div>
            ))}
          </motion.div>

          <motion.h1 className="tow-start-title" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 }}>
            Tug of War
          </motion.h1>
          <motion.p className="tow-start-subtitle" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 }}>
            Solve math problems to pull the rope and win!
          </motion.p>

          <motion.div className="tow-diff-cards" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35 }}>
            {[
              { key: 'easy', icon: <Rainbow size={36} color="#4caf50" />, title: 'Easy', desc: 'Addition · 1–20' },
              { key: 'medium', icon: <Zap size={36} color="#ff9800" />, title: 'Medium', desc: 'Add & Sub · 1–50' },
              { key: 'hard', icon: <Flame size={36} color="#f44336" />, title: 'Hard', desc: 'All Ops · 1–99' },
            ].map(d => (
              <motion.div key={d.key} className={`tow-diff-card ${difficulty === d.key ? 'selected' : ''}`}
                onClick={() => setDifficulty(d.key)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <div className="tow-diff-card-icon">{d.icon}</div>
                <h3>{d.title}</h3>
                <p>{d.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.button className="tow-start-btn" onClick={startGame}
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}>
            <Gamepad2 size={22} style={{ marginRight: 8, verticalAlign: 'middle' }} /> START GAME
          </motion.button>

          <motion.button className="tow-back-link" onClick={() => navigate(-1)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
            <ArrowLeft size={15} /> Back
          </motion.button>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  //  RESULT SCREEN
  // ═══════════════════════════════════════════════════════════
  if (gamePhase === 'won' || gamePhase === 'lost') {
    const isWin = gamePhase === 'won';
    const stars = getStars();
    return (
      <div className="tow-game">
        <Confetti active={isWin} />
        <div className="tow-bg-stars">
          {bgStars.map(s => <div key={s.id} className="tow-bg-star" style={{ left: s.left, top: s.top, animationDelay: s.delay, width: s.size, height: s.size }} />)}
        </div>
        <div className="tow-result-screen">
          <motion.div className="tow-result-card" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 180 }}>
            <motion.div className="tow-result-icon" initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}>
              {isWin ? <TrophySVG size={90} /> : <SadFaceSVG size={90} />}
            </motion.div>

            <h2 className="tow-result-title">{isWin ? 'You Won!' : 'Game Over!'}</h2>
            <p className="tow-result-sub">{isWin ? 'Amazing job! You pulled the rope!' : 'Don\'t give up! Try again!'}</p>

            {isWin && (
              <div className="tow-stars-row">
                {[1, 2, 3].map(i => (
                  <motion.span key={i} className="tow-star-item"
                    initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.3 + i * 0.2 }}>
                    <StarSVG filled={i <= stars} size={40} />
                  </motion.span>
                ))}
              </div>
            )}

            <div className="tow-result-grid">
              <div className="tow-result-stat">
                <div className="tow-result-stat-val">{score}</div>
                <div className="tow-result-stat-lbl">Correct</div>
              </div>
              <div className="tow-result-stat">
                <div className="tow-result-stat-val">{round}</div>
                <div className="tow-result-stat-lbl">Rounds</div>
              </div>
              <div className="tow-result-stat">
                <div className="tow-result-stat-val" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                  {bestStreak}<Flame size={18} color="#ff9800" />
                </div>
                <div className="tow-result-stat-lbl">Best Streak</div>
              </div>
              <div className="tow-result-stat">
                <div className="tow-result-stat-val" style={{ textTransform: 'capitalize' }}>{difficulty}</div>
                <div className="tow-result-stat-lbl">Difficulty</div>
              </div>
            </div>

            <div className="tow-result-btns">
              <button className="tow-btn-play" onClick={startGame}>
                <Gamepad2 size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} /> Play Again
              </button>
              <button className="tow-btn-menu" onClick={() => { setGamePhase('start'); setShowConfetti(false); }}>
                <Home size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} /> Menu
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  //  GAME SCREEN
  // ═══════════════════════════════════════════════════════════
  return (
    <div className={`tow-game ${isShaking ? 'tow-screen-shake' : ''}`}>
      <Confetti active={showConfetti} />

      {/* Title Bar */}
      <div className="tow-title-bar">
        <div className="tow-title-bar-inner">
          <Swords size={22} color="#ff9800" />
          <h1 className="tow-title">Tug of War: Mathematics</h1>
          <Calculator size={22} color="#ff9800" />
        </div>
      </div>

      {/* 3-Panel Layout */}
      <div className="tow-layout">

        {/* ════ LEFT: Calculation Panel ════ */}
        <motion.div className="tow-panel tow-calc-panel"
          initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}>
          <div className="tow-panel-header blue">
            <div className="tow-panel-header-title">
              <Crown size={20} color="white" />
              <h3>You</h3>
            </div>
            <motion.div className="tow-score-badge" key={score} initial={{ scale: 1.4 }} animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}>{score}</motion.div>
          </div>
          <div className="tow-rainbow-bar" />

          <div className="tow-calc-body">
            <div className="tow-timer-strip">
              <div className="tow-timer-fill" style={{ width: `${timerPct}%`, background: timerColor }} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={problem ? `${problem.num1}${problem.operator}${problem.num2}` : 'x'}
                className="tow-problem-box"
                initial={{ scale: 0.7, opacity: 0, rotate: -5 }} animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.7, opacity: 0, rotate: 5 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                <div className="tow-problem-text">
                  {problem ? `${problem.num1} ${problem.operator} ${problem.num2} = ?` : '...'}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className={`tow-answer-box ${ansState !== 'idle' ? ansState : input ? 'active' : ''}`}>
              {input || '0'}
              {ansState === 'idle' && <span className="tow-cursor-blink" />}
            </div>

            <div className="tow-numpad">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
                <motion.button key={n} className="tow-numpad-btn" onClick={() => numPress(String(n))} whileTap={{ scale: 0.88 }}>{n}</motion.button>
              ))}
              <motion.button className="tow-numpad-btn clear-btn" onClick={() => numPress('clear')} whileTap={{ scale: 0.88 }}>
                <X size={22} strokeWidth={3} />
              </motion.button>
              <motion.button className="tow-numpad-btn" onClick={() => numPress('0')} whileTap={{ scale: 0.88 }}>0</motion.button>
              <motion.button className="tow-numpad-btn submit-btn" onClick={() => numPress('submit')} whileTap={{ scale: 0.88 }}>
                <Check size={22} strokeWidth={3} />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* ════ CENTER: Tug Scene ════ */}
        <motion.div className="tow-panel tow-scene-panel"
          initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}>
          <div className="tow-scene-header">
            <div className="tow-team-info">
              <div className="tow-team-dot blue" />
              <span className="tow-team-name">You</span>
              <span className="tow-team-pts blue">{score}</span>
            </div>
            <div className={`tow-timer-pill ${timeLeft <= 5 ? 'urgent' : ''}`}>
              <Timer size={16} />
              <span>{fmt(timeLeft)}</span>
            </div>
            <div className="tow-team-info">
              <span className="tow-team-pts red">{oppScore}</span>
              <span className="tow-team-name">Opponent</span>
              <div className="tow-team-dot red" />
            </div>
          </div>

          <div className="tow-scene-area">
            {/* Sun */}
            <div className="tow-sun" />

            {/* Clouds */}
            <CloudSVG x="5%" y="8%" scale={1} speed={30} />
            <CloudSVG x="55%" y="4%" scale={0.7} speed={22} />
            <CloudSVG x="30%" y="18%" scale={0.5} speed={35} />

            {/* Birds — SVG */}
            <motion.div animate={{ x: [0, 180, 0] }} transition={{ duration: 18, repeat: Infinity }}
              style={{ position: 'absolute', top: '10%', left: '15%', zIndex: 1 }}>
              <BirdSVG size={20} color="#546e7a" />
            </motion.div>
            <motion.div animate={{ x: [0, -120, 0] }} transition={{ duration: 22, repeat: Infinity }}
              style={{ position: 'absolute', top: '6%', right: '20%', zIndex: 1 }}>
              <BirdSVG size={16} color="#78909c" />
            </motion.div>

            {/* Hills */}
            <div className="tow-hills">
              <svg width="100%" height="40" viewBox="0 0 600 40" preserveAspectRatio="none">
                <ellipse cx="100" cy="40" rx="160" ry="30" fill="#81c784" />
                <ellipse cx="350" cy="40" rx="200" ry="35" fill="#66bb6a" />
                <ellipse cx="550" cy="40" rx="140" ry="25" fill="#81c784" />
              </svg>
            </div>

            {/* Center line & flag */}
            <div className="tow-center-line" />
            <div className="tow-center-flag"><div className="tow-flag-triangle" /></div>

            {/* Feedback popup */}
            <AnimatePresence>
              {feedback && (
                <motion.div key={feedback + round} className="tow-feedback-popup"
                  initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0, y: -40 }}
                  style={{ color: feedback === 'correct' ? '#4caf50' : '#f44336' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {feedback === 'correct'
                      ? <><Check size={32} strokeWidth={3} /> Correct!</>
                      : <><X size={32} strokeWidth={3} /> Wrong!</>
                    }
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Rope Group */}
            <motion.div className="tow-rope-group"
              animate={{ x: `${ropeShift}%` }} transition={{ type: 'spring', stiffness: 100, damping: 14 }}>
              <div className="tow-char-team" style={{ marginRight: -6 }}>
                {BLUE_TEAM.map((c, i) => (
                  <motion.div key={`bl${i}`}
                    animate={ansState === 'correct' ? { y: [0, -8, 0], rotate: [0, -4, 0] } : { y: [0, -3, 0] }}
                    transition={{ duration: ansState === 'correct' ? 0.4 : 1.5, repeat: Infinity, delay: i * 0.12 }}
                    style={{ marginLeft: i > 0 ? -14 : 0, zIndex: 3 - i }}>
                    <KidCharacter teamColor="blue" index={i} facingRight={false} {...c} />
                  </motion.div>
                ))}
              </div>
              <div className="tow-rope"><div className="tow-rope-knot" /></div>
              <div className="tow-char-team" style={{ marginLeft: -6 }}>
                {RED_TEAM.map((c, i) => (
                  <motion.div key={`rd${i}`}
                    animate={ansState === 'wrong' ? { y: [0, -8, 0], rotate: [0, 4, 0] } : { y: [0, -3, 0] }}
                    transition={{ duration: ansState === 'wrong' ? 0.4 : 1.5, repeat: Infinity, delay: i * 0.12 + 0.3 }}
                    style={{ marginLeft: i > 0 ? -14 : 0, zIndex: 3 - i }}>
                    <KidCharacter teamColor="red" index={i} facingRight={true} {...c} />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Ground */}
            <div className="tow-ground-area">
              <div className="tow-grass-blades">
                {Array.from({ length: 60 }, (_, i) => (
                  <div key={i} className="tow-grass-blade" style={{
                    left: `${(i / 60) * 100}%`, height: `${10 + Math.random() * 10}px`,
                    animationDelay: `${Math.random() * 2}s`, background: i % 3 === 0 ? '#81c784' : '#66bb6a',
                  }} />
                ))}
              </div>
              <div className="tow-ground-grass" />
            </div>

            {/* SVG Flowers instead of emoji */}
            <div style={{ position: 'absolute', bottom: 82, left: '8%', zIndex: 5 }}>
              <motion.div animate={{ rotate: [-3, 3, -3] }} transition={{ duration: 4, repeat: Infinity }}>
                <FlowerSVG color="#e91e63" size={22} />
              </motion.div>
            </div>
            <div style={{ position: 'absolute', bottom: 82, left: '22%', zIndex: 5 }}>
              <motion.div animate={{ rotate: [3, -3, 3] }} transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}>
                <FlowerSVG color="#ff9800" size={16} />
              </motion.div>
            </div>
            <div style={{ position: 'absolute', bottom: 82, right: '12%', zIndex: 5 }}>
              <motion.div animate={{ rotate: [-2, 4, -2] }} transition={{ duration: 4.5, repeat: Infinity, delay: 1 }}>
                <FlowerSVG color="#9c27b0" size={20} />
              </motion.div>
            </div>
            <div style={{ position: 'absolute', bottom: 82, right: '28%', zIndex: 5 }}>
              <motion.div animate={{ rotate: [2, -4, 2] }} transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}>
                <FlowerSVG color="#2196f3" size={14} />
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* ════ RIGHT: Stats Panel ════ */}
        <motion.div className="tow-panel tow-stats-panel"
          initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}>
          <div className="tow-panel-header red">
            <div className="tow-panel-header-title">
              <Shield size={20} color="white" />
              <h3>Opponent</h3>
            </div>
            <motion.div className="tow-score-badge" key={oppScore} initial={{ scale: 1.4 }} animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}>{oppScore}</motion.div>
          </div>
          <div className="tow-rainbow-bar" />

          <div className="tow-stats-body">
            {/* Lives */}
            <div className="tow-stat-card">
              <div className="tow-stat-icon-box" style={{ background: '#fce4ec' }}>
                <Heart size={22} color="#e91e63" fill="#e91e63" />
              </div>
              <div>
                <div className="tow-stat-label">Lives</div>
                <div className="tow-lives-row">
                  {Array.from({ length: MAX_LIVES }, (_, i) => (
                    <HeartSVG key={i} filled={i < lives} size={24} className={`tow-heart ${i >= lives ? 'lost' : ''}`} />
                  ))}
                </div>
              </div>
            </div>

            {/* Round */}
            <div className="tow-stat-card">
              <div className="tow-stat-icon-box" style={{ background: '#e3f2fd' }}>
                <Crosshair size={22} color="#2196f3" />
              </div>
              <div>
                <div className="tow-stat-label">Round</div>
                <div className="tow-stat-value">{round} / {TOTAL_ROUNDS}</div>
              </div>
            </div>

            {/* Streak */}
            <div className="tow-stat-card">
              <div className="tow-stat-icon-box" style={{ background: '#fff8e1' }}>
                <Flame size={22} color="#ff9800" />
              </div>
              <div>
                <div className="tow-stat-label">Streak</div>
                <div className="tow-stat-value">
                  {streak > 0 ? (
                    <span className="tow-streak-badge">
                      {streak}x {streak >= 3 && <Flame size={14} color="#e65100" />}
                    </span>
                  ) : '0'}
                </div>
              </div>
            </div>

            {/* Difficulty */}
            <div className="tow-stat-card">
              <div className="tow-stat-icon-box" style={{ background: '#f3e5f5' }}>
                <Settings2 size={22} color="#9c27b0" />
              </div>
              <div>
                <div className="tow-stat-label">Difficulty</div>
                <span className={`tow-diff-pill ${difficulty}`}>
                  {difficulty === 'easy' ? <Rainbow size={12} /> : difficulty === 'medium' ? <Zap size={12} /> : <Flame size={12} />}
                  <span style={{ marginLeft: 4 }}>{difficulty}</span>
                </span>
              </div>
            </div>

            {/* Progress */}
            <div className="tow-stat-card" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <BarChart3 size={12} color="#90a4ae" />
                  <span className="tow-stat-label">Progress</span>
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#e53935' }}>{Math.round(progressPct)}%</span>
              </div>
              <div className="tow-progress-track">
                <div className="tow-progress-bar-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            {/* Tug Position */}
            <div className="tow-stat-card" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <TrendingUp size={12} color="#2196f3" />
                  <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#2196f3' }}>YOU</span>
                </div>
                <span className="tow-stat-label">Tug</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#f44336' }}>OPP</span>
                  <Shield size={12} color="#f44336" />
                </div>
              </div>
              <div className="tow-position-meter">
                <div className="tow-position-dot" style={{ left: `${50 + (ropePos / MAX_ROPE) * 45}%` }} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TugOfWar;
