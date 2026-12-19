import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useTheme } from '../context/ThemeContext';

const Contact = ({ onBack }) => {
    const containerRef = useRef();
    const { isDarkMode } = useTheme();

    useEffect(() => {
        gsap.fromTo(containerRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
        );
    }, []);

    const contactMethods = [
        {
            icon: 'mail',
            title: 'Email Us',
            detail: 'support@littlekg.com',
            sub: 'We reply within 24 hours',
            color: '#FF9800'
        }
    ];

    return (
        <section ref={containerRef} className="px-8 lg:px-24 py-32 z-10 relative min-h-screen" style={{ transformStyle: 'flat' }}>
            <button onClick={onBack} className="absolute top-8 left-8 lg:left-24 flex items-center gap-2 text-on-surface/60 dark:text-white/60 hover:text-primary font-bold transition-colors cursor-pointer">
                <span className="material-symbols-outlined">arrow_back</span>
                Back to Home
            </button>

            <div className="max-w-4xl mx-auto mt-16">
                <div className="flex flex-col gap-4 mb-16 items-center text-center">
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-primary font-label">Get In Touch</span>
                    <h1 className="text-5xl lg:text-6xl font-black font-headline text-editorial-tight dark:text-white">
                        Contact <span className="text-primary">Us</span>
                    </h1>
                    <p className="text-xl text-on-surface/60 dark:text-white/60 max-w-2xl font-medium leading-relaxed mt-4">
                        Have a question? We'd love to hear from you. Reach out and our team will get back to you as soon as possible.
                    </p>
                </div>

                {/* Contact Card - Centered */}
                <div className="flex justify-center mb-16">
                    {contactMethods.map((method, i) => (
                        <div key={i} className="max-w-md w-full p-10 bg-white dark:bg-white/5 dark:backdrop-blur-xl rounded-3xl shadow-lg dark:shadow-none border border-primary/10 dark:border-white/10 text-center hover:-translate-y-2 transition-all duration-300 flex flex-col items-center gap-6">
                            <div className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-inner" style={{ background: isDarkMode ? `${method.color}30` : `${method.color}15` }}>
                                <span className="material-symbols-outlined text-4xl" style={{ color: method.color, fontVariationSettings: "'FILL' 1" }}>{method.icon}</span>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-2xl font-black text-on-surface dark:text-white">{method.title}</h3>
                                <p className="text-primary font-black text-2xl tracking-tight">{method.detail}</p>
                                <p className="text-on-surface/50 dark:text-white/50 font-medium text-base">{method.sub}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quick Support Card */}
                <div className="bg-white dark:bg-white/5 dark:backdrop-blur-xl p-10 lg:p-14 rounded-[3rem] shadow-xl dark:shadow-none border border-primary/10 dark:border-white/10 transition-all duration-500">
                    <div className="max-w-2xl mx-auto">
                        <div className="space-y-8">
                            <h2 className="text-3xl font-black font-headline text-on-surface dark:text-white flex items-center gap-3 justify-center mb-10">
                                <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>support_agent</span>
                                Quick Support Info
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex items-start gap-4 p-6 rounded-2xl bg-primary/5 dark:bg-primary/20 border border-primary/10 dark:border-primary/30">
                                    <span className="material-symbols-outlined text-primary text-2xl flex-shrink-0 mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                                    <div>
                                        <h4 className="font-bold text-on-surface dark:text-white mb-2">Priority Response</h4>
                                        <p className="text-on-surface/60 dark:text-white/60 font-medium text-sm leading-relaxed">Smart Scholar & Genius Astronaut members get priority support with response within 4 hours.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-6 rounded-2xl bg-on-surface/[0.03] dark:bg-white/5 border border-on-surface/10 dark:border-white/10">
                                    <span className="material-symbols-outlined text-on-surface/50 dark:text-white/50 text-2xl flex-shrink-0 mt-0.5">forum</span>
                                    <div>
                                        <h4 className="font-bold text-on-surface dark:text-white mb-2">Community Forum</h4>
                                        <p className="text-on-surface/60 dark:text-white/60 font-medium text-sm leading-relaxed">Join our parent community to share experiences and get tips from other families on our forum.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
