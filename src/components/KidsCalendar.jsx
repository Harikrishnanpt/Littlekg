import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sun, X, Calendar, Sparkles, BookOpen, Palette, Music, Calculator, Microscope, Gamepad2, BookOpenText, Star, PartyPopper, GraduationCap, Trophy } from 'lucide-react';

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/* ═══ Month color themes ═══ */
const MONTH_THEMES = {
  0:  { gradient: 'from-sky-400 to-blue-500', light: 'bg-sky-50', dot: '#38bdf8' },
  1:  { gradient: 'from-pink-400 to-rose-500', light: 'bg-pink-50', dot: '#f472b6' },
  2:  { gradient: 'from-emerald-400 to-green-500', light: 'bg-emerald-50', dot: '#34d399' },
  3:  { gradient: 'from-yellow-400 to-amber-500', light: 'bg-yellow-50', dot: '#fbbf24' },
  4:  { gradient: 'from-purple-400 to-violet-500', light: 'bg-purple-50', dot: '#a78bfa' },
  5:  { gradient: 'from-orange-400 to-red-500', light: 'bg-orange-50', dot: '#fb923c' },
  6:  { gradient: 'from-cyan-400 to-teal-500', light: 'bg-cyan-50', dot: '#22d3ee' },
  7:  { gradient: 'from-amber-400 to-orange-500', light: 'bg-amber-50', dot: '#f59e0b' },
  8:  { gradient: 'from-lime-400 to-green-500', light: 'bg-lime-50', dot: '#a3e635' },
  9:  { gradient: 'from-orange-500 to-red-600', light: 'bg-orange-50', dot: '#f97316' },
  10: { gradient: 'from-amber-500 to-yellow-600', light: 'bg-amber-50', dot: '#d97706' },
  11: { gradient: 'from-red-500 to-rose-600', light: 'bg-red-50', dot: '#ef4444' },
};

/* ═══ Holidays ═══ */
const HOLIDAYS = {
  1:  { 1: { name: "New Year's Day", color: "bg-blue-500" }, 26: { name: "Republic Day", color: "bg-orange-500" } },
  3:  { 8: { name: "Holi Festival", color: "bg-pink-500" } },
  4:  { 15: { name: "Vishu", color: "bg-yellow-500" } },
  8:  { 15: { name: "Independence Day", color: "bg-orange-500" }, 25: { name: "Onam", color: "bg-pink-500" } },
  9:  { 5: { name: "Teachers' Day", color: "bg-blue-500" } },
  10: { 2: { name: "Gandhi Jayanti", color: "bg-slate-500" }, 31: { name: "Halloween", color: "bg-purple-500" } },
  11: { 12: { name: "Diwali", color: "bg-amber-500" }, 14: { name: "Children's Day", color: "bg-rose-500" } },
  12: { 25: { name: "Christmas", color: "bg-red-500" } },
};

