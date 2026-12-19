import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const EnquiryForm = ({ onSubmit, onSuccess, mode = 'enquiry' }) => {
    const containerRef = useRef();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { isDarkMode } = useTheme();
    const isEnquiry = mode === 'enquiry';

    const [formData, setFormData] = useState({
        childName: user?.child_name || '',
        gender: user?.child_gender || '',
        parentName: user?.name || '',
        age: user?.child_age || '',
        parentPhone: user?.phone || '',
        email: user?.email || '',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                parentName: user.name || prev.parentName,
                email: user.email || prev.email,
                parentPhone: user.phone || prev.parentPhone,
                childName: user.child_name || prev.childName,
                gender: user.child_gender || prev.gender,
                age: user.child_age || prev.age
            }));
        }
    }, [user]);

    useEffect(() => {
        gsap.fromTo(containerRef.current, 
            { opacity: 0, y: 30 }, 
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
        );
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        let filtered = value;

        if (name === 'childName' || name === 'parentName') {
            filtered = value.replace(/[^a-zA-Z\s'.\-]/g, '');
        }

        if (name === 'parentPhone') {
            filtered = value.replace(/\D/g, '').slice(0, 10);
        }

        setFormData({...formData, [name]: filtered});
        if (errors[name]) {
            setErrors({...errors, [name]: null});
        }
    };

    const validate = () => {
        const newErrors = {};
        
        if (!formData.childName.trim() || formData.childName.trim().length < 2) {
            newErrors.childName = "Child's name must be at least 2 letters.";
        } else if (!/^[a-zA-Z\s'.\-]+$/.test(formData.childName.trim())) {
            newErrors.childName = "Child's name must contain only letters.";
        }
        
        if (!formData.gender) {
            newErrors.gender = "Please select the child's gender.";
        }
        
        if (!formData.parentName.trim() || formData.parentName.trim().length < 2) {
            newErrors.parentName = "Parent's name must be at least 2 letters.";
        } else if (!/^[a-zA-Z\s'.\-]+$/.test(formData.parentName.trim())) {
            newErrors.parentName = "Parent's name must contain only letters.";
        }
        
        const ageNum = parseInt(formData.age, 10);
        if (!formData.age || isNaN(ageNum) || ageNum < 1 || ageNum > 15) {
            newErrors.age = "Please enter a valid age between 1 and 15.";
        }
        
        const phoneRegex = /^\d{10}$/;
        if (!formData.parentPhone || !phoneRegex.test(formData.parentPhone.replace(/\D/g,''))) {
            newErrors.parentPhone = "Please enter a valid 10-digit phone number.";
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email || !emailRegex.test(formData.email)) {
            newErrors.email = "Please enter a valid email address.";
        }
        
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formErrors = validate();
        
        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            const firstErrorField = document.querySelector('[data-error="true"]');
            if (firstErrorField) {
                firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        setSubmitting(true);

        if (isEnquiry) {
            try {
                const response = await fetch('http://localhost:3001/api/enquiry', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                
                const data = await response.json();
                
                if (!response.ok) {
                    if (data.errors) {
                        setErrors(data.errors);
                    }
                    setSubmitting(false);
                    return;
                }
                
                if (onSuccess) {
                    onSuccess();
                } else {
                    navigate('/success');
                }
            } catch (error) {
                console.error("Submission error:", error);
                setErrors({ _form: "Error connecting to server. Please try again later." });
                setSubmitting(false);
            }
        } else {
            if (onSubmit) {
                onSubmit(formData);
            }
            setSubmitting(false);
        }
    };

    const inputClass = (fieldName) => 
        `w-full px-6 py-4 rounded-2xl border ${
            errors[fieldName] 
                ? 'bg-red-50 dark:bg-red-950/20 border-red-500 text-red-900 dark:text-red-200 focus:ring-red-500/20 placeholder:text-red-400' 
                : 'bg-on-surface/5 dark:bg-white/5 border-on-surface/10 dark:border-white/10 text-on-surface dark:text-white focus:border-primary focus:ring-primary/20'
        } focus:ring-2 outline-none transition-all font-medium text-lg`;

    const ErrorIcon = ({ field }) => (
        errors[field] && <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-red-500 pointer-events-none">error</span>
    );

    const ErrorMessage = ({ field }) => (
        errors[field] && (
            <div className="flex items-center gap-1.5 text-red-500 text-sm font-bold pl-2 mt-1">
                <span className="material-symbols-outlined text-[1.1rem]">info</span>
                {errors[field]}
            </div>
        )
    );

    return (
        <section ref={containerRef} className="px-8 lg:px-24 py-32 z-10 relative min-h-screen flex flex-col items-center justify-center" style={{ transformStyle: 'flat' }}>
            <button onClick={() => navigate(-1)} className="absolute top-8 left-8 lg:left-24 flex items-center gap-2 text-on-surface/60 dark:text-white/60 hover:text-primary font-bold transition-colors cursor-pointer">
                <span className="material-symbols-outlined">arrow_back</span>
                Back
            </button>
            <div className="max-w-2xl mx-auto w-full flex-1 flex flex-col items-center mt-10">
                <div className="flex flex-col gap-4 mb-12 items-center text-center">
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-primary font-label">
                        {isEnquiry ? 'Join Our Journey' : 'Complete Your Details'}
                    </span>
                    <h2 className="text-5xl lg:text-6xl font-black font-headline text-editorial-tight dark:text-white">
                        {isEnquiry ? (
                            <>Enquiry <span className="text-primary">Form</span></>
                        ) : (
                            <>Your <span className="text-primary">Details</span></>
                        )}
                    </h2>
                    <p className="text-xl text-on-surface/60 dark:text-white/60 max-w-2xl font-medium leading-relaxed mt-4">
                        {isEnquiry 
                            ? 'Please fill in the details below and we will get back to you shortly.'
                            : 'Please fill in your details to proceed with the subscription.'
                        }
                    </p>
                </div>

                <div className="w-full bg-white dark:bg-white/5 dark:backdrop-blur-xl p-10 lg:p-14 rounded-[3rem] shadow-xl dark:shadow-none border border-primary/20 dark:border-white/10 transition-all duration-500">
                    {errors._form && (
                        <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 flex items-center gap-3">
                            <span className="material-symbols-outlined text-red-500">warning</span>
                            <span className="text-red-700 font-medium">{errors._form}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2" data-error={!!errors.childName}>
                                <label className="font-bold text-on-surface/80 dark:text-white/80 pl-2">Child's Name</label>
                                <div className="relative">
                                    <input type="text" name="childName" value={formData.childName} onChange={handleChange} placeholder="Enter child's name" className={inputClass('childName')} />
                                    <ErrorIcon field="childName" />
                                </div>
                                <ErrorMessage field="childName" />
                            </div>
                            <div className="flex flex-col gap-2" data-error={!!errors.gender}>
                                <label className="font-bold text-on-surface/80 dark:text-white/80 pl-2">Child's Gender</label>
                                <div className="relative">
                                    <select name="gender" value={formData.gender} onChange={handleChange} className={inputClass('gender') + ' appearance-none cursor-pointer'}>
                                        <option value="" disabled>Select gender</option>
                                        <option value="Boy">Boy</option>
                                        <option value="Girl">Girl</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    {errors.gender ? (
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-red-500 pointer-events-none">error</span>
                                    ) : (
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface/40 pointer-events-none">expand_more</span>
                                    )}
                                </div>
                                <ErrorMessage field="gender" />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2" data-error={!!errors.parentName}>
                            <label className="font-bold text-on-surface/80 dark:text-white/80 pl-2">Parent's Name</label>
                            <div className="relative">
                                <input type="text" name="parentName" value={formData.parentName} onChange={handleChange} placeholder="Enter parent's name" className={inputClass('parentName')} />
                                <ErrorIcon field="parentName" />
                            </div>
                            <ErrorMessage field="parentName" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2" data-error={!!errors.age}>
                                <label className="font-bold text-on-surface/80 dark:text-white/80 pl-2">Child's Age</label>
                                <div className="relative">
                                    <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="e.g. 5" className={inputClass('age')} />
                                    <ErrorIcon field="age" />
                                </div>
                                <ErrorMessage field="age" />
                            </div>
                            <div className="flex flex-col gap-2" data-error={!!errors.parentPhone}>
                                <label className="font-bold text-on-surface/80 dark:text-white/80 pl-2">Parent's Phone</label>
                                <div className="relative">
                                    <input type="tel" name="parentPhone" inputMode="numeric" maxLength={10} value={formData.parentPhone} onChange={handleChange} placeholder="e.g. 9876543210" className={inputClass('parentPhone')} />
                                    <ErrorIcon field="parentPhone" />
                                </div>
                                <ErrorMessage field="parentPhone" />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2" data-error={!!errors.email}>
                            <label className="font-bold text-on-surface/80 dark:text-white/80 pl-2">Email Address</label>
                            <div className="relative">
                                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter email address" className={inputClass('email')} />
                                <ErrorIcon field="email" />
                            </div>
                            <ErrorMessage field="email" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="font-bold text-on-surface/80 dark:text-white/80 pl-2">
                                Message <span className="text-on-surface/40 dark:text-white/40 font-medium">(Optional)</span>
                            </label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder={isEnquiry ? "Tell us about your child's learning needs or any questions you have..." : "Any special requirements or preferences..."}
                                rows={4}
                                className="w-full px-6 py-4 rounded-2xl bg-on-surface/5 dark:bg-white/5 border border-on-surface/10 dark:border-white/10 focus:border-primary focus:ring-primary/20 focus:ring-2 outline-none transition-all font-medium text-lg resize-none text-on-surface dark:text-white"
                            />
                        </div>

                        <div className="mt-4">
                            <button
                                type="submit"
                                disabled={submitting}
                                className={`w-full py-5 rounded-full bg-primary font-black text-xl text-white shadow-lg cursor-pointer hover:shadow-primary/50 hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 ease-out border border-transparent flex items-center justify-center gap-3 ${submitting ? 'opacity-70 pointer-events-none' : ''}`}
                            >
                                {submitting ? (
                                    <>
                                        <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        <span className="material-symbols-outlined">{isEnquiry ? 'send' : 'payment'}</span>
                                        {isEnquiry ? 'Submit Enquiry' : 'Submit & Proceed to Payment'}
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default EnquiryForm;
