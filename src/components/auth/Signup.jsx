import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, Loader2 } from 'lucide-react';
import AuthBackground from './AuthBackground';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [childName, setChildName] = useState('');
    const [childAge, setChildAge] = useState('');
    const [childGender, setChildGender] = useState('');
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await signup(name, email, password, childName, childAge, childGender, phone);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to create account. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden bg-white">
            <AuthBackground />

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md z-10"
            >
                <div className="bg-white/70 backdrop-blur-2xl border border-white/50 rounded-[2.5rem] p-10 shadow-2xl shadow-primary/5">
                    <div className="flex flex-col items-center gap-4 mb-10">
                        <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                            <UserPlus size={40} />
                        </div>
                        <h1 className="text-4xl font-black font-headline tracking-tighter text-on-surface">Join LittleKG</h1>
                        <p className="text-on-surface/50 font-medium text-center">Start your child's magical learning adventure today!</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 text-red-500 p-4 rounded-2xl mb-6 text-sm font-bold border border-red-100 flex items-center gap-2">
                             <span className="material-symbols-outlined text-lg">error</span>
                             {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-on-surface/40 ml-4">Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-5 top-1/2 -translate-y-1/2 text-on-surface/30 group-focus-within:text-primary transition-colors" size={20} />
                                    <input 
                                        type="text" 
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="John Doe"
                                        required
                                        autoComplete="name"
                                        className="w-full bg-white border border-outline-variant rounded-2xl py-4 flex pl-14 pr-6 font-bold text-on-surface placeholder:text-on-surface/20 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
                                    />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-on-surface/40 ml-4">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-on-surface/30 group-focus-within:text-primary transition-colors" size={20} />
                                    <input 
                                        type="email" 
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="hello@example.com"
                                        required
                                        autoComplete="email"
                                        className="w-full bg-white border border-outline-variant rounded-2xl py-4 flex pl-14 pr-6 font-bold text-on-surface placeholder:text-on-surface/20 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
                                    />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-on-surface/40 ml-4">Phone Number</label>
                            <div className="relative group">
                                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-on-surface/30 group-focus-within:text-primary transition-colors material-symbols-outlined">call</span>
                                    <input 
                                        type="tel" 
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                        placeholder="10-digit mobile number"
                                        required
                                        className="w-full bg-white border border-outline-variant rounded-2xl py-4 flex pl-14 pr-6 font-bold text-on-surface placeholder:text-on-surface/20 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
                                    />
                            </div>
                        </div>

                        <div className="space-y-2">
                             <label className="text-xs font-black uppercase tracking-widest text-on-surface/40 ml-4">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-on-surface/30 group-focus-within:text-primary transition-colors" size={20} />
                                    <input 
                                        type="password" 
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Minimum 8 characters"
                                        required
                                        autoComplete="new-password"
                                        className="w-full bg-white border border-outline-variant rounded-2xl py-4 flex pl-14 pr-6 font-bold text-on-surface placeholder:text-on-surface/20 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
                                    />
                            </div>
                        </div>

                        {/* Kid Details Section */}
                        <div className="pt-4 border-t border-outline-variant/30 mt-2">
                             <h3 className="text-sm font-black uppercase tracking-widest text-primary ml-4 mb-4">Little Learner Details</h3>
                             
                             <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface/40 ml-4">Child's Name</label>
                                    <input 
                                        type="text" 
                                        value={childName}
                                        onChange={(e) => setChildName(e.target.value)}
                                        placeholder="Enter child's name"
                                        required
                                        className="w-full bg-on-surface/5 border border-transparent rounded-2xl py-4 px-6 font-bold text-on-surface placeholder:text-on-surface/20 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:bg-white focus:border-primary transition-all"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface/40 ml-4">Child's Age</label>
                                        <select 
                                            value={childAge}
                                            onChange={(e) => setChildAge(e.target.value)}
                                            required
                                            className="w-full bg-on-surface/5 border border-transparent rounded-2xl py-4 px-6 font-bold text-on-surface focus:outline-none focus:ring-4 focus:ring-primary/10 focus:bg-white focus:border-primary transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="" disabled>Select Age</option>
                                            {[3, 4, 5, 6, 7, 8].map(age => (
                                                <option key={age} value={age}>{age} Years</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface/40 ml-4">Child's Gender</label>
                                        <div className="flex bg-on-surface/5 p-1 rounded-2xl border border-transparent group-focus-within:border-primary transition-all">
                                            {['Boy', 'Girl'].map((g) => (
                                                <button
                                                    key={g}
                                                    type="button"
                                                    onClick={() => setChildGender(g)}
                                                    className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${childGender === g ? 'bg-white text-primary shadow-sm' : 'text-on-surface/40 mt-0'}`}
                                                >
                                                    {g}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                             </div>
                        </div>

                        <button 
                            disabled={isLoading}
                            type="submit" 
                            className="bg-primary hover:bg-primary-hover text-white rounded-2xl py-5 font-black text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:pointer-events-none mt-4"
                        >
                            {isLoading ? <Loader2 className="animate-spin" /> : 'Create Account'}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-on-surface/40 font-bold">
                        Already have an account? <Link to="/login" className="text-primary hover:underline">Log in</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Signup;
