import React from 'react';
import { renderToString } from 'react-dom/server';
import { motion, AnimatePresence } from 'framer-motion';
import CountUp from 'react-countup';
import { Particles } from '@tsparticles/react';
import { RotateCcw, Volume2, Star, Award, Sparkles } from 'lucide-react';

console.log("motion.div:", typeof motion.div);
console.log("AnimatePresence:", typeof AnimatePresence);
console.log("CountUp:", typeof CountUp, CountUp.default ? "Has Default" : "");
console.log("Particles:", typeof Particles, Particles && Particles.default ? "Has Default" : "");
console.log("RotateCcw:", typeof RotateCcw);
console.log("Sparkles:", typeof Sparkles);
