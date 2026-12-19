import React, { useRef, useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import * as fabric from 'fabric';

/* ═══════════════════════════════════════════════════════
   CUSTOM SVG TOOL ICONS — Premium hand-crafted icons
   ═══════════════════════════════════════════════════════ */
const ToolIcons = {
  pencil: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
      <path d="m15 5 4 4"/>
    </svg>
  ),
  marker: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19l7-7 3 3-7 7-3-3z"/>
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
      <path d="M2 2l7.586 7.586"/>
      <circle cx="11" cy="11" r="2" fill="currentColor" opacity="0.3"/>
    </svg>
  ),
  rainbow: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">
      <path d="M2 18a10 10 0 0 1 20 0" stroke="#e74c3c"/>
      <path d="M4 18a8 8 0 0 1 16 0" stroke="#f39c12"/>
      <path d="M6 18a6 6 0 0 1 12 0" stroke="#2ecc71"/>
      <path d="M8 18a4 4 0 0 1 8 0" stroke="#3498db"/>
      <path d="M10 18a2 2 0 0 1 4 0" stroke="#9b59b6"/>
    </svg>
  ),
  spray: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="12" width="6" height="10" rx="1" opacity="0.85"/>
      <rect x="7" y="10" width="4" height="3" rx="0.5" opacity="0.6"/>
      <circle cx="9" cy="7" r="1" opacity="0.7"/>
      <circle cx="12" cy="5" r="0.8" opacity="0.5"/>
      <circle cx="6" cy="5" r="0.8" opacity="0.5"/>
      <circle cx="9" cy="3" r="0.7" opacity="0.4"/>
      <circle cx="13" cy="3" r="0.6" opacity="0.3"/>
      <circle cx="5" cy="3" r="0.6" opacity="0.3"/>
      <circle cx="11" cy="7" r="0.6" opacity="0.4"/>
      <circle cx="7" cy="7" r="0.6" opacity="0.4"/>
      <circle cx="14" cy="6" r="0.5" opacity="0.25"/>
      <circle cx="4" cy="6" r="0.5" opacity="0.25"/>
    </svg>
  ),
  eraser: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/>
      <path d="M22 21H7"/>
      <path d="m5 11 9 9"/>
    </svg>
  ),
  circle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9"/>
    </svg>
  ),
  rect: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
    </svg>
  ),
  triangle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3L3 21h18L12 3z"/>
    </svg>
  ),
  line: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="4" y1="20" x2="20" y2="4"/>
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  ),
  text: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <polyline points="4 7 4 4 20 4 20 7"/>
      <line x1="12" y1="4" x2="12" y2="20"/>
      <line x1="8" y1="20" x2="16" y2="20"/>
    </svg>
  ),
  sticker: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
      <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3"/>
      <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="3"/>
    </svg>
  ),
  background: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
      <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
      <polyline points="21 15 16 10 5 21"/>
    </svg>
  ),
  fill: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z"/>
      <path d="m5 2 5 5"/>
      <path d="M2 13h15"/>
      <path d="M22 20a2 2 0 1 1-4 0c0-1.6 2-3 2-3s2 1.4 2 3Z" fill="currentColor" opacity="0.3"/>
    </svg>
  ),
  undo: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="1 4 1 10 7 10"/>
      <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
    </svg>
  ),
  redo: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10"/>
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
    </svg>
  ),
  trash: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"/>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
    </svg>
  ),
  download: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
};

/* ═══ Color palette ═══ */
const COLORS = [
  { c: '#1e1e2e', n: 'Charcoal' },
  { c: '#dc2626', n: 'Red' },
  { c: '#ea580c', n: 'Orange' },
  { c: '#eab308', n: 'Yellow' },
  { c: '#16a34a', n: 'Green' },
  { c: '#0d9488', n: 'Teal' },
  { c: '#2563eb', n: 'Blue' },
  { c: '#7c3aed', n: 'Purple' },
  { c: '#db2777', n: 'Pink' },
  { c: '#f472b6', n: 'Rose' },
  { c: '#06b6d4', n: 'Cyan' },
  { c: '#4f46e5', n: 'Indigo' },
  { c: '#facc15', n: 'Gold' },
  { c: '#fb923c', n: 'Peach' },
  { c: '#34d399', n: 'Mint' },
  { c: '#a78bfa', n: 'Lavender' },
  { c: '#f87171', n: 'Coral' },
  { c: '#60a5fa', n: 'Sky' },
  { c: '#94a3b8', n: 'Gray' },
  { c: '#ffffff', n: 'White' },
];

