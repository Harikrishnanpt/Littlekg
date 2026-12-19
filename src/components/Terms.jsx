import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useTheme } from '../context/ThemeContext';

const Terms = ({ onBack }) => {
    const containerRef = useRef();
    const { isDarkMode } = useTheme();

    useEffect(() => {
        gsap.fromTo(containerRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
        );
    }, []);

    const sections = [
        {
            icon: 'gavel',
            title: 'Acceptance of Terms',
            content: 'By accessing or using LittleKG, you agree to be bound by these Terms of Service. If you do not agree, please do not use our platform. These terms apply to all users, including parents, guardians, and educators.'
        },
        {
            icon: 'account_circle',
            title: 'User Accounts',
            content: 'Parents or guardians must create an account to access premium features. You are responsible for maintaining the confidentiality of your account credentials. You must be at least 18 years old to create an account.'
        },
        {
            icon: 'subscriptions',
            title: 'Subscriptions & Payments',
            content: 'Subscriptions are billed monthly based on your selected plan. Payments are processed securely through Razorpay. You may cancel your subscription at any time. Refunds are available within 7 days of purchase if you are not satisfied with our service.'
        },
        {
            icon: 'menu_book',
            title: 'Content & Intellectual Property',
            content: 'All educational content, including worksheets, 3D models, interactive lessons, and creative materials, is the property of LittleKG. Users are granted a limited, non-transferable license to use the content for personal, non-commercial educational purposes only.'
        },
        {
            icon: 'block',
            title: 'Prohibited Activities',
            content: 'Users must not attempt to access other users\' accounts, reverse-engineer or copy our content, use automated tools to scrape our platform, or share account credentials with third parties.'
        },
        {
            icon: 'update',
            title: 'Modifications to Terms',
            content: 'LittleKG reserves the right to modify these terms at any time. We will notify users of significant changes via email. Continued use of the platform after changes constitutes acceptance of the updated terms.'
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
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-primary font-label">Legal</span>
                    <h1 className="text-5xl lg:text-6xl font-black font-headline text-editorial-tight dark:text-white">
                        Terms of <span className="text-primary">Service</span>
                    </h1>
                    <p className="text-lg text-on-surface/50 dark:text-white/50 font-medium mt-2">Effective from: April 13, 2026</p>
                </div>

                <div className="bg-white dark:bg-white/5 dark:backdrop-blur-xl p-10 lg:p-14 rounded-[3rem] shadow-xl dark:shadow-none border border-primary/10 dark:border-white/10 transition-all duration-500">
                    <div className="space-y-8">
                        {sections.map((section, i) => (
                            <div key={i} className={`space-y-4 ${i < sections.length - 1 ? 'pb-8 border-b border-on-surface/10 dark:border-white/10' : ''}`}>
                                <h2 className="text-2xl font-black font-headline text-on-surface dark:text-white flex items-center gap-3">
                                    <span className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <span className="material-symbols-outlined text-primary">{section.icon}</span>
                                    </span>
                                    {section.title}
                                </h2>
                                <p className="text-on-surface/70 dark:text-white/70 font-medium leading-relaxed pl-13">
                                    {section.content}
                                </p>
                            </div>
                        ))}

                        <div className="flex items-start gap-4 p-6 rounded-2xl bg-on-surface/5 dark:bg-white/5 border border-on-surface/10 dark:border-white/10 mt-8">
                            <span className="material-symbols-outlined text-on-surface/50 dark:text-white/50 text-2xl flex-shrink-0 mt-0.5">mail</span>
                            <p className="text-on-surface/60 dark:text-white/60 font-medium leading-relaxed">
                                For questions about these Terms, please contact us at <strong className="text-primary">legal@littlekg.com</strong>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Terms;
