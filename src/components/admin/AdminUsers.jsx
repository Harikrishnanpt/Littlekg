import React, { useState, useEffect, useRef } from 'react';
import { Search, Filter, MoreVertical, Shield, User as UserIcon, X, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminUsers = () => {
    const { api } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: 'parent'
    });

    const [activeDropdown, setActiveDropdown] = useState(null);

    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setActiveDropdown(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await api.get('/admin/users');
            setUsers(response.data.users);
        } catch (err) {
            console.error('Failed to fetch users:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleInvite = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);
        setSuccess(null);

        try {
            await api.post('/admin/users', formData);
            setSuccess(`Success! Credentials sent to ${formData.email}`);
            setFormData({ name: '', email: '', role: 'parent' });
            setTimeout(() => {
                setIsAddModalOpen(false);
                setSuccess(null);
                fetchUsers();
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to create user. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleToggleAccess = async (userId, currentStatus) => {
        setActiveDropdown(null);
        setLoading(true);
        const action = currentStatus ? 'revoke' : 'grant';
        try {
            await api.post('/admin/users/toggle-access', { userId, action });
            fetchUsers();
        } catch (err) {
            console.error('Failed to toggle access:', err);
            setError('Failed to update user access.');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteUser = async (userId, userName) => {
        setActiveDropdown(null);
        if (!window.confirm(`Are you sure you want to PERMANENTLY delete user "${userName}"? This will remove all their progress and records.`)) {
            return;
        }

        setLoading(true);
        try {
            await api.delete(`/admin/users?id=${userId}`);
            fetchUsers();
        } catch (err) {
            console.error('Failed to delete user:', err);
            setError(err.response?.data?.error || 'Failed to delete user.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-10">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-5xl font-black font-headline tracking-tighter mb-2">User Management</h1>
                    <p className="text-on-surface/50 font-medium">Manage parent and admin accounts.</p>
                </div>
                <button 
                    onClick={() => setIsAddModalOpen(true)}
                    className="bg-primary text-white px-8 py-4 rounded-2xl font-black shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95"
                >
                    Add New User
                </button>
            </div>

            {/* Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-on-surface/20 backdrop-blur-md" onClick={() => !submitting && setIsAddModalOpen(false)} />
                    <div className="relative bg-white w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl border border-outline-variant animate-in zoom-in-95 duration-200">
                        <button 
                            onClick={() => setIsAddModalOpen(false)}
                            className="absolute top-8 right-8 text-on-surface/30 hover:text-on-surface"
                            disabled={submitting}
                        >
                            <X size={24} />
                        </button>

                        <div className="mb-8">
                            <h2 className="text-3xl font-black font-headline tracking-tight">Invite New User</h2>
                            <p className="text-on-surface/50 font-bold mt-2">A system password will be generated and emailed.</p>
                        </div>

                        <form onSubmit={handleInvite} className="flex flex-col gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-on-surface/40 px-1">Full Name</label>
                                <input 
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    className="w-full bg-slate-50 border border-outline-variant rounded-2xl px-6 py-4 font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                    placeholder="e.g. John Doe"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-on-surface/40 px-1">Email Address</label>
                                <input 
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    className="w-full bg-slate-50 border border-outline-variant rounded-2xl px-6 py-4 font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                    placeholder="parent@example.com"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-on-surface/40 px-1">System Role</label>
                                <select 
                                    value={formData.role}
                                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                                    className="w-full bg-slate-50 border border-outline-variant rounded-2xl px-6 py-4 font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none cursor-pointer"
                                >
                                    <option value="parent">Parent (Default)</option>
                                    <option value="admin">Administrator</option>
                                </select>
                            </div>

                            {error && (
                                <div className="flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-2xl border border-red-100 animate-in slide-in-from-top-2">
                                    <AlertCircle size={20} />
                                    <p className="text-sm font-bold">{error}</p>
                                </div>
                            )}

                            {success && (
                                <div className="flex items-center gap-3 p-4 bg-green-50 text-green-600 rounded-2xl border border-green-100 animate-in slide-in-from-top-2">
                                    <CheckCircle2 size={20} />
                                    <p className="text-sm font-bold">{success}</p>
                                </div>
                            )}

                            <button 
                                type="submit"
                                disabled={submitting}
                                className="w-full bg-primary text-white py-5 rounded-2xl font-black shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all active:scale-95 disabled:opacity-50 disabled:grayscale flex items-center justify-center gap-3"
                            >
                                {submitting ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        Inviting User...
                                    </>
                                ) : 'Send Invitation Email'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 bg-white border border-outline-variant rounded-2xl p-1 px-4 flex items-center gap-3 shadow-sm">
                    <Search className="text-on-surface/30" />
                    <input 
                        type="text" 
                        placeholder="Search by name or email..." 
                        className="flex-1 bg-transparent py-4 text-sm font-bold focus:outline-none"
                    />
                </div>
                <button className="bg-white border border-outline-variant px-6 py-4 rounded-2xl font-black text-sm flex items-center gap-2 hover:bg-slate-50 transition-colors shadow-sm">
                    <Filter size={18} />
                    Filter
                </button>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-[2.5rem] border border-outline-variant overflow-hidden shadow-sm">
                <div className="overflow-x-auto min-h-[400px]">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-outline-variant/30 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface/40">
                                <th className="px-8 py-6">User</th>
                                <th className="px-8 py-6">Role</th>
                                <th className="px-8 py-6">Plan Status</th>
                                <th className="px-8 py-6">Expiry Date</th>
                                <th className="px-8 py-6">Joined Date</th>
                                <th className="px-8 py-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm font-bold">
                            {users.map((user) => (
                                <tr key={user.id} className="border-b border-outline-variant/30 hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-6 flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${user.role === 'admin' ? 'bg-primary/10 text-primary' : 'bg-blue-50 text-blue-500'}`}>
                                            {user.role === 'admin' ? <Shield size={18} /> : <UserIcon size={18} />}
                                        </div>
                                        <div>
                                            <p className="text-on-surface font-black uppercase tracking-tight">{user.name}</p>
                                            <p className="text-on-surface/40 lowercase font-medium">{user.email}</p>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`px-3 py-1 rounded-full text-[10px] uppercase font-black tracking-widest ${user.role === 'admin' ? 'bg-primary/10 text-primary' : 'bg-blue-50 text-blue-500'}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`px-3 py-1 rounded-full text-[10px] uppercase font-black tracking-widest ${user.is_paid ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                                            {user.is_paid ? (user.subscription_expiry?.includes('2099') ? 'UNLOCKED' : 'PREMIUM') : 'FREE'}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-on-surface">
                                        {user.subscription_expiry ? (
                                            <div className="flex flex-col">
                                                <span>{user.subscription_expiry.includes('2099') ? 'Lifetime' : new Date(user.subscription_expiry).toLocaleDateString()}</span>
                                                {!user.subscription_expiry.includes('2099') && (
                                                    <span className={`text-[10px] font-black ${new Date(user.subscription_expiry) < new Date() ? 'text-red-500' : 'text-green-500'}`}>
                                                        {new Date(user.subscription_expiry) < new Date() ? 'EXPIRED' : 'ACTIVE'}
                                                    </span>
                                                )}
                                            </div>
                                        ) : '-'}
                                    </td>
                                    <td className="px-8 py-6 text-on-surface/40 font-medium">
                                        {new Date(user.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-8 py-6 text-right relative">
                                        <button 
                                            onClick={() => setActiveDropdown(activeDropdown === user.id ? null : user.id)}
                                            className="text-on-surface/20 group-hover:text-on-surface transition-colors p-2 hover:bg-slate-100 rounded-lg"
                                        >
                                            <MoreVertical size={20} />
                                        </button>

                                        {activeDropdown === user.id && (
                                            <div 
                                                ref={dropdownRef}
                                                className="absolute right-8 top-12 z-10 w-48 bg-white border border-outline-variant/30 rounded-2xl shadow-xl p-2 animate-in fade-in zoom-in-95 duration-150"
                                            >
                                                <button 
                                                    onClick={() => handleToggleAccess(user.id, user.is_paid)}
                                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors text-left text-xs font-black uppercase tracking-tight"
                                                >
                                                    {user.is_paid ? (
                                                        <span className="text-red-500">Revoke Access</span>
                                                    ) : (
                                                        <span className="text-green-600">Grant Full Access</span>
                                                    )}
                                                </button>
                                                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors text-left text-xs font-black uppercase tracking-tight text-on-surface/40">
                                                    View Details
                                                </button>
                                                <div className="my-1 border-t border-outline-variant/30" />
                                                <button 
                                                    onClick={() => handleDeleteUser(user.id, user.name)}
                                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 transition-colors text-left text-xs font-black uppercase tracking-tight text-red-500"
                                                >
                                                    Delete Account
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminUsers;
