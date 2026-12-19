import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import gsap from 'gsap';
import EnquiryForm from './EnquiryForm';

const PLAN = {
    name: 'Full Access Voyage', 
    price: '299', 
    interval: 'one-time', 
    color: '#FF9800', 
    highlight: 'bg-primary/5',
    features: [
        '2,000+ Interactive Worksheets', 
        'All 3D Learning Toys Unlocked', 
        'Personalized Learning Roadmap',
        'Advanced Progress Analytics',
        'Priority Support',
        'Ad-Free Magical Experience'
    ],
    icon: 'rocket_launch'
};

const PricingPlans = () => {
    const containerRef = useRef();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [enquiryFlow, setEnquiryFlow] = useState({ active: false, plan: null });
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
        gsap.fromTo(containerRef.current, 
            { opacity: 0, y: 30 }, 
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
        );
    }, []);

    const handleSubscribeClick = (plan) => {
        if (!user) {
            navigate('/signup?redirect=/pricing');
            return;
        }

        // If user is already login, we should have their details or try to use what we have
        // The user says "if already login no need of this page Your Details"
        handleEnquirySubmit({
            parentName: user.name || '',
            email: user.email || '',
            parentPhone: user.phone || '9999999999', // Fallback for order creation if missing
            childName: user.child_name || 'Little Explorer',
            gender: user.child_gender || 'Boy',
            age: user.child_age || '5'
        }, plan);
    };

    const handleEnquirySubmit = async (formData, customPlan = null) => {
        const plan = customPlan || enquiryFlow.plan;
        setEnquiryFlow({ active: false, plan: null });
        setIsProcessing(true);

        try {
            // Use relative path or absolute depending on environment
            const response = await fetch('/api/create-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    user_id: user?.id,
                    plan_name: plan.name,
                    amount_paise: parseInt(plan.price) * 100,
                    parent_name: formData.parentName,
                    parent_email: formData.email,
                    contact_number: formData.parentPhone,
                    child_name: formData.childName,
                    child_gender: formData.gender,
                    child_age: formData.age
                })
            });
            const orderData = await response.json();
            
            if (orderData.error || orderData.errors) {
                const message = orderData.errors 
                    ? Object.values(orderData.errors).join('\n') 
                    : orderData.error;
                alert(`Error creating order:\n${message}`);
                setIsProcessing(false);
                return;
            }

            const loadRazorpay = () => {
                const options = {
                    key: "rzp_test_ScY7JZTWkuYGOp",
                    amount: orderData.amount,
                    currency: orderData.currency,
                    name: "LittleKG",
                    description: `${plan.name} Membership`,
                    image: "https://littlekg.land/logo.png", // Use a public URL to avoid localhost CORS issues
                    order_id: orderData.order_id,
                    theme: { color: plan.color },
                    handler: async function (response) {
                        const verifyRes = await fetch('/api/verify-payment', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature
                            })
                        });
                        const verifyData = await verifyRes.json();
                        if (verifyData.success) {
                            alert(`Subscription Activated! Welcome to LittleKG.`);
                            navigate('/dashboard');
                        } else {
                            alert('Signature verification failed. Please contact support.');
                        }
                    },
                    prefill: {
                        name: formData.parentName,
                        email: formData.email,
                        contact: formData.parentPhone
                    },
                    config: {
                        display: {
                            blocks: {
                                utp: {
                                    name: "UPI",
                                    instruments: [
                                        { method: "upi", protocols: ["vpa", "intent"] }
                                    ]
                                }
                            },
                            sequence: ["block.utp", "block.card"],
                            preferences: { show_default_blocks: true }
                        }
                    },
                    modal: {
                        ondismiss: function() {
                            setIsProcessing(false);
                        }
                    }
                };

                const rzp = new window.Razorpay(options);
                rzp.on('payment.failed', function (response){
                    alert("Payment Failed - " + response.error.description);
                });
                rzp.open();
            };

            if (window.Razorpay) {
                loadRazorpay();
            } else {
                const script = document.createElement('script');
                script.src = 'https://checkout.razorpay.com/v1/checkout.js';
                script.onload = loadRazorpay;
                script.onerror = () => alert('Failed to load payment gateway. Check your connection.');
                document.body.appendChild(script);
            }
        } catch (error) {
            console.error(error);
            setIsProcessing(false);
            alert("Error connecting to LittleKG backend running on port 3001.");
        }
    };

    if (enquiryFlow.active) {
        return <EnquiryForm mode="payment" onBack={() => setEnquiryFlow({ active: false, plan: null })} onSubmit={handleEnquirySubmit} />;
    }

    return (
        <section ref={containerRef} className="px-8 lg:px-24 py-32 z-10 relative min-h-screen flex flex-col">
            <button onClick={() => navigate(-1)} className="absolute top-8 left-8 lg:left-24 flex items-center gap-2 text-on-surface/60 dark:text-white/60 hover:text-primary font-bold transition-colors">
                <span className="material-symbols-outlined">arrow_back</span>
                Back
            </button>
            <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col">
                <div className="flex flex-col gap-4 mb-20 items-center text-center">
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-primary font-label">Monthly Access</span>
                    <h2 className="text-6xl lg:text-7xl font-black font-headline text-editorial-tight dark:text-white">
                        Unlock the <span className="text-primary">Full Universe</span>
                    </h2>
                    <p className="text-xl text-on-surface/60 dark:text-white/60 max-w-2xl font-medium leading-relaxed mt-4">
                        Get complete access to the LittleKG curriculum for 30 days. Renew anytime to continue.
                    </p>
                </div>

                <div className="flex justify-center">
                    <div className="relative flex flex-col md:flex-row p-10 lg:p-14 rounded-[4rem] bg-white dark:bg-white/5 dark:backdrop-blur-xl border-2 border-primary/20 dark:border-white/10 shadow-[0_40px_100px_rgba(255,152,0,0.15)] dark:shadow-none max-w-5xl gap-12 items-center card-3d">
                        <div className="flex flex-col gap-8 flex-1">
                             <div className="w-20 h-20 rounded-3xl bg-primary/10 dark:bg-white/10 flex items-center justify-center text-primary shadow-inner">
                                <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>{PLAN.icon}</span>
                            </div>
                            <h3 className="text-5xl font-black font-headline tracking-tighter dark:text-white">{PLAN.name}</h3>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-bold text-on-surface/30 dark:text-white/20">₹</span>
                                <span className="text-8xl font-black font-headline tracking-tighter text-primary">{PLAN.price}</span>
                                <span className="text-xl font-bold text-on-surface/30 dark:text-white/20 uppercase tracking-widest">/ 30 Days</span>
                            </div>
                            <p className="text-on-surface/50 dark:text-white/50 font-medium text-lg leading-relaxed">
                                Get immediate access to every interactive module, 3D activity, and worksheet in our growing library.
                            </p>
                        </div>

                        <div className="w-px h-full bg-outline-variant/30 hidden md:block"></div>

                        <div className="flex flex-col gap-10 flex-1 w-full">
                            <ul className="flex flex-col gap-5">
                                {PLAN.features.map(f => (
                                    <li key={f} className="flex gap-4 items-start">
                                        <div className="w-6 h-6 rounded-full bg-green-500/10 dark:bg-green-500/20 flex items-center justify-center mt-0.5">
                                            <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-lg font-black">check</span>
                                        </div>
                                        <span className="text-on-surface/70 dark:text-white/70 font-bold text-lg">{f}</span>
                                    </li>
                                ))}
                            </ul>
                            <button 
                                onClick={() => handleSubscribeClick(PLAN)} 
                                className="w-full py-6 rounded-full bg-primary text-white font-black text-2xl shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all text-center flex items-center justify-center gap-3"
                            >
                                <span className="material-symbols-outlined">bolt</span>
                                Activate Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Premium Payment Overlay */}
            {isProcessing && (
                <div className="fixed inset-0 top-24 bottom-24 z-[100] flex items-center justify-center bg-white/40 dark:bg-black/40 backdrop-blur-3xl px-8">
                    <div 
                        className="bg-white dark:bg-slate-900 p-12 lg:p-16 rounded-[4rem] shadow-[0_50px_100px_rgba(255,152,0,0.2)] dark:shadow-none border border-primary/20 dark:border-white/10 max-w-xl w-full text-center flex flex-col items-center gap-8 card-3d"
                    >
                        <div className="relative">
                            <div className="w-32 h-32 rounded-full border-4 border-primary/10 border-t-primary animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="material-symbols-outlined text-4xl text-primary animate-pulse">rocket_launch</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h2 className="text-4xl font-black font-headline tracking-tight dark:text-white">Preparing Your Universe</h2>
                            <p className="text-on-surface/50 dark:text-white/50 font-bold text-lg leading-relaxed">
                                We are securely connecting to the magical gateway. Please do not close this window.
                            </p>
                        </div>
                        <div className="flex items-center gap-3 px-6 py-2.5 rounded-full bg-green-500/10 text-green-600">
                             <span className="material-symbols-outlined text-sm">enhanced_encryption</span>
                             <span className="text-[10px] font-black uppercase tracking-[0.2em]">Secure 256-bit Connection</span>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default PricingPlans;
