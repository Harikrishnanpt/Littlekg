import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useTheme } from '../context/ThemeContext';

const PrivacyPolicy = ({ onBack }) => {
    const containerRef = useRef();
    const { isDarkMode } = useTheme();

    useEffect(() => {
        gsap.fromTo(containerRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
        );
    }, []);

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
                        Privacy <span className="text-primary">Policy</span>
                    </h1>
                    <p className="text-lg text-on-surface/50 dark:text-white/50 font-medium mt-2">Last updated: April 13, 2026</p>
                </div>

                <div className="bg-white dark:bg-white/5 dark:backdrop-blur-xl p-10 lg:p-14 rounded-[3rem] shadow-xl dark:shadow-none border border-primary/10 dark:border-white/10 transition-all duration-500">
                    <div className="prose prose-lg max-w-none space-y-8">

                        <div className="flex items-start gap-4 p-6 rounded-2xl bg-primary/5 dark:bg-primary/20 border border-primary/10 dark:border-primary/30">
                            <span className="material-symbols-outlined text-primary text-3xl flex-shrink-0 mt-1" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
                            <div>
                                <h3 className="text-xl font-black text-on-surface dark:text-white mb-2">Your Privacy Matters</h3>
                                <p className="text-on-surface/70 dark:text-white/70 font-medium leading-relaxed">
                                    At LittleKG, protecting the privacy and safety of children and their families is our highest priority. This policy explains how we collect, use, and safeguard your information.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h2 className="text-2xl font-black font-headline text-on-surface dark:text-white flex items-center gap-3">
                                <span className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-white/10 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-primary">database</span>
                                </span>
                                Information We Collect
                            </h2>
                            <p className="text-on-surface/70 dark:text-white/70 font-medium leading-relaxed pl-13">
                                We collect information you provide when using our platform, including:
                            </p>
                            <ul className="space-y-3 pl-13">
                                {['Parent/guardian name, email address, and phone number', 'Child\'s name, age, and gender for personalised learning', 'Payment information processed securely via Razorpay', 'Usage data to improve learning experiences'].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <span className="material-symbols-outlined text-primary text-lg flex-shrink-0 mt-0.5">check_circle</span>
                                        <span className="text-on-surface/70 dark:text-white/70 font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-6">
                            <h2 className="text-2xl font-black font-headline text-on-surface dark:text-white flex items-center gap-3">
                                <span className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-white/10 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-primary">lock</span>
                                </span>
                                How We Use Your Information
                            </h2>
                            <ul className="space-y-3 pl-13">
                                {['To provide and personalise our educational content', 'To process subscriptions and payments securely', 'To communicate with parents about their child\'s progress', 'To improve our platform and develop new features', 'To ensure the safety and security of our users'].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <span className="material-symbols-outlined text-primary text-lg flex-shrink-0 mt-0.5">check_circle</span>
                                        <span className="text-on-surface/70 dark:text-white/70 font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-6">
                            <h2 className="text-2xl font-black font-headline text-on-surface dark:text-white flex items-center gap-3">
                                <span className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-white/10 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-primary">security</span>
                                </span>
                                Data Security
                            </h2>
                            <p className="text-on-surface/70 dark:text-white/70 font-medium leading-relaxed pl-13">
                                We implement industry-standard security measures including SSL encryption, secure payment processing through Razorpay, and regular security audits. Your data is stored on secure servers with restricted access.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <h2 className="text-2xl font-black font-headline text-on-surface dark:text-white flex items-center gap-3">
                                <span className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-white/10 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-primary">child_care</span>
                                </span>
                                Children's Privacy (COPPA Compliance)
                            </h2>
                            <p className="text-on-surface/70 dark:text-white/70 font-medium leading-relaxed pl-13">
                                We are committed to protecting children's privacy. We do not collect personal information directly from children. All data is collected through parents or guardians. We never display ads targeted at children or share children's data with third parties.
                            </p>
                        </div>

                        <div className="flex items-start gap-4 p-6 rounded-2xl bg-on-surface/5 dark:bg-white/5 border border-on-surface/10 dark:border-white/10 mt-8">
                            <span className="material-symbols-outlined text-on-surface/50 dark:text-white/50 text-2xl flex-shrink-0 mt-0.5">mail</span>
                            <p className="text-on-surface/60 dark:text-white/60 font-medium leading-relaxed">
                                If you have questions about this Privacy Policy, please contact us at <strong className="text-primary">privacy@littlekg.com</strong>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PrivacyPolicy;