/* ═══ Learning activities by day-of-week ═══ */
const DAILY_ACTIVITIES = {
  0: { label: 'Free Play', icon: Gamepad2, color: 'text-rose-500', bg: 'bg-rose-50', dot: '#f43f5e' },
  1: { label: 'Alphabet', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50', dot: '#3b82f6' },
  2: { label: 'Numbers', icon: Calculator, color: 'text-emerald-500', bg: 'bg-emerald-50', dot: '#10b981' },
  3: { label: 'Art Class', icon: Palette, color: 'text-purple-500', bg: 'bg-purple-50', dot: '#8b5cf6' },
  4: { label: 'Science', icon: Microscope, color: 'text-amber-500', bg: 'bg-amber-50', dot: '#f59e0b' },
  5: { label: 'Stories', icon: BookOpenText, color: 'text-pink-500', bg: 'bg-pink-50', dot: '#ec4899' },
  6: { label: 'Music', icon: Music, color: 'text-teal-500', bg: 'bg-teal-50', dot: '#14b8a6' },
};

/* ═══ Special events on specific dates ═══ */
const SPECIAL_EVENTS = {
  1:  { 10: { label: 'Show & Tell', color: 'bg-indigo-500' }, 20: { label: 'Science Fair', color: 'bg-green-500' } },
  2:  { 14: { label: 'Friendship Day', color: 'bg-pink-500' } },
  3:  { 5: { label: 'Spelling Bee', color: 'bg-yellow-500' }, 22: { label: 'Earth Day', color: 'bg-green-500' } },
  4:  { 8: { label: 'Sports Day', color: 'bg-orange-500' } },
  5:  { 1: { label: 'Dance Show', color: 'bg-purple-500' }, 18: { label: 'Reading Day', color: 'bg-blue-500' } },
  6:  { 10: { label: 'Art Exhibition', color: 'bg-rose-500' } },
  7:  { 5: { label: 'Puppet Show', color: 'bg-violet-500' } },
  8:  { 1: { label: 'New Term', color: 'bg-blue-500' }, 15: { label: 'Talent Day', color: 'bg-amber-500' } },
  9:  { 10: { label: 'Book Fair', color: 'bg-cyan-500' } },
  10: { 5: { label: 'Science Day', color: 'bg-indigo-500' }, 20: { label: 'Quiz Day', color: 'bg-purple-500' } },
  11: { 10: { label: 'Music Day', color: 'bg-teal-500' }, 20: { label: 'Class Party', color: 'bg-pink-500' } },
  12: { 15: { label: 'Winter Show', color: 'bg-sky-500' }, 20: { label: 'Holidays Begin', color: 'bg-red-500' } },
};

const KidsCalendar = () => {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [direction, setDirection] = useState(0);
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [showYearPicker, setShowYearPicker] = useState(false);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const theme = MONTH_THEMES[month];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const yearRange = useMemo(() => {
    const years = [];
    for (let y = today.getFullYear() - 5; y <= today.getFullYear() + 5; y++) years.push(y);
    return years;
  }, []);

  const nav = (dir) => {
    setDirection(dir);
    setCurrentDate(new Date(year, month + dir, 1));
    setSelectedDate(null);
  };

  const selectMonth = (m) => { setDirection(m > month ? 1 : -1); setCurrentDate(new Date(year, m, 1)); setSelectedDate(null); setShowMonthPicker(false); };
  const selectYear = (y) => { setDirection(y > year ? 1 : -1); setCurrentDate(new Date(y, month, 1)); setSelectedDate(null); setShowYearPicker(false); };
  const goToday = () => { setDirection(0); setCurrentDate(new Date()); setSelectedDate(today.getDate()); };

  const getHoliday = (d) => HOLIDAYS[month + 1]?.[d];
  const getEvent = (d) => SPECIAL_EVENTS[month + 1]?.[d];
  const getActivity = (d) => DAILY_ACTIVITIES[new Date(year, month, d).getDay()];

  const renderCells = () => {
    const cells = [];

    // Previous month trailing days
    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = 0; i < firstDayOfMonth; i++) {
      const d = prevMonthDays - firstDayOfMonth + 1 + i;
      cells.push(
        <div key={`p-${i}`} className="flex items-center justify-center rounded-xl text-slate-300 font-bold text-sm select-none">
          {d}
        </div>
      );
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const holiday = getHoliday(day);
      const event = getEvent(day);
      const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
      const isSelected = selectedDate === day;
      const dow = new Date(year, month, day).getDay();
      const isWeekend = dow === 0 || dow === 6;
      const activity = DAILY_ACTIVITIES[dow];

      cells.push(
        <button
          key={day}
          onClick={() => setSelectedDate(isSelected ? null : day)}
          className={`
            relative w-full h-full rounded-xl flex flex-col items-center justify-center transition-all duration-200 border group outline-none
            ${isSelected
              ? `bg-gradient-to-br ${theme.gradient} text-white border-transparent shadow-lg`
              : isToday
                ? 'bg-amber-50 border-amber-300 shadow-sm'
                : holiday
                  ? 'bg-white border-slate-200 shadow-sm'
                  : 'bg-white/80 border-slate-100 hover:border-slate-300 hover:bg-white hover:shadow-sm'
            }
          `}
        >
          {/* Today top bar */}
          {isToday && !isSelected && (
            <div className="absolute top-0 left-2 right-2 h-[3px] bg-gradient-to-r from-amber-400 to-orange-400 rounded-b-full" />
          )}

          {/* Day number */}
          <span className={`
            text-base md:text-xl lg:text-2xl font-extrabold leading-none
            ${isSelected ? 'text-white' : isToday ? 'text-amber-600' : isWeekend ? 'text-indigo-400' : 'text-slate-700'}
          `}>
            {day}
          </span>

          {/* Activity indicator dot */}
          {!isSelected && (
            <div className="flex items-center gap-0.5 mt-1">
              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activity.dot }} />
              {holiday && <div className={`w-1.5 h-1.5 rounded-full ${holiday.color}`} />}
              {event && !holiday && <div className={`w-1.5 h-1.5 rounded-full ${event.color}`} />}
            </div>
          )}

          {/* Holiday / Event label on hover - shown inside cell, no overflow */}
          {(holiday || event) && !isSelected && (
            <div className="absolute bottom-1 left-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
              <span className={`block text-[7px] md:text-[8px] font-bold text-center truncate px-0.5 ${holiday ? 'text-slate-500' : 'text-violet-500'}`}>
                {holiday?.name || event?.label}
              </span>
            </div>
          )}
        </button>
      );
    }

    // Next month leading days
    const totalCells = cells.length;
    const remaining = 42 - totalCells;
    for (let i = 1; i <= remaining; i++) {
      cells.push(
        <div key={`n-${i}`} className="flex items-center justify-center rounded-xl text-slate-300 font-bold text-sm select-none">
          {i}
        </div>
      );
    }

    return cells;
  };

  return (
    <div className={`w-full h-full relative rounded-[2.5rem] flex flex-col overflow-hidden ${theme.light} transition-colors duration-500`}>

      {/* Background subtle gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br ${theme.gradient} rounded-full opacity-[0.07] blur-3xl`} />
        <div className={`absolute -bottom-24 -left-24 w-64 h-64 bg-gradient-to-br ${theme.gradient} rounded-full opacity-[0.05] blur-3xl`} />
      </div>

      {/* ═══ MAIN CONTAINER ═══ */}
      <div className="relative z-10 w-full h-full flex flex-col bg-white/40 backdrop-blur-2xl rounded-[2.5rem] border border-white/50 shadow-[0_4px_24px_rgba(0,0,0,0.03)] p-4 md:p-6 lg:p-8">

        {/* ═══ HEADER ═══ */}
        <div className="flex items-center justify-between mb-4 md:mb-5 shrink-0">
          {/* Prev */}
          <button
            onClick={() => nav(-1)}
            className="w-10 h-10 md:w-12 md:h-12 bg-white hover:bg-slate-50 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-700 shadow-sm border border-slate-200 transition-all active:scale-95"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
          </button>

          {/* Center: Month + Year */}
          <div className="flex flex-col items-center relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`${year}-${month}`}
                initial={{ opacity: 0, y: direction * 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -direction * 12 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center"
              >
                {/* Month selector */}
                <button
                  onClick={() => { setShowMonthPicker(v => !v); setShowYearPicker(false); }}
                  className={`text-2xl md:text-4xl lg:text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r ${theme.gradient} hover:opacity-80 transition-opacity inline-flex items-center gap-1.5`}
                >
                  {MONTHS[month]}
                  <ChevronRight size={16} className={`text-slate-400 transition-transform duration-200 ${showMonthPicker ? 'rotate-90' : ''}`} />
                </button>

                {/* Year selector */}
                <button
                  onClick={() => { setShowYearPicker(v => !v); setShowMonthPicker(false); }}
                  className={`mt-1 text-xs md:text-sm font-extrabold text-white bg-gradient-to-r ${theme.gradient} px-4 py-0.5 rounded-full shadow-sm hover:shadow-md transition-all inline-flex items-center gap-1 tracking-wider`}
                >
                  {year}
                  <ChevronRight size={10} className={`transition-transform duration-200 ${showYearPicker ? 'rotate-90' : ''}`} />
                </button>
              </motion.div>
            </AnimatePresence>

            {/* ── Month Picker ── */}
            <AnimatePresence>
              {showMonthPicker && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowMonthPicker(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full mt-2 z-50 bg-white rounded-2xl shadow-xl shadow-black/10 border border-slate-200 p-3 w-[280px] md:w-[320px]"
                  >
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Select Month</span>
                      <button onClick={() => setShowMonthPicker(false)} className="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-400 transition-colors">
                        <X size={12} />
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {MONTHS_SHORT.map((m, i) => (
                        <button
                          key={m}
                          onClick={() => selectMonth(i)}
                          className={`
                            py-2.5 rounded-xl text-xs font-bold transition-all
                            ${i === month
                              ? `bg-gradient-to-br ${MONTH_THEMES[i].gradient} text-white shadow-md`
                              : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:shadow-sm'
                            }
                          `}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* ── Year Picker ── */}
            <AnimatePresence>
              {showYearPicker && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowYearPicker(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full mt-2 z-50 bg-white rounded-2xl shadow-xl shadow-black/10 border border-slate-200 p-3 w-[260px]"
                  >
                    <div className="flex items-center justify-between mb-2 px-1">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Select Year</span>
                      <button onClick={() => setShowYearPicker(false)} className="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-400 transition-colors">
                        <X size={12} />
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {yearRange.map((y) => (
                        <button
                          key={y}
                          onClick={() => selectYear(y)}
                          className={`
                            py-2.5 rounded-xl text-xs font-bold transition-all
                            ${y === year
                              ? `bg-gradient-to-br ${theme.gradient} text-white shadow-md`
                              : y === today.getFullYear()
                                ? 'bg-amber-50 text-amber-600 hover:bg-amber-100'
                                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:shadow-sm'
                            }
                          `}
                        >
                          {y}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Today + Next */}
          <div className="flex items-center gap-2">
            <button
              onClick={goToday}
              className={`hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r ${theme.gradient} text-white shadow-sm hover:shadow-md transition-all active:scale-95`}
            >
              <Sun size={12} /> Today
            </button>
            <button
              onClick={() => nav(1)}
              className="w-10 h-10 md:w-12 md:h-12 bg-white hover:bg-slate-50 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-700 shadow-sm border border-slate-200 transition-all active:scale-95"
            >
              <ChevronRight size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* ═══ DAY HEADERS ═══ */}
        <div className="grid grid-cols-7 gap-1 md:gap-2 mb-1.5 md:mb-2 shrink-0">
          {DAYS.map((day, i) => {
            const Act = DAILY_ACTIVITIES[i].icon;
            return (
              <div key={day} className="flex flex-col items-center gap-0.5">
                <span className={`text-[9px] md:text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-lg ${
                  i === 0 || i === 6 ? 'text-indigo-400' : 'text-slate-400'
                }`}>
                  {day}
                </span>
                <Act size={10} className={`${DAILY_ACTIVITIES[i].color} opacity-50 hidden md:block`} />
              </div>
            );
          })}
        </div>

        {/* ═══ CALENDAR GRID ═══ */}
        <div className="flex-1 w-full overflow-hidden min-h-0">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`${year}-${month}`}
              initial={{ opacity: 0, x: direction * 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 20 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-7 grid-rows-6 gap-1 md:gap-2 h-full w-full"
            >
              {renderCells()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ═══ ACTIVITY LEGEND ═══ */}
        <div className="mt-2 md:mt-3 flex items-center gap-1.5 md:gap-2 overflow-x-auto shrink-0" style={{ scrollbarWidth: 'none' }}>
          <span className="text-[8px] md:text-[9px] font-extrabold uppercase tracking-widest text-slate-400 shrink-0">Weekly</span>
          {Object.values(DAILY_ACTIVITIES).map((act, i) => {
            const Icon = act.icon;
            return (
              <div key={i} className={`flex items-center gap-1 px-2 py-0.5 rounded-lg ${act.bg} shrink-0`}>
                <Icon size={10} className={act.color} />
                <span className={`text-[8px] md:text-[9px] font-bold ${act.color}`}>{act.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ═══ SELECTED DAY PANEL ═══ */}
      <AnimatePresence>
        {selectedDate && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="absolute bottom-3 md:bottom-5 left-1/2 -translate-x-1/2 z-50 bg-white backdrop-blur-2xl p-4 md:p-5 rounded-2xl shadow-xl shadow-black/10 border border-slate-200 flex items-center gap-4 max-w-sm w-[90%]"
          >
            {/* Date block */}
            <div className={`w-16 h-16 md:w-20 md:h-20 rounded-xl bg-gradient-to-br ${theme.gradient} flex flex-col items-center justify-center text-white shrink-0 shadow-md`}>
              <span className="text-[9px] font-extrabold uppercase tracking-wider opacity-75">
                {DAYS[new Date(year, month, selectedDate).getDay()]}
              </span>
              <span className="text-2xl md:text-3xl font-black leading-none">{selectedDate}</span>
              <span className="text-[8px] font-bold opacity-60">{MONTHS_SHORT[month]}</span>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              {getHoliday(selectedDate) ? (
                <>
                  <div className="flex items-center gap-1.5 mb-1">
                    <PartyPopper size={14} className="text-amber-500 shrink-0" />
                    <h3 className="text-base md:text-lg font-black text-slate-800 truncate">{getHoliday(selectedDate).name}</h3>
                  </div>
                  <p className="text-slate-500 font-semibold text-xs leading-snug">Holiday — No classes today! Time to celebrate and have fun.</p>
                </>
              ) : (
                <>
                  {getEvent(selectedDate) && (
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Trophy size={12} className="text-violet-500 shrink-0" />
                      <span className="text-[10px] font-bold text-violet-600 bg-violet-50 px-2 py-0.5 rounded-md truncate">{getEvent(selectedDate).label}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 mb-1">
                    {(() => { const Icon = getActivity(selectedDate).icon; return <Icon size={14} className={`${getActivity(selectedDate).color} shrink-0`} />; })()}
                    <h3 className="text-base font-black text-slate-800">{getActivity(selectedDate).label}</h3>
                  </div>
                  <p className="text-slate-500 font-semibold text-xs leading-snug">
                    Today's focus: <span className={getActivity(selectedDate).color}>{(() => {
                      const labels = { 0: 'Free play & creative time', 1: 'Letters, phonics & reading', 2: 'Counting, math & puzzles', 3: 'Drawing, colors & crafts', 4: 'Explore, discover & experiment', 5: 'Reading tales & comprehension', 6: 'Songs, rhymes & instruments' };
                      return labels[new Date(year, month, selectedDate).getDay()];
                    })()}</span>
                  </p>
                </>
              )}
            </div>

            <button
              onClick={() => setSelectedDate(null)}
              className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-400 transition-colors"
            >
              <X size={12} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default KidsCalendar;
