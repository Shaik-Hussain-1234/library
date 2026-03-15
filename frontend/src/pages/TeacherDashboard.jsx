import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    BookOpen, Users, BookMarked, TrendingUp, Plus, Search,
    Star, ChevronRight, Bell, BookCopy, BarChart3, Calendar,
    CheckCircle2, AlertCircle, Layers
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { ALL_BOOKS, STREAMS_LIST } from '../data/booksData';
import { useToast } from '../hooks/useToast';

const TeacherDashboard = () => {
    const { user } = useAuth();
    const { addToast } = useToast();
    const [searchBook, setSearchBook] = useState('');
    const [selectedStream, setSelectedStream] = useState('CSE');

    const filteredBooks = ALL_BOOKS.filter(b =>
        b.stream === selectedStream &&
        (b.title.toLowerCase().includes(searchBook.toLowerCase()) ||
         b.author.toLowerCase().includes(searchBook.toLowerCase()))
    ).slice(0, 8);

    const stats = [
        { label: 'Total Books', value: '500+', icon: BookOpen, color: 'accent', trend: '+12' },
        { label: 'Active Students', value: '248', icon: Users, color: 'emerald', trend: '+8' },
        { label: 'Books Issued', value: '84', icon: BookCopy, color: 'blue', trend: '+5' },
        { label: 'Overdue Books', value: '7', icon: AlertCircle, color: 'red', trend: '-2' },
    ];

    const recentActivity = [
        { student: 'Ravi Kumar', book: 'Data Structures Made Easy', action: 'Borrowed', time: '10 min ago', stream: 'CSE' },
        { student: 'Priya Sharma', book: 'Signals and Systems', action: 'Returned', time: '1h ago', stream: 'ECE' },
        { student: 'Anita Singh', book: 'Python Crash Course', action: 'Borrowed', time: '2h ago', stream: 'CSE-DS' },
        { student: 'Mohammed Ali', book: 'Power Systems Engineering', action: 'Borrowed', time: '3h ago', stream: 'EEE' },
        { student: 'Deepa Nair', book: 'Fluid Mechanics', action: 'Overdue', time: '1d ago', stream: 'CIVIL' },
    ];

    const overdueStudents = [
        { name: 'Suresh R.', book: 'CLRS Algorithms', daysOverdue: 3, fine: 6 },
        { name: 'Kavya P.', book: 'Digital Electronics', daysOverdue: 5, fine: 10 },
        { name: 'Deepa N.', book: 'Fluid Mechanics', daysOverdue: 8, fine: 16 },
    ];

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-10">
            {/* Header */}
            <div className="flex items-end justify-between">
                <div>
                    <div className="flex items-center gap-2 text-purple-400 text-[10px] uppercase font-black tracking-[.4em] mb-2">
                        <span className="w-6 h-[1px] bg-purple-500/30" /> Faculty Dashboard
                    </div>
                    <h1 className="text-4xl font-black text-white tracking-tighter">
                        Welcome, Prof. {user?.username || 'Teacher'}! 👨‍🏫
                    </h1>
                    <p className="text-slate-500 mt-2 text-lg">Manage students, recommend books, and track library activity.</p>
                </div>
                <div className="flex gap-3">
                    <button className="relative p-3 bg-white/5 rounded-xl border border-white/10 text-slate-400 hover:text-white transition-colors">
                        <Bell size={20} />
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] font-black flex items-center justify-center">7</span>
                    </button>
                    <button onClick={() => addToast('Feature coming soon!', 'info')} className="btn-premium flex items-center gap-2 px-5 py-3 text-sm bg-purple-600 hover:bg-purple-500">
                        <Plus size={16} /> Issue Book
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                    <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                        className="glass-card glow-border p-5 group hover:scale-105 transition-transform">
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest">{s.label}</p>
                            <span className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${s.color === 'red' ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'}`}>{s.trend}</span>
                        </div>
                        <div className="flex items-end justify-between">
                            <p className="text-white text-3xl font-black">{s.value}</p>
                            <div className={`p-2.5 rounded-xl bg-${s.color}-500/10 border border-${s.color}-500/20 text-${s.color}-400`}>
                                <s.icon size={18} />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Activity + Books */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Student Activity Feed */}
                    <div className="glass-card glow-border p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-xl font-black text-white">Live Student Activity</h2>
                            <span className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Live
                            </span>
                        </div>
                        <div className="space-y-3">
                            {recentActivity.map((a, i) => (
                                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.06 }}
                                    className="flex items-center gap-4 p-4 bg-white/[0.02] rounded-xl border border-white/5 hover:border-white/10 transition-colors group">
                                    <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent font-black text-sm shrink-0">
                                        {a.student.charAt(0)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-white text-sm font-bold truncate">{a.student}
                                            <span className="text-slate-600 font-normal"> · </span>
                                            <span className="text-slate-400 font-normal text-xs">{a.book}</span>
                                        </p>
                                        <div className="flex items-center gap-2 mt-0.5">
                                            <span className={`text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded ${
                                                a.action === 'Borrowed' ? 'bg-blue-500/10 text-blue-400' :
                                                a.action === 'Returned' ? 'bg-emerald-500/10 text-emerald-400' :
                                                'bg-red-500/10 text-red-400'
                                            }`}>{a.action}</span>
                                            <span className="text-slate-600 text-[9px] font-bold uppercase">{a.stream}</span>
                                        </div>
                                    </div>
                                    <p className="text-slate-600 text-[10px] shrink-0">{a.time}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Browse & Recommend Books */}
                    <div className="glass-card glow-border p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-black text-white">📚 Find & Recommend Books</h2>
                            <Link to="/books" className="text-accent text-xs font-bold hover:underline">Full Library →</Link>
                        </div>
                        {/* Stream Filter */}
                        <div className="flex gap-2 flex-wrap mb-4">
                            {['CSE','ECE','EEE','CIVIL','MECH','CSE-AIML','CSE-DS','CSE-CS'].map(s => (
                                <button key={s} onClick={() => setSelectedStream(s)}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                                        selectedStream === s ? 'bg-accent/10 text-accent border-accent/30' : 'bg-white/5 text-slate-500 border-white/10 hover:text-white'
                                    }`}>{s}</button>
                            ))}
                        </div>
                        {/* Search */}
                        <div className="relative mb-4">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                            <input value={searchBook} onChange={e => setSearchBook(e.target.value)}
                                placeholder="Search books..."
                                className="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accent/40 transition-colors" />
                        </div>
                        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                            {filteredBooks.map(b => (
                                <div key={b.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group">
                                    <img src={b.coverImageUrl} alt={b.title} className="w-8 h-10 rounded object-cover shrink-0" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-white text-sm font-bold truncate">{b.title}</p>
                                        <p className="text-slate-500 text-xs italic truncate">{b.author}</p>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                        <span className={`text-[9px] font-black px-1.5 py-0.5 rounded ${b.availableCopies > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                                            {b.availableCopies > 0 ? 'Available' : 'Out'}
                                        </span>
                                        <button onClick={() => addToast(`📌 "${b.title}" recommended to ${selectedStream} students!`, 'success')}
                                            className="text-[10px] font-black text-accent hover:underline">Recommend</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-6">
                    {/* Overdue Books */}
                    <div className="glass-card glow-border p-5 bg-red-500/[0.03]">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="p-2 bg-red-500/10 rounded-xl text-red-400 border border-red-500/20">
                                <AlertCircle size={16} />
                            </div>
                            <h3 className="text-white font-black">Overdue Books</h3>
                        </div>
                        <div className="space-y-3">
                            {overdueStudents.map(o => (
                                <div key={o.name} className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
                                    <div className="flex justify-between items-start">
                                        <p className="text-white text-sm font-bold">{o.name}</p>
                                        <span className="text-red-400 text-xs font-black">₹{o.fine}</span>
                                    </div>
                                    <p className="text-slate-500 text-xs truncate mt-0.5">{o.book}</p>
                                    <p className="text-red-400/70 text-[10px] mt-1 font-bold">{o.daysOverdue} days overdue</p>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => addToast('Reminder emails sent to all overdue students!', 'success')}
                            className="w-full mt-4 py-2.5 border border-red-500/20 text-red-400 rounded-xl text-sm font-bold hover:bg-red-500/10 transition-colors">
                            Send All Reminders
                        </button>
                    </div>

                    {/* Library Stats Chart (visual) */}
                    <div className="glass-card glow-border p-5">
                        <div className="flex items-center gap-2 mb-4">
                            <BarChart3 size={16} className="text-accent" />
                            <h3 className="text-white font-black">Books by Stream</h3>
                        </div>
                        <div className="space-y-3">
                            {[
                                { stream: 'CSE', count: 50, max: 50 },
                                { stream: 'ECE', count: 35, max: 50 },
                                { stream: 'EEE', count: 20, max: 50 },
                                { stream: 'Civil', count: 20, max: 50 },
                                { stream: 'Mech', count: 20, max: 50 },
                                { stream: 'AI/ML', count: 18, max: 50 },
                            ].map(item => (
                                <div key={item.stream}>
                                    <div className="flex justify-between mb-1 text-xs">
                                        <span className="text-slate-400 font-medium">{item.stream}</span>
                                        <span className="text-slate-600 font-bold">{item.count}+</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(item.count / item.max) * 100}%` }}
                                            transition={{ duration: 1, delay: 0.5 }}
                                            className="h-full rounded-full bg-accent"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="glass-card glow-border p-5">
                        <h3 className="text-white font-black mb-4">Quick Actions</h3>
                        <div className="space-y-2">
                            {[
                                { label: 'Full Book Catalog', icon: BookOpen, to: '/books' },
                                { label: 'Student List', icon: Users, to: '/admin' },
                                { label: 'Issue a Book', icon: BookCopy, to: '/my-books' },
                            ].map(a => (
                                <Link key={a.label} to={a.to}
                                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group border border-transparent hover:border-white/10">
                                    <a.icon size={15} className="text-slate-500 group-hover:text-accent transition-colors" />
                                    <span className="text-slate-400 text-sm group-hover:text-white transition-colors">{a.label}</span>
                                    <ChevronRight size={13} className="ml-auto text-slate-600 group-hover:text-accent" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default TeacherDashboard;
