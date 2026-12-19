import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { User, Mail, Lock, Baby, Camera, Loader2, CheckCircle, AlertCircle, Shield, LayoutPanelLeft } from 'lucide-react';

const Profile = () => {
    const { user, updateProfile, updatePassword, mustChangePassword } = useAuth();
    const { isSidebarMode, toggleSidebarMode } = useTheme();
    const [isUpdating, setIsUpdating] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const passwordRef = React.useRef(null);

    // Profile State
    const [profileData, setProfileData] = useState({
        name: '',
        email: '',
        child_name: '',
        child_age: '',
        child_gender: '',
        profile_image: '',
        phone: ''
    });

    // Password State
    const [passwords, setPasswords] = useState({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    useEffect(() => {
        if (mustChangePassword && passwordRef.current) {
            passwordRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [mustChangePassword]);

    useEffect(() => {
        if (user) {
            setProfileData({
                name: user.name || '',
                email: user.email || '',
                child_name: user.child_name || '',
                child_age: user.child_age || '',
                child_gender: user.child_gender || '',
                profile_image: user.profile_image || '',
                phone: user.phone || ''
            });
        }
    }, [user]);

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setIsUpdating(true);
        setErrorMsg('');
        setSuccessMsg('');
        try {
            await updateProfile(profileData);
            setSuccessMsg('Profile updated successfully!');
        } catch (err) {
            setErrorMsg(err.response?.data?.error || 'Failed to update profile.');
        } finally {
            setIsUpdating(false);
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        if (passwords.newPassword !== passwords.confirmPassword) {
            setErrorMsg('New passwords do not match.');
            return;
        }
        setIsUpdating(true);
        setErrorMsg('');
        setSuccessMsg('');
        try {
            await updatePassword(passwords.oldPassword, passwords.newPassword);
            setSuccessMsg('Password changed successfully! You now have full access.');
            setPasswords({ oldPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            setErrorMsg(err.response?.data?.error || 'Failed to change password.');
        } finally {
            setIsUpdating(false);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                setErrorMsg('Image size should be less than 2MB.');
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileData({ ...profileData, profile_image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="min-h-screen pt-32 pb-20 px-8 lg:px-24">
            <div className="max-w-4xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-5xl font-black font-headline tracking-tighter text-on-surface">Your Profile</h1>
                    <p className="text-on-surface/50 font-medium text-lg mt-2">Manage your account and your little learner's details.</p>
                </div>

                {mustChangePassword && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-8 p-10 rounded-[3rem] bg-orange-50 border-2 border-orange-200 flex flex-col md:flex-row items-center gap-8 shadow-xl shadow-orange-100"
                    >
                        <div className="w-20 h-20 bg-orange-200 rounded-3xl flex items-center justify-center text-orange-600 shrink-0">
                            <Lock size={40} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-orange-800 tracking-tight">Access Restricted</h2>
                            <p className="text-orange-700/70 font-bold mt-1 text-lg leading-relaxed">
                                You are using a system-generated password. Please update your password below to secure your account and unlock full access to the platform.
                            </p>
                        </div>
                    </motion.div>
                )}

                {(successMsg || errorMsg) && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`mb-8 p-6 rounded-[2rem] flex items-center gap-4 font-bold border ${successMsg ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'}`}
                    >
                        {successMsg ? <CheckCircle /> : <AlertCircle />}
                        {successMsg || errorMsg}
                    </motion.div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Left: Avatar & Quick Info */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white/70 backdrop-blur-2xl border border-white p-10 rounded-[3rem] shadow-xl text-center relative overflow-hidden group">
                           <div className="relative w-32 h-32 mx-auto mb-6">
                               <div className="w-full h-full rounded-[2.5rem] bg-primary/10 overflow-hidden border-4 border-white shadow-lg">
                                    {profileData.profile_image ? (
                                        <img src={profileData.profile_image} alt="Avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-primary/30">
                                            <User size={64} />
                                        </div>
                                    )}
                               </div>
                               <label className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 active:scale-95 transition-all">
                                   <Camera size={20} />
                                   <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                               </label>
                           </div>
                           <h2 className="text-2xl font-black">{profileData.name || 'User'}</h2>
                           <p className="text-on-surface/40 font-bold text-sm tracking-wider uppercase mb-2">{user?.role}</p>
                           <div className="flex items-center justify-center gap-2 mt-4">
                               <span className={`w-3 h-3 rounded-full ${user?.is_paid ? 'bg-green-500' : 'bg-on-surface/10'}`}></span>
                               <span className="text-xs font-black uppercase tracking-widest text-on-surface/40">
                                   {user?.is_paid ? 'Premium Plan' : 'Free Demo Account'}
                               </span>
                           </div>
                        </div>

                        <div className="bg-primary text-white p-8 rounded-[2.5rem] shadow-xl shadow-primary/20 relative overflow-hidden group">
                             <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
                             <Baby className="mb-4 opacity-50" size={32} />
                             <h3 className="text-xl font-black mb-2">Child's Data</h3>
                             <p className="text-white/70 font-bold text-sm">Personalizing content for:</p>
                             <p className="text-2xl font-black mt-1">{profileData.child_name || 'Not set'}</p>
                        </div>

                        {/* Membership Status Card */}
                        <div className="bg-white/70 backdrop-blur-2xl border border-white p-10 rounded-[3rem] shadow-xl relative overflow-hidden">
                             <h3 className="text-lg font-black mb-6 flex items-center gap-2">
                                 <Shield className="text-primary" size={20} />
                                 Membership
                             </h3>
                             
                             {user?.is_paid ? (
                                 <div className="space-y-6">
                                     <div className="flex flex-col gap-1">
                                         <span className="text-[10px] font-black uppercase tracking-widest text-on-surface/40">Status</span>
                                         <span className="text-green-600 font-black flex items-center gap-2 capitalize">
                                             <CheckCircle size={16} /> Active Premium
                                         </span>
                                     </div>
                                     <div className="flex flex-col gap-1">
                                         <span className="text-[10px] font-black uppercase tracking-widest text-on-surface/40">Days Remaining</span>
                                         <span className="text-4xl font-black text-on-surface tracking-tighter">
                                             {user.subscription_expiry ? (
                                                 Math.max(0, Math.ceil((new Date(user.subscription_expiry) - new Date()) / (1000 * 60 * 60 * 24)))
                                             ) : '∞'} 
                                             <span className="text-lg text-on-surface/30 ml-2">Days</span>
                                         </span>
                                     </div>
                                     <div className="pt-4 border-t border-outline-variant/30">
                                         <p className="text-[10px] font-bold text-on-surface/40 leading-relaxed capitalize">
                                             Valid until: {user.subscription_expiry ? new Date(user.subscription_expiry).toLocaleDateString() : 'Lifetime'}
                                         </p>
                                     </div>
                                 </div>
                             ) : (
                                 <div className="space-y-6">
                                     <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                                         <p className="text-xs font-bold text-orange-700 leading-relaxed">
                                             Your account is currently on a limited trial. Unlock 2,000+ activities today!
                                         </p>
                                     </div>
                                     <button 
                                         onClick={() => window.location.href = '/pricing'}
                                         className="w-full py-4 rounded-2xl bg-primary text-white font-black text-sm shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
                                     >
                                         Upgrade Now
                                     </button>
                                 </div>
                             )}
                        </div>
                    </div>

                    {/* Right: Forms */}
                    <div className="lg:col-span-2 space-y-12">
                        {/* Profile Details Form */}
                        <form onSubmit={handleProfileSubmit} className="bg-white/70 backdrop-blur-2xl border border-white p-10 lg:p-14 rounded-[3rem] shadow-xl">
                            <h3 className="text-2xl font-black mb-10 flex items-center gap-3">
                                <User className="text-primary" />
                                Account & Kid Details
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <h4 className="text-xs font-black uppercase tracking-widest text-primary">Parent Info</h4>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface/40 ml-4">Full Name</label>
                                        <input 
                                            type="text" 
                                            value={profileData.name}
                                            onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                                            className="w-full bg-white border border-outline-variant rounded-2xl py-4 px-6 font-bold text-on-surface focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface/40 ml-4">Email Address</label>
                                        <input 
                                            type="email" 
                                            value={profileData.email}
                                            onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                                            className="w-full bg-white border border-outline-variant rounded-2xl py-4 px-6 font-bold text-on-surface focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface/40 ml-4">Phone Number</label>
                                        <input 
                                            type="tel" 
                                            value={profileData.phone}
                                            onChange={(e) => setProfileData({...profileData, phone: e.target.value.replace(/\D/g, '').slice(0, 10)})}
                                            className="w-full bg-white border border-outline-variant rounded-2xl py-4 px-6 font-bold text-on-surface focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-xs font-black uppercase tracking-widest text-primary">Little Learner Info</h4>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface/40 ml-4">Child's Name</label>
                                        <input 
                                            type="text" 
                                            value={profileData.child_name}
                                            onChange={(e) => setProfileData({...profileData, child_name: e.target.value})}
                                            className="w-full bg-white border border-outline-variant rounded-2xl py-4 px-6 font-bold text-on-surface focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface/40 ml-4">Age</label>
                                            <select 
                                                value={profileData.child_age}
                                                onChange={(e) => setProfileData({...profileData, child_age: e.target.value})}
                                                className="w-full bg-white border border-outline-variant rounded-2xl py-4 px-6 font-bold text-on-surface focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all appearance-none cursor-pointer"
                                            >
                                                <option value="" disabled>Age</option>
                                                {[3, 4, 5, 6, 7, 8].map(age => <option key={age} value={age}>{age} Y</option>)}
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface/40 ml-4">Gender</label>
                                            <select 
                                                value={profileData.child_gender}
                                                onChange={(e) => setProfileData({...profileData, child_gender: e.target.value})}
                                                className="w-full bg-white border border-outline-variant rounded-2xl py-4 px-6 font-bold text-on-surface focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all appearance-none cursor-pointer"
                                            >
                                                <option value="" disabled>Select</option>
                                                <option value="Boy">Boy</option>
                                                <option value="Girl">Girl</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isUpdating}
                                className="w-full mt-10 bg-primary text-white py-5 rounded-3xl font-black text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                                {isUpdating ? <Loader2 className="animate-spin" /> : 'Save Profile Changes'}
                            </button>
                        </form>

                        {/* Security Form */}
                        <form ref={passwordRef} onSubmit={handlePasswordSubmit} className="bg-white/70 backdrop-blur-2xl border border-white p-10 lg:p-14 rounded-[3rem] shadow-xl">
                            <h3 className="text-2xl font-black mb-10 flex items-center gap-3">
                                <Lock className="text-orange-500" />
                                Security & Layout
                            </h3>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface/40 ml-4">Current Password</label>
                                    <input 
                                        type="password" 
                                        required
                                        value={passwords.oldPassword}
                                        onChange={(e) => setPasswords({...passwords, oldPassword: e.target.value})}
                                        className="w-full bg-white border border-outline-variant rounded-2xl py-4 px-6 font-bold text-on-surface focus:outline-none focus:ring-4 focus:ring-orange-500/10 transition-all"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface/40 ml-4">New Password</label>
                                        <input 
                                            type="password" 
                                            required
                                            value={passwords.newPassword}
                                            onChange={(e) => setPasswords({...passwords, newPassword: e.target.value})}
                                            className="w-full bg-white border border-outline-variant rounded-2xl py-4 px-6 font-bold text-on-surface focus:outline-none focus:ring-4 focus:ring-orange-500/10 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface/40 ml-4">Confirm New Password</label>
                                        <input 
                                            type="password" 
                                            required
                                            value={passwords.confirmPassword}
                                            onChange={(e) => setPasswords({...passwords, confirmPassword: e.target.value})}
                                            className="w-full bg-white border border-outline-variant rounded-2xl py-4 px-6 font-bold text-on-surface focus:outline-none focus:ring-4 focus:ring-orange-500/10 transition-all"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Layout Settings */}
                            <div className="mt-10 pt-8 border-t border-outline-variant/30">
                                <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-6 flex items-center gap-2">
                                    <LayoutPanelLeft size={16} />
                                    App Layout
                                </h4>
                                <div className="flex items-center justify-between bg-white border border-outline-variant rounded-2xl py-4 px-6">
                                    <div>
                                        <p className="font-bold text-on-surface">Enable Left Sidebar</p>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-on-surface/40 mt-1">Moves navigation menu to the left side</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={toggleSidebarMode}
                                        className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${isSidebarMode ? 'bg-primary' : 'bg-outline-variant/50'}`}
                                    >
                                        <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform shadow-sm ${isSidebarMode ? 'translate-x-7' : 'translate-x-1'}`} />
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isUpdating}
                                className={`w-full mt-10 text-white py-5 rounded-3xl font-black text-lg shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 ${mustChangePassword ? 'bg-orange-600 shadow-orange-200' : 'bg-on-surface'}`}
                            >
                                {isUpdating ? <Loader2 className="animate-spin" /> : 'Change Password'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
