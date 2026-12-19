import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { User as UserIcon, LogOut, LayoutDashboard, PanelLeftClose, PanelLeft } from 'lucide-react';

const Navbar = () => {
    const { user, logout, mustChangePassword } = useAuth();
    const { isSidebarMode, toggleSidebarMode } = useTheme();
    const { language, setLanguage, t } = useLanguage();
    const navigate = useNavigate();
    const location = useLocation();
    const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
    const [isSyllabusOpen, setIsSyllabusOpen] = React.useState(false);

    const studentLinks = [
        { label: 'Interactive', to: '/interactive', icon: 'auto_awesome', color: '#7C4DFF', bg: '#EDE7F6' },
        { label: 'Progress', to: '/progress', icon: 'trending_up', color: '#00BFA5', bg: '#E0F2F1' },
        { label: 'Badges', to: '/badges', icon: 'military_tech', color: '#FF6D00', bg: '#FFF3E0' },
        { label: 'Smart Sheets', to: '/smart-sheets', icon: 'description', color: '#EC407A', bg: '#FCE4EC' },
    ];

    const subjects = [
        { name: 'Letters', icon: 'abc', color: 'text-orange-500' },
        { name: 'Numbers', icon: 'calculate', color: 'text-blue-500' },
        { name: 'Shapes', icon: 'grid_view', color: 'text-purple-500' },
        { name: 'Colors', icon: 'palette', color: 'text-pink-500' },
        { name: 'Logic', icon: 'psychology', color: 'text-green-500' },
        { name: 'Calendar', icon: 'calendar_month', color: 'text-cyan-500' },
    ];

    return (
        <>
            {/* Top Bar - Kids-friendly design */}
            <nav
                className="fixed top-0 w-full z-50 glass-nav transition-all duration-300 flex justify-between items-center px-6 py-3 font-body"
                style={{
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,251,245,0.88) 100%)',
                    borderBottom: '2px dashed rgba(255,152,0,0.25)',
                    boxShadow: '0 6px 20px -8px rgba(255,152,0,0.15)',
                }}
            >
                <div className="flex items-center gap-6">
                    <Link
                        to={!user ? "/" : (mustChangePassword ? "/profile" : (user.role === 'admin' ? "/admin" : "/dashboard"))}
                        className="text-primary cursor-pointer hover:scale-110 hover:-rotate-3 transition-transform origin-left block"
                    >
                        <Logo />
                    </Link>

                    {/* Main Nav Links - Only in Top Bar if NOT in sidebar mode */}
                    {!isSidebarMode && (
                        <div className="hidden xl:flex items-center gap-2 ml-2">
                            {(!user || user.role === 'admin') ? (
                                !isAuthPage && (
                                    <>
                                        {[
                                            { label: 'Features', href: '/#features', color: '#7C4DFF' },
                                            { label: 'Curriculum', href: '/#curriculum', color: '#00BFA5' },
                                            { label: 'Smart Sheets', to: '/smart-sheets', color: '#EC407A' },
                                            { label: 'Activities', href: '/#activities', color: '#FF6D00' },
                                        ].map((l) => (
                                            l.to ? (
                                                <Link key={l.label} to={l.to}
                                                    className="kids-nav-link px-5 py-2.5 rounded-full font-headline font-bold text-[15px] text-on-surface/75 hover:text-white hover:shadow-lg"
                                                    style={{ '--hoverBg': l.color }}
                                                    onMouseEnter={(e) => { e.currentTarget.style.background = l.color; e.currentTarget.style.boxShadow = `0 8px 20px -6px ${l.color}80`; }}
                                                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}
                                                >{l.label}</Link>
                                            ) : (
                                                <a key={l.label} href={l.href}
                                                    className="kids-nav-link px-5 py-2.5 rounded-full font-headline font-bold text-[15px] text-on-surface/75 hover:text-white"
                                                    onMouseEnter={(e) => { e.currentTarget.style.background = l.color; e.currentTarget.style.boxShadow = `0 8px 20px -6px ${l.color}80`; }}
                                                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}
                                                >{l.label}</a>
                                            )
                                        ))}
                                    </>
                                )
                            ) : (
                                <>
                                    {/* Syllabus Dropdown */}
                                    <div className="relative" onMouseEnter={() => setIsSyllabusOpen(true)} onMouseLeave={() => setIsSyllabusOpen(false)}>
                                        <button
                                            onClick={() => navigate('/syllabus')}
                                            className={`kids-nav-link flex items-center gap-2 px-5 py-2.5 rounded-full font-headline font-extrabold text-[15px] transition-all ${isSyllabusOpen ? 'text-white shadow-lg scale-105' : 'text-on-surface/75 hover:text-primary'}`}
                                            style={isSyllabusOpen ? { background: 'linear-gradient(135deg, #FF9800, #FF6D00)', boxShadow: '0 10px 25px -8px rgba(255,152,0,0.5)' } : {}}
                                        >
                                            <span className="material-symbols-outlined text-xl wiggle-hover">menu_book</span>
                                            Syllabus Book
                                        </button>

                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={isSyllabusOpen ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 10, scale: 0.95 }}
                                            className={`absolute top-full left-0 mt-3 w-64 bg-white rounded-[2rem] shadow-2xl border-2 border-primary/10 p-3 overflow-hidden ${isSyllabusOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
                                        >
                                            <div className="grid grid-cols-1 gap-1">
                                                {subjects.map((sub) => (
                                                    <Link
                                                        key={sub.name}
                                                        to={`/learn/${sub.name.toLowerCase()}`}
                                                        onClick={() => setIsSyllabusOpen(false)}
                                                        className="flex items-center gap-4 px-4 py-3 rounded-2xl hover:bg-primary/5 group transition-all"
                                                    >
                                                        <span className={`material-symbols-outlined ${sub.color} group-hover:scale-125 group-hover:rotate-12 transition-transform`}>{sub.icon}</span>
                                                        <span className="font-headline font-bold text-on-surface/75 group-hover:text-primary text-[15px]">{sub.name}</span>
                                                    </Link>
                                                ))}
                                            </div>
                                            <button
                                                onClick={() => { navigate('/syllabus'); setIsSyllabusOpen(false); }}
                                                className="mt-3 w-full py-3.5 bg-gradient-to-r from-primary to-orange-500 text-white rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/30 hover:scale-[1.03] active:scale-95 transition-all text-[13px] font-headline font-extrabold"
                                            >
                                                <span className="material-symbols-outlined text-xl">menu_book</span>
                                                Open Full Syllabus
                                            </button>
                                        </motion.div>
                                    </div>

                                    {studentLinks.map((link) => (
                                        <Link
                                            key={link.to}
                                            to={link.to}
                                            className="kids-nav-link flex items-center gap-2 px-4 py-2.5 rounded-full font-headline font-bold text-[15px] text-on-surface/75 transition-all"
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.background = link.bg;
                                                e.currentTarget.style.color = link.color;
                                                e.currentTarget.style.boxShadow = `0 6px 16px -6px ${link.color}55`;
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.background = 'transparent';
                                                e.currentTarget.style.color = '';
                                                e.currentTarget.style.boxShadow = 'none';
                                            }}
                                        >
                                            <span className="material-symbols-outlined text-xl" style={{ color: link.color }}>{link.icon}</span>
                                            {link.label}
                                        </Link>
                                    ))}
                                </>
                            )}
                        </div>
                    )}
                </div>

                {/* User Actions */}
                <div className="flex items-center gap-3">
                    {user ? (
                        <div className="flex items-center gap-3">
                            {user.role !== 'admin' && (
                                <Link
                                    to="/profile"
                                    className="w-11 h-11 rounded-full bg-gradient-to-br from-primary/20 to-orange-200 overflow-hidden border-[3px] border-white shadow-md hover:scale-110 hover:rotate-6 transition-all flex items-center justify-center"
                                    title="Your Profile"
                                    style={{ boxShadow: '0 4px 12px rgba(255,152,0,0.25)' }}
                                >
                                    {user.profile_image ? (
                                        <img src={user.profile_image} alt="Profile" className="w-full h-full object-cover" />
                                    ) : (
                                        <UserIcon size={20} className="text-primary" />
                                    )}
                                </Link>
                            )}
                            <Link
                                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary to-orange-500 text-white font-headline font-extrabold text-[14px] hover:scale-105 active:scale-95 transition-all"
                                style={{ boxShadow: '0 8px 20px -6px rgba(255,152,0,0.5)' }}
                            >
                                <LayoutDashboard size={18} />
                                {user.role === 'admin' ? t('admin') : t('dashboard')}
                            </Link>
                            <Link to="/help" className="w-11 h-11 flex items-center justify-center text-on-surface/50 hover:text-primary hover:bg-primary/10 rounded-full transition-all active:scale-90" title="Help">
                                <span className="material-symbols-outlined wiggle-hover">help</span>
                            </Link>
                            <button
                                onClick={logout}
                                className="w-11 h-11 flex items-center justify-center rounded-full bg-red-50 text-red-400 hover:text-white hover:bg-red-500 transition-all active:scale-90"
                                title={t('logout')}
                            >
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="hidden lg:flex items-center gap-2 px-6 py-2.5 rounded-full text-on-surface/70 font-headline font-bold text-[15px] hover:text-primary hover:bg-primary/5 transition-all">
                                {t('login')}
                            </Link>
                            <Link
                                to="/signup"
                                className="hidden lg:flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary via-orange-500 to-pink-500 text-white font-headline font-extrabold text-[15px] hover:scale-105 active:scale-95 transition-transform"
                                style={{ boxShadow: '0 10px 25px -6px rgba(255,109,0,0.5)' }}
                            >
                                <span className="material-symbols-outlined text-xl">celebration</span>
                                {t('join_now')}
                            </Link>
                        </>
                    )}
                </div>
            </nav>

            {/* Left Sidebar - Only if in sidebar mode */}
            {isSidebarMode && (
                <aside className="fixed top-[88px] left-0 w-[320px] h-[calc(100vh-88px)] z-40 bg-white/80 glass-nav border-r border-primary/10 hidden lg:flex flex-col overflow-y-auto pt-8 px-6 pb-20">
                    <div className="flex flex-col gap-4">
                        {(!user || user.role === 'admin') ? (
                            !isAuthPage && (
                                <>
                                    <a className="text-on-surface/70 font-bold hover:text-primary transition-colors duration-300 font-label text-sm uppercase tracking-wider w-full px-5 py-3 rounded-2xl hover:bg-primary/5" href="/#features">Features</a>
                                    <a className="text-on-surface/70 font-bold hover:text-primary transition-colors duration-300 font-label text-sm uppercase tracking-wider w-full px-5 py-3 rounded-2xl hover:bg-primary/5" href="/#curriculum">Curriculum</a>
                                    <Link className="text-on-surface/70 font-bold hover:text-primary transition-colors duration-300 font-label text-sm uppercase tracking-wider w-full px-5 py-3 rounded-2xl hover:bg-primary/5" to="/smart-sheets">Smart Sheets</Link>
                                    <a className="text-on-surface/70 font-bold hover:text-primary transition-colors duration-300 font-label text-sm uppercase tracking-wider w-full px-5 py-3 rounded-2xl hover:bg-primary/5" href="/#activities">Activities</a>
                                </>
                            )
                        ) : (
                            <>
                                {/* Syllabus Dropdown - Accordion style in Sidebar */}
                                <div className="w-full">
                                    <button 
                                        onClick={() => setIsSyllabusOpen(!isSyllabusOpen)}
                                        className={`flex items-center justify-between w-full px-5 py-3 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${isSyllabusOpen ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]' : 'text-on-surface/70 hover:text-primary hover:bg-primary/5'}`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <span className="material-symbols-outlined text-xl">menu_book</span>
                                            Syllabus Book
                                        </div>
                                        <span className="material-symbols-outlined transition-transform duration-300" style={{ transform: isSyllabusOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>expand_more</span>
                                    </button>
                                    
                                    <AnimatePresence>
                                        {isSyllabusOpen && (
                                            <motion.div 
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="pt-3 pb-2 px-2 flex flex-col gap-1">
                                                    {subjects.map((sub) => (
                                                        <Link 
                                                            key={sub.name}
                                                            to={`/learn/${sub.name.toLowerCase()}`}
                                                            className="flex items-center gap-4 px-4 py-3 rounded-2xl hover:bg-primary/5 group transition-all"
                                                        >
                                                            <span className={`material-symbols-outlined ${sub.color} group-hover:scale-110 transition-transform font-fill`}>{sub.icon}</span>
                                                            <span className="font-black text-on-surface/70 group-hover:text-primary text-sm tracking-tight">{sub.name}</span>
                                                        </Link>
                                                    ))}
                                                    <button 
                                                        onClick={() => navigate('/syllabus')}
                                                        className="mt-2 w-full py-4 bg-gradient-to-r from-primary to-orange-500 text-white rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all text-[11px] font-black uppercase tracking-[0.2em]"
                                                    >
                                                        <span className="material-symbols-outlined text-xl">menu_book</span>
                                                        Open Full Syllabus
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {studentLinks.map((link) => (
                                    <Link 
                                        key={link.to} 
                                        to={link.to} 
                                        className="flex items-center gap-3 w-full px-5 py-3 rounded-2xl text-on-surface/70 font-black text-sm uppercase tracking-widest hover:text-primary hover:bg-primary/5 transition-all"
                                    >
                                        <span className="material-symbols-outlined text-xl">{link.icon}</span>
                                        {link.label}
                                    </Link>
                                ))}
                            </>
                        )}
                    </div>
                </aside>
            )}
        </>
    );
};

export default Navbar;
