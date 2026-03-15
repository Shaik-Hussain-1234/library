import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard, Library, BookOpen, History, ShieldCheck, Settings,
    LogOut, ChevronLeft, ChevronRight, Book, Calculator, GraduationCap,
    Users, BookMarked, BarChart3, Bell
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const STREAM_COLORS = {
    CSE: 'from-blue-500/20 to-blue-600/10 border-blue-500/20',
    ECE: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/20',
    EEE: 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/20',
    CIVIL: 'from-orange-500/20 to-orange-600/10 border-orange-500/20',
    MECH: 'from-gray-500/20 to-gray-600/10 border-gray-500/20',
    'CSE-AIML': 'from-purple-500/20 to-purple-600/10 border-purple-500/20',
    'CSE-DS': 'from-pink-500/20 to-pink-600/10 border-pink-500/20',
    'CSE-CS': 'from-red-500/20 to-red-600/10 border-red-500/20',
};

const Sidebar = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isStudent = user?.role === 'student' || !user?.role;
    const isTeacher = user?.role === 'teacher';
    const isAdmin = user?.role === 'admin';

    const studentMenu = [
        { name: 'My Dashboard', icon: LayoutDashboard, path: '/student-dashboard' },
        { name: 'Browse Library', icon: Library, path: '/books' },
        { name: 'My Books', icon: BookOpen, path: '/my-books' },
        { name: 'Borrow History', icon: History, path: '/history' },
        { name: 'Fine Calculator', icon: Calculator, path: '/fine-calculator' },
        { name: 'Settings', icon: Settings, path: '/settings' },
    ];

    const teacherMenu = [
        { name: 'Teacher Dashboard', icon: LayoutDashboard, path: '/teacher-dashboard' },
        { name: 'Full Catalog', icon: Library, path: '/books' },
        { name: 'Issue Books', icon: BookMarked, path: '/my-books' },
        { name: 'Student Activity', icon: Users, path: '/history' },
        { name: 'Admin Panel', icon: ShieldCheck, path: '/admin' },
        { name: 'Settings', icon: Settings, path: '/settings' },
    ];

    const adminMenu = [
        { name: 'Admin Panel', icon: ShieldCheck, path: '/admin' },
        { name: 'Browse Books', icon: Library, path: '/books' },
        { name: 'Fine Calculator', icon: Calculator, path: '/fine-calculator' },
        { name: 'Settings', icon: Settings, path: '/settings' },
    ];

    const menuItems = isAdmin ? adminMenu : isTeacher ? teacherMenu : studentMenu;
    const roleLabel = isAdmin ? '🛡️ Admin' : isTeacher ? '👨‍🏫 Teacher' : `🎓 ${user?.stream || 'Student'}`;
    const roleColor = isAdmin ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' :
                      isTeacher ? 'text-purple-400 bg-purple-500/10 border-purple-500/20' :
                      'text-accent bg-accent/10 border-accent/20';

    const streamGradient = (isStudent && user?.stream && STREAM_COLORS[user.stream]) || 'from-accent/10 to-transparent border-accent/10';

    return (
        <motion.aside
            initial={false}
            animate={{ width: isCollapsed ? '80px' : '280px' }}
            className="fixed left-0 top-0 h-screen bg-sidebar/80 backdrop-blur-2xl border-r border-white/5 flex flex-col z-50 shadow-2xl"
        >
            {/* Logo */}
            <div className="p-5 flex items-center gap-3">
                <div className="w-10 h-10 bg-accent rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-accent/20">
                    <Book className="text-white w-5 h-5" />
                </div>
                {!isCollapsed && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <span className="text-white font-black text-xl tracking-tight">Libris<span className="text-accent">.</span></span>
                        <p className="text-slate-600 text-[9px] uppercase font-black tracking-widest -mt-0.5">Smart Library</p>
                    </motion.div>
                )}
            </div>

            {/* Collapse toggle */}
            <button onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-3 top-20 w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white border-2 border-[#080810] hover:scale-110 transition-transform z-10">
                {isCollapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
            </button>

            {/* User role card */}
            {!isCollapsed && (
                <div className={`mx-4 mb-2 p-3 rounded-xl bg-gradient-to-br ${streamGradient} border`}>
                    <p className="text-white font-black text-sm leading-none">{user?.username || 'User'}</p>
                    <span className={`inline-block mt-1.5 px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest border ${roleColor}`}>
                        {roleLabel}
                    </span>
                </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto custom-scrollbar">
                {menuItems.map(item => (
                    <NavLink key={item.name} to={item.path}
                        className={({ isActive }) => isActive ? 'sidebar-link-active' : 'sidebar-link'}>
                        <item.icon size={20} className="shrink-0" />
                        {!isCollapsed && <span className="font-semibold whitespace-nowrap text-sm">{item.name}</span>}
                    </NavLink>
                ))}
            </nav>

            {/* Bottom: profile + logout */}
            <div className="p-3 mt-auto border-t border-white/5 space-y-1">
                <NavLink to="/profile"
                    className={({ isActive }) => isActive ? 'sidebar-link-active' : 'sidebar-link'}>
                    <GraduationCap size={20} className="shrink-0" />
                    {!isCollapsed && <span className="font-semibold text-sm">Profile</span>}
                </NavLink>
                <button onClick={handleLogout} className="sidebar-link w-full text-red-400 hover:bg-red-500/10 hover:text-red-300">
                    <LogOut size={20} className="shrink-0" />
                    {!isCollapsed && <span className="font-semibold text-sm">Logout</span>}
                </button>
            </div>
        </motion.aside>
    );
};

export default Sidebar;
