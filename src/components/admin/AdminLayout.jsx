import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, Settings, LogOut, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminLayout = () => {
    const { pathname } = useLocation();
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const menuItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/admin' },
        { icon: <Users size={20} />, label: 'User Management', path: '/admin/users' },
        { icon: <BookOpen size={20} />, label: 'Modules & Lessons', path: '/admin/modules' },
        { icon: <Settings size={20} />, label: 'Settings', path: '/admin/settings' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] flex">
            {/* Sidebar */}
            <aside className="w-80 bg-white border-r border-outline-variant flex flex-col sticky top-0 h-screen z-50">
                <div className="p-8 border-b border-outline-variant flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
                         <span className="font-black text-xl">LK</span>
                    </div>
                    <div>
                        <h2 className="font-black text-xs uppercase tracking-[0.2em] text-on-surface/40">LittleKG</h2>
                        <h1 className="font-black text-lg tracking-tight">Admin Portal</h1>
                    </div>
                </div>

                <nav className="flex-1 p-6 flex flex-col gap-2">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.path || (item.path !== '/admin' && pathname.startsWith(item.path));
                        return (
                            <Link 
                                key={item.path}
                                to={item.path}
                                className={`flex items-center justify-between p-4 rounded-2xl font-black text-sm transition-all ${isActive ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]' : 'text-on-surface/50 hover:bg-primary/5 hover:text-on-surface'}`}
                            >
                                <div className="flex items-center gap-4">
                                   {item.icon}
                                   {item.label}
                                </div>
                                {isActive && <ChevronRight size={16} />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-6 border-t border-outline-variant">
                    <div className="flex items-center gap-4 mb-6 p-2">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-black text-primary">
                            {user?.name?.charAt(0) || 'A'}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="font-black text-sm truncate">{user?.name || 'Admin User'}</p>
                            <p className="text-[10px] font-bold text-on-surface/40 uppercase tracking-widest">{user?.role || 'Administrator'}</p>
                        </div>
                    </div>
                    <button 
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl bg-red-50 text-red-500 font-black text-sm hover:bg-red-100 transition-colors"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-12">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