const BRUSH_SIZES = [2, 5, 10, 18, 28, 40];

const STICKERS = [
  '⭐', '❤️', '🌈', '🦋', '🌸', '🐱', '🐶', '🦄',
  '🌻', '🍎', '🎈', '🐝', '🌙', '🎨', '🐣', '🍭',
  '🦊', '🐸', '🌺', '🍓', '⚽', '🎵', '🌟', '🐧',
  '🐻', '🦁', '🐼', '🐰', '🎂', '🍩', '🚀', '🏰',
];

const BG_OPTIONS = [
  { id: 'white', label: '⬜', bg: '#ffffff', name: 'White' },
  { id: 'cream', label: '📜', bg: '#FFF8E7', name: 'Cream' },
  { id: 'sky', label: '☁️', bg: '#E3F2FD', name: 'Sky Blue' },
  { id: 'mint', label: '🌿', bg: '#E8F5E9', name: 'Mint' },
  { id: 'pink', label: '🌸', bg: '#FCE4EC', name: 'Rose' },
  { id: 'lavender', label: '💜', bg: '#EDE7F6', name: 'Lavender' },
  { id: 'sunset', label: '🌅', bg: '#FFF3E0', name: 'Sunset' },
  { id: 'dark', label: '🌙', bg: '#1e1e2e', name: 'Night' },
];

/* ═══════════════════════════════════════════════════════
   PREMIUM STYLES
   ═══════════════════════════════════════════════════════ */
const premiumCSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

.premium-canvas-root {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: flex;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  background: #0f0f1a;
  color: #e2e8f0;
  overflow: hidden;
  -webkit-font-smoothing: antialiased;
}

.premium-canvas-root * { box-sizing: border-box; margin: 0; padding: 0; }
.premium-canvas-root button { font-family: inherit; cursor: pointer; }

/* ═══ LEFT SIDEBAR ═══ */
.pc-sidebar {
  width: 72px;
  background: linear-gradient(180deg, #1a1a2e 0%, #16162a 100%);
  border-right: 1px solid rgba(255,255,255,0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 0;
  gap: 2px;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
  flex-shrink: 0;
}
.pc-sidebar::-webkit-scrollbar { display: none; }

.pc-sidebar-section-label {
  font-size: 8px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  color: rgba(255,255,255,0.25);
  margin: 8px 0 4px;
  text-align: center;
  width: 100%;
}

.pc-tool-btn {
  position: relative;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  border: none;
  background: transparent;
  color: rgba(255,255,255,0.45);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  flex-shrink: 0;
}
.pc-tool-btn svg { width: 20px; height: 20px; }
.pc-tool-btn:hover {
  background: rgba(255,255,255,0.06);
  color: rgba(255,255,255,0.8);
  transform: scale(1.05);
}
.pc-tool-btn.active {
  background: linear-gradient(135deg, rgba(99,102,241,0.25), rgba(168,85,247,0.2));
  color: #a78bfa;
  box-shadow: 0 0 20px rgba(99,102,241,0.15), inset 0 0 0 1.5px rgba(139,92,246,0.35);
}
.pc-tool-btn .pc-tool-name {
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.2px;
  line-height: 1;
  white-space: nowrap;
}
.pc-tool-btn.active .pc-tool-name { color: #c4b5fd; }

.pc-tool-btn::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%) scaleY(0);
  width: 3px;
  height: 24px;
  border-radius: 0 3px 3px 0;
  background: linear-gradient(180deg, #818cf8, #a78bfa);
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
.pc-tool-btn.active::before { transform: translateY(-50%) scaleY(1); }

.pc-sidebar-divider {
  width: 36px;
  height: 1px;
  background: rgba(255,255,255,0.08);
  margin: 6px 0;
  flex-shrink: 0;
}

/* ═══ MAIN AREA ═══ */
.pc-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

/* ═══ TOP BAR ═══ */
.pc-topbar {
  height: 56px;
  background: rgba(26,26,46,0.95);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  display: flex;
  align-items: center;
  padding: 0 16px;
  gap: 12px;
  flex-shrink: 0;
}

.pc-topbar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.pc-brand-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  box-shadow: 0 4px 12px rgba(99,102,241,0.3);
}

.pc-brand-text {
  display: flex;
  flex-direction: column;
}
.pc-brand-title {
  font-size: 14px;
  font-weight: 800;
  color: #f1f5f9;
  line-height: 1.2;
  letter-spacing: -0.3px;
}
.pc-brand-sub {
  font-size: 10px;
  font-weight: 600;
  color: rgba(255,255,255,0.35);
  letter-spacing: 0.2px;
}

.pc-topbar-center {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  overflow-x: auto;
  scrollbar-width: none;
  padding: 0 8px;
}
.pc-topbar-center::-webkit-scrollbar { display: none; }

/* Color swatches */
.pc-swatch {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2.5px solid transparent;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  flex-shrink: 0;
  position: relative;
  outline: none;
}
.pc-swatch:hover {
  transform: scale(1.25) translateY(-2px);
  z-index: 2;
}
.pc-swatch.active {
  border-color: #f1f5f9;
  transform: scale(1.15);
  box-shadow: 0 0 0 2px rgba(255,255,255,0.15), 0 0 12px var(--sw-glow, rgba(255,255,255,0.2));
}

.pc-topbar-sep {
  width: 1px;
  height: 28px;
  background: rgba(255,255,255,0.08);
  flex-shrink: 0;
}

/* Brush size buttons */
.pc-size-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1.5px solid rgba(255,255,255,0.08);
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;
}
.pc-size-btn:hover { border-color: rgba(255,255,255,0.2); background: rgba(255,255,255,0.04); }
.pc-size-btn.active {
  border-color: rgba(139,92,246,0.5);
  background: rgba(139,92,246,0.12);
  box-shadow: 0 0 12px rgba(139,92,246,0.15);
}
.pc-size-dot {
  border-radius: 50%;
  transition: all 0.15s;
}

/* Top bar actions */
.pc-topbar-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.pc-action-btn {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1.5px solid rgba(255,255,255,0.08);
  background: transparent;
  color: rgba(255,255,255,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}
.pc-action-btn svg { width: 16px; height: 16px; }
.pc-action-btn:hover:not(:disabled) {
  border-color: rgba(255,255,255,0.2);
  color: rgba(255,255,255,0.9);
  background: rgba(255,255,255,0.06);
  transform: scale(1.05);
}
.pc-action-btn:disabled { opacity: 0.25; cursor: default; }
.pc-action-btn.danger:hover:not(:disabled) {
  border-color: rgba(239,68,68,0.4);
  background: rgba(239,68,68,0.1);
  color: #f87171;
}

.pc-save-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 16px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: white;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.3px;
  transition: all 0.2s;
  box-shadow: 0 4px 12px rgba(99,102,241,0.25);
}
.pc-save-btn svg { width: 14px; height: 14px; }
.pc-save-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(99,102,241,0.35); }

