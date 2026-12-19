import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const SuccessPage = ({ onBack }) => {
    const containerRef = useRef();
    const checkRef = useRef();
    const contentRef = useRef();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(containerRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.4 }
        )
        .fromTo(checkRef.current,
            { scale: 0, rotation: -180 },
            { scale: 1, rotation: 0, duration: 0.8, ease: 'back.out(1.7)' }
        )
        .fromTo(contentRef.current.children,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.12 },
            '-=0.3'
        );
    }, []);

    return (
        <section ref={containerRef} className="px-8 lg:px-24 py-32 z-10 relative min-h-screen flex flex-col items-center justify-center" style={{ transformStyle: 'flat' }}>
            <div className="max-w-xl mx-auto w-full flex flex-col items-center text-center">

                {/* Animated Check Circle */}
                <div ref={checkRef} className="w-32 h-32 rounded-full flex items-center justify-center mb-10 relative">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 opacity-20 animate-pulse"></div>
                    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-2xl shadow-green-500/30">
                        <span className="material-symbols-outlined text-white text-6xl" style={{ fontVariationSettings: "'FILL' 1, 'wght' 700" }}>check</span>
                    </div>
                </div>

                <div ref={contentRef} className="flex flex-col items-center gap-6">
                    {/* Success Title */}
                    <h2 className="text-5xl lg:text-6xl font-black font-headline text-editorial-tight">
                        Thank <span className="text-primary">You!</span>
                    </h2>

                    {/* Success Message */}
                    <p className="text-xl text-on-surface/70 font-medium leading-relaxed max-w-md">
                        Your enquiry has been submitted successfully. Our team will review your details and <strong className="text-on-surface/90">get back to you shortly</strong>.
                    </p>

                    {/* Info Card */}
                    <div className="w-full bg-white p-8 rounded-3xl shadow-lg border border-primary/15 mt-4">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex-shrink-0 flex items-center justify-center">
                                <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>schedule</span>
                            </div>
                            <div className="text-left">
                                <h4 className="font-bold text-lg text-on-surface/90 mb-1">What happens next?</h4>
                                <p className="text-on-surface/60 font-medium leading-relaxed">
                                    A member of our team will reach out to you within <strong className="text-primary">24 hours</strong> via phone or email to discuss the best learning plan for your child.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Back Button */}
                    <button
                        onClick={onBack}
                        className="mt-6 px-10 py-4 rounded-full bg-primary font-black text-lg text-white shadow-lg cursor-pointer hover:shadow-primary/50 hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 ease-out flex items-center gap-3"
                    >
                        <span className="material-symbols-outlined">home</span>
                        Back to Home
                    </button>
                </div>
            </div>
        </section>
    );
};

export default SuccessPage;
