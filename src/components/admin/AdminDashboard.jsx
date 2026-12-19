import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, CreditCard, TrendingUp, ArrowUpRight, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const StatCard = ({ icon, label, value, trend, color, isLoading }) => (
    <div className="bg-white p-8 rounded-[2rem] border border-outline-variant shadow-sm flex flex-col gap-6">
        <div className="flex justify-between items-start">
            <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center`}>
                {icon}
            </div>
            {!isLoading && (
                <div className={`flex items-center gap-1 px-3 py-1 ${trend?.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'} rounded-full text-xs font-black`}>
                    <TrendingUp size={12} />
                    {trend}
                </div>
            )}
        </div>
        <div>
            <p className="text-xs font-black uppercase tracking-widest text-on-surface/40 mb-1">{label}</p>
            {isLoading ? (
                <div className="h-10 w-24 bg-slate-100 animate-pulse rounded-lg"></div>
            ) : (
                <h3 className="text-4xl font-black font-headline tracking-tighter">{value}</h3>
            )}
        </div>
    </div>
);

const AdminDashboard = () => {
    const { api } = useAuth();
    const [stats, setStats] = useState(null);
    const [recentSubs, setRecentSubs] = useState([]);
    const [popularModules, setPopularModules] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/admin/stats');
                setStats(response.data.stats);
                setRecentSubs(response.data.recentSubscriptions);
                setPopularModules(response.data.popularModules);
            } catch (error) {
                console.error('Error fetching admin stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    };

    return (
        <div className="flex flex-col gap-12">
            <div>
                <h1 className="text-5xl font-black font-headline tracking-tighter mb-2">Platform Overview</h1>
                <p className="text-on-surface/50 font-medium">Real-time statistics and platform health.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <StatCard 
                    icon={<Users className="text-blue-500" />} 
                    label="Total Students" 
                    value={stats?.totalStudents || 0} 
                    trend="+12%" 
                    color="bg-blue-50"
                    isLoading={loading}
                />
                <StatCard 
                    icon={<BookOpen className="text-purple-500" />} 
                    label="Active Courses" 
                    value={stats?.activeCourses || 0} 
                    trend="+2" 
                    color="bg-purple-50"
                    isLoading={loading}
                />
                <StatCard 
                    icon={<CreditCard className="text-orange-500" />} 
                    label="Monthly Revenue" 
                    value={formatCurrency(stats?.monthlyRevenue || 0)} 
                    trend={stats?.revenueTrend || '0%'} 
                    color="bg-orange-50"
                    isLoading={loading}
                />
                <StatCard 
                    icon={<ArrowUpRight className="text-green-500" />} 
                    label="Completion Rate" 
                    value={stats?.completionRate || '0%'} 
                    trend="+5%" 
                    color="bg-green-50"
                    isLoading={loading}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Subscriptions */}
                <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-outline-variant p-10 overflow-hidden">
                    <div className="flex justify-between items-center mb-10">
                        <h2 className="text-2xl font-black font-headline">Recent Subscriptions</h2>
                        <button className="text-primary font-black text-sm hover:underline">View All</button>
                    </div>
                    
                    {loading ? (
                        <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" /></div>
                    ) : (
                        <div className="flex flex-col gap-6">
                            {recentSubs.length > 0 ? recentSubs.map((sub) => (
                                <div key={sub.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-400">
                                            {sub.parent_name[0]}
                                        </div>
                                        <div>
                                            <p className="font-black text-on-surface">{sub.parent_name}</p>
                                            <p className="text-xs font-bold text-on-surface/40 uppercase tracking-widest">
                                                {sub.plan_name} • {formatCurrency(sub.amount)}
                                            </p>
                                        </div>
                                    </div>
                                    <span className={`px-4 py-1.5 rounded-full ${sub.status === 'successful' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'} text-[10px] font-black uppercase tracking-widest`}>
                                        {sub.status}
                                    </span>
                                </div>
                            )) : (
                                <p className="text-center py-10 text-on-surface/40 font-bold">No recent subscriptions found.</p>
                            )}
                        </div>
                    )}
                </div>

                {/* Popular Modules */}
                <div className="bg-white rounded-[2.5rem] border border-outline-variant p-10">
                     <h2 className="text-2xl font-black font-headline mb-10">Popular Modules</h2>
                     <div className="flex flex-col gap-8">
                        {popularModules.map((module, i) => (
                            <div key={i} className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <p className="font-black text-on-surface">{module.title}</p>
                                    <p className="text-xs font-bold text-on-surface/40">{module.completion_count} Conversions</p>
                                </div>
                                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                     <div 
                                        className={`h-full ${i === 0 ? 'bg-blue-500' : i === 1 ? 'bg-purple-500' : 'bg-orange-500'}`} 
                                        style={{ width: `${Math.min(100, (module.completion_count / 10) * 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                     </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