.pc-close-btn {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1.5px solid rgba(239,68,68,0.2);
  background: rgba(239,68,68,0.08);
  color: rgba(239,68,68,0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}
.pc-close-btn svg { width: 16px; height: 16px; }
.pc-close-btn:hover {
  background: rgba(239,68,68,0.2);
  color: #f87171;
  transform: scale(1.05);
}

/* ═══ CANVAS AREA ═══ */
.pc-canvas-area {
  flex: 1;
  position: relative;
  background: #12121f;
  overflow: hidden;
  min-height: 0;
  background-image:
    radial-gradient(circle at 20% 80%, rgba(99,102,241,0.04) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(168,85,247,0.04) 0%, transparent 50%);
}

.pc-canvas-frame {
  position: absolute;
  inset: 16px;
  border-radius: 16px;
  overflow: hidden;
  background: #fff;
  box-shadow:
    0 0 0 1px rgba(255,255,255,0.06),
    0 20px 60px rgba(0,0,0,0.4),
    0 4px 16px rgba(0,0,0,0.2);
}
.pc-canvas-frame canvas { display: block; }

.pc-watermark {
  position: absolute;
  bottom: 8px;
  right: 14px;
  display: flex;
  align-items: center;
  gap: 5px;
  opacity: 0.15;
  pointer-events: none;
  user-select: none;
}
.pc-watermark-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #a855f7);
}
.pc-watermark-text {
  font-size: 10px;
  font-weight: 700;
  color: #94a3b8;
  letter-spacing: 0.5px;
}

/* ═══ POPUP PANELS ═══ */
.pc-popup-overlay {
  position: absolute;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0,0,0,0.35);
  backdrop-filter: blur(4px);
  animation: pcFadeIn 0.2s ease-out;
}

