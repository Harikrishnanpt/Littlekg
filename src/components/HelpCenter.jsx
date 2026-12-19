import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useTheme } from '../context/ThemeContext';

const HelpCenter = ({ onBack, onNavigate }) => {
    const containerRef = useRef();
    const { isDarkMode } = useTheme();
    const [openFaq, setOpenFaq] = useState(null);

    useEffect(() => {
        gsap.fromTo(containerRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
        );
    }, []);

    const faqs = [
        { q: 'What age group is LittleKG designed for?', a: 'LittleKG is designed for children aged 3-6 years (LKG/UKG), focusing on foundational skills in literacy, numeracy, creativity, and cognitive development through interactive 3D experiences.' },
        { q: 'How do I subscribe to a plan?', a: 'Click on "View Membership" from the homepage, choose a plan that suits your needs, fill in the enquiry form, and proceed to secure payment via Razorpay.' },
        { q: 'Can I cancel my subscription?', a: 'Yes, you can cancel your subscription at any time. Your access will remain active until the end of the current billing period. Contact our support team for assistance.' },
        { q: 'Is my child\'s data safe?', a: 'Absolutely. We follow strict data protection standards, including COPPA compliance. We never share children\'s data with third parties. All payment information is processed securely through Razorpay.' },
        { q: 'What devices are supported?', a: 'LittleKG works on all modern web browsers across desktops, laptops, tablets, and smartphones. For the best 3D experience, we recommend using Chrome or Safari on a tablet.' },
        { q: 'How do I track my child\'s progress?', a: 'Our Smart Scholar and Genius Astronaut plans include weekly and daily progress reports. You can view detailed analytics on your parent dashboard after logging in.' },
        { q: 'Do you offer refunds?', a: 'Yes, we offer a 7-day money-back guarantee for all new subscriptions. If you\'re not satisfied, simply contact us within 7 days of purchase for a full refund.' },
        { q: 'Can I switch between plans?', a: 'Yes, you can upgrade or downgrade your plan at any time. Changes will take effect at the start of your next billing cycle.' }
    ];

    const quickLinks = [
        { icon: 'school', title: 'Getting Started', desc: 'Learn how to set up your child\'s learning journey', action: () => onNavigate && onNavigate('pricing') },
        { icon: 'payment', title: 'Billing & Payments', desc: 'Manage subscriptions, invoices, and refunds', action: () => {} },
        { icon: 'shield', title: 'Safety & Privacy', desc: 'How we protect your family\'s data', action: () => onNavigate && onNavigate('privacy') },
        { icon: 'mail', title: 'Contact Us', desc: 'Reach out directly for personalised help', action: () => onNavigate && onNavigate('contact') }
    ];

    return (
        <section ref={containerRef} className="px-8 lg:px-24 py-32 z-10 relative min-h-screen" style={{ transformStyle: 'flat' }}>
            <button onClick={onBack} className="absolute top-8 left-8 lg:left-24 flex items-center gap-2 text-on-surface/60 dark:text-white/60 hover:text-primary font-bold transition-colors cursor-pointer">
                <span className="material-symbols-outlined">arrow_back</span>
                Back to Home
            </button>

            <div className="max-w-4xl mx-auto mt-16">
                <div className="flex flex-col gap-4 mb-16 items-center text-center">
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-primary font-label">Support</span>
                    <h1 className="text-5xl lg:text-6xl font-black font-headline text-editorial-tight dark:text-white">
                        Help <span className="text-primary">Center</span>
                    </h1>
                    <p className="text-xl text-on-surface/60 dark:text-white/60 max-w-2xl font-medium leading-relaxed mt-4">
                        Find answers to your questions or reach out to our team for support.
                    </p>
                </div>

                {/* Quick Links Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                    {quickLinks.map((link, i) => (
                        <div
                            key={i}
                            onClick={link.action}
                            className="p-8 bg-white dark:bg-white/5 dark:backdrop-blur-xl rounded-3xl shadow-lg dark:shadow-none border border-primary/10 dark:border-white/10 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 cursor-pointer flex items-start gap-5"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-primary/10 dark:bg-white/10 flex items-center justify-center flex-shrink-0">
                                <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>{link.icon}</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-on-surface dark:text-white mb-1">{link.title}</h3>
                                <p className="text-on-surface/60 dark:text-white/60 font-medium">{link.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* FAQs */}
                <div className="bg-white dark:bg-white/5 dark:backdrop-blur-xl p-10 lg:p-14 rounded-[3rem] shadow-xl dark:shadow-none border border-primary/10 dark:border-white/10 transition-all duration-500">
                    <h2 className="text-3xl font-black font-headline text-on-surface dark:text-white mb-10 flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>help</span>
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-4">
                        {faqs.map((faq, i) => (
                            <div key={i} className="border border-on-surface/10 dark:border-white/10 rounded-2xl overflow-hidden transition-all">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between p-6 text-left cursor-pointer hover:bg-on-surface/[0.02] dark:hover:bg-white/[0.02] transition-colors"
                                >
                                    <span className="font-bold text-lg text-on-surface dark:text-white pr-4">{faq.q}</span>
                                    <span className={`material-symbols-outlined text-primary flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}>
                                        expand_more
                                    </span>
                                </button>
                                <div className={`overflow-hidden transition-all duration-300 ease-out ${openFaq === i ? 'max-h-96 pb-6' : 'max-h-0'}`}>
                                    <p className="px-6 text-on-surface/70 dark:text-white/70 font-medium leading-relaxed">{faq.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HelpCenter;
