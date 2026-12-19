import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from './Logo';

const Footer = () => {
    const navigate = useNavigate();

    const handleLinkClick = (e, sectionId) => {
        e.preventDefault();
        e.currentTarget.blur();
        navigate('/');
        // Small delay to ensure home view renders before scrolling
        setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 50);
    };

    const linkClass = "text-white/90 hover:text-white transition-colors font-bold text-lg cursor-pointer";

    return (
        <footer className="w-full rounded-t-[5rem] text-white bg-[#FF9800] dark:bg-slate-900/40 dark:backdrop-blur-xl border-t border-transparent dark:border-white/10 transition-colors duration-300 relative z-10 overflow-hidden">
            <div className="flex flex-col lg:flex-row justify-between items-start w-full px-12 py-24 max-w-7xl mx-auto gap-20">
                <div className="flex flex-col gap-8 flex-1">
                    <div className="text-white">
                        <Link to="/" className="cursor-pointer hover:scale-105 transition-all inline-block origin-left">
                            <Logo />
                        </Link>
                    </div>
                    <p className="text-white/80 font-bold max-w-xs text-xl leading-relaxed">
                        Elevating early childhood education through premium, 3D-driven discovery.
                    </p>
                    <div className="flex gap-5">
                        <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center cursor-pointer hover:bg-white hover:text-primary transition-all">
                            <span className="material-symbols-outlined text-2xl">public</span>
                        </div>
                        <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center cursor-pointer hover:bg-white hover:text-primary transition-all">
                            <span className="material-symbols-outlined text-2xl">campaign</span>
                        </div>
                        <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center cursor-pointer hover:bg-white hover:text-primary transition-all">
                            <span className="material-symbols-outlined text-2xl">forum</span>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-16 flex-1">
                    <div className="flex flex-col gap-10">
                        <h5 className="text-white/60 font-black uppercase tracking-[0.2em] text-sm">Learn</h5>
                        <ul className="flex flex-col gap-6">
                            <li><Link className={linkClass} to="/pricing">Worksheets</Link></li>
                            <li><Link className={linkClass} to="/pricing">3D Puzzles</Link></li>
                            <li><Link className={linkClass} to="/pricing">Creative Lab</Link></li>
                            <li><Link className={linkClass} to="/pricing">Phonics</Link></li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-10">
                        <h5 className="text-white/60 font-black uppercase tracking-[0.2em] text-sm">Resources</h5>
                        <ul className="flex flex-col gap-6">
                            <li><a className={linkClass} href="/#features" onClick={(e) => handleLinkClick(e, 'features')}>About Us</a></li>
                            <li><a className={linkClass} href="/#features" onClick={(e) => handleLinkClick(e, 'features')}>Safety Guide</a></li>
                            <li><a className={linkClass} href="/#curriculum" onClick={(e) => handleLinkClick(e, 'curriculum')}>Curriculum</a></li>
                            <li><a className={linkClass} href="/#activities" onClick={(e) => handleLinkClick(e, 'activities')}>Blog</a></li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-10">
                        <h5 className="text-white/60 font-black uppercase tracking-[0.2em] text-sm">Support</h5>
                        <ul className="flex flex-col gap-6">
                            <li><Link className={linkClass} to="/privacy">Privacy Policy</Link></li>
                            <li><Link className={linkClass} to="/help">Help Center</Link></li>
                            <li><Link className={linkClass} to="/terms">Terms</Link></li>
                            <li><Link className={linkClass} to="/contact">Contact</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div id="footer" className="w-full px-12 pb-16 pt-10 flex flex-col md:flex-row justify-between items-center gap-8 max-w-7xl mx-auto border-t border-white/20">
                <span className="text-white/60 text-sm font-bold">© 2026 LittleKG Learning. Crafted with ❤️ for little minds.</span>
                <div className="flex gap-10 text-white/60 text-sm font-bold">
                    <span className="cursor-pointer hover:text-white">English (US)</span>
                    <span className="cursor-pointer hover:text-white">Global Access</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