.pc-popup {
  background: linear-gradient(145deg, #1e1e32, #1a1a2e);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 25px 80px rgba(0,0,0,0.5), 0 0 40px rgba(99,102,241,0.08);
  max-width: 420px;
  width: 90%;
  animation: pcSlideUp 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.pc-popup-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}
.pc-popup-title {
  font-size: 16px;
  font-weight: 800;
  color: #f1f5f9;
  display: flex;
  align-items: center;
  gap: 8px;
}
.pc-popup-close {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.05);
  color: rgba(255,255,255,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.15s;
}
.pc-popup-close:hover { background: rgba(255,255,255,0.1); color: white; }

.pc-sticker-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 6px;
}
.pc-sticker-btn {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  border: 1.5px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.03);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.pc-sticker-btn:hover {
  background: rgba(139,92,246,0.15);
  border-color: rgba(139,92,246,0.3);
  transform: scale(1.15) rotate(5deg);
}

.pc-bg-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.pc-bg-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 8px;
  border-radius: 14px;
  border: 2px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.03);
  cursor: pointer;
  transition: all 0.2s;
  color: #94a3b8;
}
.pc-bg-btn:hover { border-color: rgba(255,255,255,0.15); transform: translateY(-2px); }
.pc-bg-btn.active {
  border-color: rgba(139,92,246,0.5);
  background: rgba(139,92,246,0.1);
  color: #c4b5fd;
}
.pc-bg-btn-preview {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 2px solid rgba(255,255,255,0.1);
}
.pc-bg-btn-name {
  font-size: 10px;
  font-weight: 700;
}

/* Fill toggle in sidebar */
.pc-fill-toggle {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  border: none;
  background: transparent;
  color: rgba(255,255,255,0.45);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;
}
.pc-fill-toggle svg { width: 20px; height: 20px; }
.pc-fill-toggle:hover { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.8); }
.pc-fill-toggle.active {
  background: rgba(251,146,60,0.15);
  color: #fb923c;
  box-shadow: inset 0 0 0 1.5px rgba(251,146,60,0.3);
}
.pc-fill-toggle .pc-tool-name { font-size: 8px; font-weight: 700; }

@keyframes pcFadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes pcSlideUp { from { opacity: 0; transform: translateY(20px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }

/* ═══ RESPONSIVE ═══ */
@media (max-width: 768px) {
  .pc-sidebar { width: 56px; padding: 8px 0; }
  .pc-tool-btn { width: 40px; height: 40px; }
  .pc-tool-btn svg { width: 17px; height: 17px; }
  .pc-tool-btn .pc-tool-name { display: none; }
  .pc-sidebar-section-label { display: none; }
  .pc-topbar { height: 48px; padding: 0 10px; gap: 8px; }
  .pc-brand-text { display: none; }
  .pc-canvas-frame { inset: 8px; border-radius: 12px; }
  .pc-swatch { width: 20px; height: 20px; }
  .pc-save-btn span { display: none; }
  .pc-save-btn { padding: 7px 10px; }
}
`;

/* ═══════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════ */
const DrawingCanvas = ({ isOpen, onClose }) => {
  const canvasRef = useRef(null);
  const fabricRef = useRef(null);
  const containerRef = useRef(null);
  const historyRef = useRef([]);
  const historyIndexRef = useRef(-1);
  const isDrawingShapeRef = useRef(false);
  const shapeStartRef = useRef(null);
  const activeShapeRef = useRef(null);
  const skipHistoryRef = useRef(false);
  const rainbowHueRef = useRef(0);

  const [activeTool, setActiveTool] = useState('pencil');
  const [activeColor, setActiveColor] = useState('#1e1e2e');
  const [brushSize, setBrushSize] = useState(5);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [showStickers, setShowStickers] = useState(false);
  const [showBgPicker, setShowBgPicker] = useState(false);
  const [canvasBg, setCanvasBg] = useState('#ffffff');
  const [fillShape, setFillShape] = useState(false);

  /* ─── Init ─── */
  useEffect(() => {
    if (!isOpen || !canvasRef.current) return;
    const initCanvas = async () => {
      await new Promise(r => setTimeout(r, 150));
      const container = containerRef.current;
      if (!container) return;

      const canvas = new fabric.Canvas(canvasRef.current, {
        width: container.clientWidth,
        height: container.clientHeight,
        backgroundColor: canvasBg,
        isDrawingMode: true,
        selection: false,
      });

      const brush = new fabric.PencilBrush(canvas);
      brush.color = activeColor;
      brush.width = brushSize;
      brush.cap = 'round';
      brush.join = 'round';
      canvas.freeDrawingBrush = brush;

      fabricRef.current = canvas;
      saveHistory(canvas);

      canvas.on('path:created', () => saveHistory(canvas));
      canvas.on('object:added', (e) => {
        if (e.target && e.target.type !== 'path' && !skipHistoryRef.current) saveHistory(canvas);
      });

      const handleResize = () => {
        if (!container) return;
        canvas.setDimensions({ width: container.clientWidth, height: container.clientHeight });
        canvas.renderAll();
      };
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    };
    initCanvas();
    return () => {
      if (fabricRef.current) { fabricRef.current.dispose(); fabricRef.current = null; }
      historyRef.current = [];
      historyIndexRef.current = -1;
    };
  }, [isOpen]);

  /* ─── Brush config ─── */
  useEffect(() => {
    const c = fabricRef.current;
    if (!c) return;

    if (activeTool === 'pencil' || activeTool === 'marker') {
      c.isDrawingMode = true;
      c.freeDrawingBrush = new fabric.PencilBrush(c);
      c.freeDrawingBrush.color = activeTool === 'marker' ? activeColor + '77' : activeColor;
      c.freeDrawingBrush.width = activeTool === 'marker' ? brushSize * 3 : brushSize;
      c.freeDrawingBrush.cap = 'round';
      c.freeDrawingBrush.join = 'round';
    } else if (activeTool === 'rainbow') {
      c.isDrawingMode = true;
      c.freeDrawingBrush = new fabric.PencilBrush(c);
      c.freeDrawingBrush.width = brushSize * 2;
      c.freeDrawingBrush.cap = 'round';
      c.freeDrawingBrush.join = 'round';
      c.freeDrawingBrush.color = `hsl(${rainbowHueRef.current % 360}, 85%, 55%)`;
    } else if (activeTool === 'spray') {
      c.isDrawingMode = true;
      c.freeDrawingBrush = new fabric.SprayBrush(c);
      c.freeDrawingBrush.color = activeColor;
      c.freeDrawingBrush.width = brushSize * 5;
      c.freeDrawingBrush.density = 22;
      c.freeDrawingBrush.dotWidth = 2;
    } else if (activeTool === 'eraser') {
      c.isDrawingMode = true;
      c.freeDrawingBrush = new fabric.PencilBrush(c);
      c.freeDrawingBrush.color = canvasBg;
      c.freeDrawingBrush.width = brushSize * 4;
      c.freeDrawingBrush.cap = 'round';
      c.freeDrawingBrush.join = 'round';
    } else {
      c.isDrawingMode = false;
    }
  }, [activeTool, activeColor, brushSize, canvasBg]);

  /* ─── Rainbow cycling ─── */
  useEffect(() => {
    const c = fabricRef.current;
    if (!c || activeTool !== 'rainbow') return;
    const fn = () => {
      rainbowHueRef.current = (rainbowHueRef.current + 3) % 360;
      if (c.freeDrawingBrush) c.freeDrawingBrush.color = `hsl(${rainbowHueRef.current}, 85%, 55%)`;
    };
    c.on('mouse:move', fn);
    return () => c.off('mouse:move', fn);
  }, [activeTool]);

  /* ─── Shapes ─── */
  useEffect(() => {
    const c = fabricRef.current;
    if (!c) return;
    const isShape = ['circle', 'rect', 'triangle', 'star', 'heart', 'line'].includes(activeTool);

    const onDown = (opt) => {
      if (!isShape) return;
      isDrawingShapeRef.current = true;
      const p = c.getScenePoint(opt.e);
      shapeStartRef.current = { x: p.x, y: p.y };

      const props = { fill: fillShape ? activeColor : 'transparent', stroke: activeColor, strokeWidth: brushSize, selectable: false, evented: false };
      let s;
      if (activeTool === 'circle') s = new fabric.Circle({ left: p.x, top: p.y, radius: 1, originX: 'center', originY: 'center', ...props });
      else if (activeTool === 'rect') s = new fabric.Rect({ left: p.x, top: p.y, width: 1, height: 1, rx: 4, ry: 4, ...props });
      else if (activeTool === 'triangle') s = new fabric.Triangle({ left: p.x, top: p.y, width: 1, height: 1, ...props });
      else if (activeTool === 'line') s = new fabric.Line([p.x, p.y, p.x, p.y], { ...props, fill: undefined });
      else if (activeTool === 'star') s = mkStar(p.x, p.y, 1, props);
      else if (activeTool === 'heart') s = mkHeart(p.x, p.y, 1, props);
      if (s) { skipHistoryRef.current = true; c.add(s); skipHistoryRef.current = false; activeShapeRef.current = s; }
    };
    const onMove = (opt) => {
      if (!isDrawingShapeRef.current || !activeShapeRef.current) return;
      const p = c.getScenePoint(opt.e), st = shapeStartRef.current;
      const dx = p.x - st.x, dy = p.y - st.y;
      if (activeTool === 'circle') activeShapeRef.current.set({ radius: Math.max(1, Math.sqrt(dx*dx+dy*dy)/2) });
      else if (activeTool === 'line') activeShapeRef.current.set({ x2: p.x, y2: p.y });
      else if (activeTool === 'star' || activeTool === 'heart') {
        const sz = Math.max(10, Math.max(Math.abs(dx), Math.abs(dy)));
        c.remove(activeShapeRef.current);
        const pr = { fill: fillShape ? activeColor : 'transparent', stroke: activeColor, strokeWidth: brushSize, selectable: false, evented: false };
        const ns = activeTool === 'star' ? mkStar(st.x, st.y, sz, pr) : mkHeart(st.x, st.y, sz, pr);
        skipHistoryRef.current = true; c.add(ns); skipHistoryRef.current = false; activeShapeRef.current = ns;
      } else {
        activeShapeRef.current.set({ width: Math.abs(dx), height: Math.abs(dy), left: Math.min(st.x, p.x), top: Math.min(st.y, p.y) });
      }
      c.renderAll();
    };
    const onUp = () => { if (!isDrawingShapeRef.current) return; isDrawingShapeRef.current = false; activeShapeRef.current = null; saveHistory(c); };

    c.on('mouse:down', onDown); c.on('mouse:move', onMove); c.on('mouse:up', onUp);
    return () => { c.off('mouse:down', onDown); c.off('mouse:move', onMove); c.off('mouse:up', onUp); };
  }, [activeTool, activeColor, brushSize, fillShape]);

  function mkStar(cx, cy, sz, pr) {
    const pts = [];
    for (let i = 0; i < 10; i++) { const r = i % 2 === 0 ? sz : sz * 0.4, a = (Math.PI / 5) * i - Math.PI / 2; pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }); }
    return new fabric.Polygon(pts, { ...pr });
  }
  function mkHeart(cx, cy, sz, pr) {
    const s = sz / 50;
    return new fabric.Path(`M ${cx} ${cy+15*s} C ${cx} ${cy+12*s},${cx-12*s} ${cy-10*s},${cx-25*s} ${cy-10*s} C ${cx-40*s} ${cy-10*s},${cx-40*s} ${cy+12*s},${cx-40*s} ${cy+12*s} C ${cx-40*s} ${cy+25*s},${cx-20*s} ${cy+38*s},${cx} ${cy+50*s} C ${cx+20*s} ${cy+38*s},${cx+40*s} ${cy+25*s},${cx+40*s} ${cy+12*s} C ${cx+40*s} ${cy+12*s},${cx+40*s} ${cy-10*s},${cx+25*s} ${cy-10*s} C ${cx+12*s} ${cy-10*s},${cx} ${cy+12*s},${cx} ${cy+15*s} Z`, { ...pr });
  }

  const saveHistory = useCallback((c) => {
    if (!c) return;
    historyRef.current = historyRef.current.slice(0, historyIndexRef.current + 1);
    historyRef.current.push(JSON.stringify(c.toJSON()));
    historyIndexRef.current = historyRef.current.length - 1;
    setCanUndo(historyIndexRef.current > 0);
    setCanRedo(false);
  }, []);

  const handleUndo = useCallback(() => {
    const c = fabricRef.current; if (!c || historyIndexRef.current <= 0) return;
    historyIndexRef.current -= 1;
    c.loadFromJSON(JSON.parse(historyRef.current[historyIndexRef.current])).then(() => { c.renderAll(); setCanUndo(historyIndexRef.current > 0); setCanRedo(historyIndexRef.current < historyRef.current.length - 1); });
  }, []);
  const handleRedo = useCallback(() => {
    const c = fabricRef.current; if (!c || historyIndexRef.current >= historyRef.current.length - 1) return;
    historyIndexRef.current += 1;
    c.loadFromJSON(JSON.parse(historyRef.current[historyIndexRef.current])).then(() => { c.renderAll(); setCanUndo(historyIndexRef.current > 0); setCanRedo(historyIndexRef.current < historyRef.current.length - 1); });
  }, []);

  const handleClear = useCallback(() => {
    const c = fabricRef.current; if (!c) return;
    c.clear(); c.backgroundColor = canvasBg; c.renderAll(); saveHistory(c);
  }, [saveHistory, canvasBg]);

  const handleDownload = useCallback(() => {
    const c = fabricRef.current; if (!c) return;
    const a = document.createElement('a');
    a.download = `my-artwork-${Date.now()}.png`;
    a.href = c.toDataURL({ format: 'png', quality: 1 });
    a.click();
  }, []);

  const handleAddText = useCallback(() => {
    const c = fabricRef.current; if (!c) return;
    c.add(new fabric.IText('Hello! ✨', { left: c.width / 2 - 60, top: c.height / 2 - 20, fontFamily: "'Comic Sans MS', cursive", fontSize: 36, fill: activeColor, fontWeight: 'bold' }));
    c.isDrawingMode = false;
  }, [activeColor]);

  const handleAddSticker = useCallback((emoji) => {
    const c = fabricRef.current; if (!c) return;
    c.add(new fabric.IText(emoji, { left: 80 + Math.random() * (c.width - 160), top: 60 + Math.random() * (c.height - 120), fontSize: 60 }));
    setShowStickers(false);
  }, []);

  const handleChangeBg = useCallback((bg) => {
    const c = fabricRef.current; if (!c) return;
    setCanvasBg(bg); c.backgroundColor = bg;
    if (activeTool === 'eraser' && c.freeDrawingBrush) c.freeDrawingBrush.color = bg;
    c.renderAll(); saveHistory(c); setShowBgPicker(false);
  }, [activeTool, saveHistory]);

  /* ─── Keys ─── */
  useEffect(() => {
    if (!isOpen) return;
    const fn = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); e.shiftKey ? handleRedo() : handleUndo(); }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [isOpen, handleUndo, handleRedo, onClose]);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  /* ─── Tool config ─── */
  const sideTools = [
    { section: 'Draw', items: [
      { id: 'pencil', icon: 'pencil', label: 'Pencil' },
      { id: 'marker', icon: 'marker', label: 'Marker' },
      { id: 'rainbow', icon: 'rainbow', label: 'Rainbow' },
      { id: 'spray', icon: 'spray', label: 'Spray' },
      { id: 'eraser', icon: 'eraser', label: 'Eraser' },
    ]},
    { section: 'Shapes', items: [
      { id: 'circle', icon: 'circle', label: 'Circle' },
      { id: 'rect', icon: 'rect', label: 'Rect' },
      { id: 'triangle', icon: 'triangle', label: 'Triangle' },
      { id: 'line', icon: 'line', label: 'Line' },
      { id: 'star', icon: 'star', label: 'Star' },
      { id: 'heart', icon: 'heart', label: 'Heart' },
    ]},
    { section: 'Add', items: [
      { id: 'text', icon: 'text', label: 'Text', action: handleAddText },
      { id: 'sticker', icon: 'sticker', label: 'Stickers', action: () => { setShowStickers(v => !v); setShowBgPicker(false); } },
      { id: 'bg', icon: 'background', label: 'Canvas', action: () => { setShowBgPicker(v => !v); setShowStickers(false); } },
    ]},
  ];

  const isShapeTool = ['circle', 'rect', 'triangle', 'star', 'heart'].includes(activeTool);

  if (!isOpen) return null;

  return createPortal(
    <>
      <style>{premiumCSS}</style>
      <div className="premium-canvas-root">
        {/* ═══ LEFT SIDEBAR ═══ */}
        <div className="pc-sidebar">
          {sideTools.map((group, gi) => (
            <React.Fragment key={group.section}>
              {gi > 0 && <div className="pc-sidebar-divider" />}
              <div className="pc-sidebar-section-label">{group.section}</div>
              {group.items.map((tool) => (
                <button
                  key={tool.id}
                  className={`pc-tool-btn ${activeTool === tool.id ? 'active' : ''}`}
                  onClick={() => {
                    if (tool.action) { tool.action(); }
                    else { setActiveTool(tool.id); setShowStickers(false); setShowBgPicker(false); }
                  }}
                  title={tool.label}
                >
                  {ToolIcons[tool.icon]}
                  <span className="pc-tool-name">{tool.label}</span>
                </button>
              ))}
            </React.Fragment>
          ))}

          {/* Fill toggle */}
          {isShapeTool && (
            <>
              <div className="pc-sidebar-divider" />
              <button
                className={`pc-fill-toggle ${fillShape ? 'active' : ''}`}
                onClick={() => setFillShape(f => !f)}
                title={fillShape ? 'Filled' : 'Outline'}
              >
                {ToolIcons.fill}
                <span className="pc-tool-name">{fillShape ? 'Filled' : 'Outline'}</span>
              </button>
            </>
          )}
        </div>

        {/* ═══ MAIN CONTENT ═══ */}
        <div className="pc-main">
          {/* ── Top Bar ── */}
          <div className="pc-topbar">
            <div className="pc-topbar-brand">
              <div className="pc-brand-icon">🎨</div>
              <div className="pc-brand-text">
                <div className="pc-brand-title">Creative Canvas</div>
                <div className="pc-brand-sub">by LittleKG</div>
              </div>
            </div>

            {/* Colors */}
            <div className="pc-topbar-center">
              {COLORS.map(({ c, n }) => (
                <button
                  key={c}
                  className={`pc-swatch ${activeColor === c ? 'active' : ''}`}
                  style={{ backgroundColor: c, '--sw-glow': c + '40', border: c === '#ffffff' ? '2px solid rgba(255,255,255,0.2)' : undefined }}
                  onClick={() => { setActiveColor(c); if (activeTool === 'eraser') setActiveTool('pencil'); }}
                  title={n}
                />
              ))}

              <div className="pc-topbar-sep" />

              {/* Sizes */}
              {BRUSH_SIZES.map((s) => (
                <button
                  key={s}
                  className={`pc-size-btn ${brushSize === s ? 'active' : ''}`}
                  onClick={() => setBrushSize(s)}
                  title={`Size ${s}`}
                >
                  <div className="pc-size-dot" style={{ width: Math.min(s * 0.7, 18), height: Math.min(s * 0.7, 18), backgroundColor: activeColor }} />
                </button>
              ))}
            </div>

            {/* Actions */}
            <div className="pc-topbar-actions">
              <button className="pc-action-btn" onClick={handleUndo} disabled={!canUndo} title="Undo (Ctrl+Z)">{ToolIcons.undo}</button>
              <button className="pc-action-btn" onClick={handleRedo} disabled={!canRedo} title="Redo">{ToolIcons.redo}</button>
              <button className="pc-action-btn danger" onClick={handleClear} title="Clear">{ToolIcons.trash}</button>

              <div className="pc-topbar-sep" />

              <button className="pc-save-btn" onClick={handleDownload}>
                {ToolIcons.download}
                <span>Save</span>
              </button>
              <button className="pc-close-btn" onClick={onClose} title="Close (Esc)">
                {ToolIcons.close}
              </button>
            </div>
          </div>

          {/* ── Canvas ── */}
          <div className="pc-canvas-area">
            <div className="pc-canvas-frame" ref={containerRef}>
              <canvas ref={canvasRef} />
              <div className="pc-watermark">
                <div className="pc-watermark-dot" />
                <span className="pc-watermark-text">LittleKG Creative Lab</span>
              </div>
            </div>

            {/* Sticker popup */}
            {showStickers && (
              <div className="pc-popup-overlay" onClick={(e) => { if (e.target === e.currentTarget) setShowStickers(false); }}>
                <div className="pc-popup">
                  <div className="pc-popup-header">
                    <div className="pc-popup-title">😊 Stickers</div>
                    <button className="pc-popup-close" onClick={() => setShowStickers(false)}>✕</button>
                  </div>
                  <div className="pc-sticker-grid">
                    {STICKERS.map((e, i) => (
                      <button key={i} className="pc-sticker-btn" onClick={() => handleAddSticker(e)}>{e}</button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Background popup */}
            {showBgPicker && (
              <div className="pc-popup-overlay" onClick={(e) => { if (e.target === e.currentTarget) setShowBgPicker(false); }}>
                <div className="pc-popup">
                  <div className="pc-popup-header">
                    <div className="pc-popup-title">🖼️ Canvas Background</div>
                    <button className="pc-popup-close" onClick={() => setShowBgPicker(false)}>✕</button>
                  </div>
                  <div className="pc-bg-grid">
                    {BG_OPTIONS.map((opt) => (
                      <button key={opt.id} className={`pc-bg-btn ${canvasBg === opt.bg ? 'active' : ''}`} onClick={() => handleChangeBg(opt.bg)}>
                        <div className="pc-bg-btn-preview" style={{ backgroundColor: opt.bg }} />
                        <span className="pc-bg-btn-name">{opt.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>,
    document.body
  );
};

export default DrawingCanvas;
