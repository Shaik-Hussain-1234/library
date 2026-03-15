import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    BookOpen, Clock, Star, TrendingUp, Bell, Calculator,
    BookMarked, ChevronRight, Calendar, AlertTriangle, 
    BookCopy, Search, ExternalLink, Flame, Award, Target
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { BOOKS_BY_STREAM, ALL_BOOKS } from '../data/booksData';
import { useToast } from '../hooks/useToast';

// Fine calculator
const FINE_RATE = 2; // ₹2 per day
const GRACE_PERIOD = 14; // 14 days

const FineCalculatorWidget = () => {
    const [borrowDate, setBorrowDate] = useState('');
    const [returnDate, setReturnDate] = useState(new Date().toISOString().split('T')[0]);
    const [result, setResult] = useState(null);

    const calculate = () => {
        if (!borrowDate) return;
        const borrow = new Date(borrowDate);
        const ret = new Date(returnDate);
        const totalDays = Math.ceil((ret - borrow) / (1000 * 60 * 60 * 24));
        const overdueDays = Math.max(0, totalDays - GRACE_PERIOD);
        const fine = overdueDays * FINE_RATE;
        setResult({ totalDays, overdueDays, fine });
    };

    return (
        <div className="glass-card glow-border p-6 space-y-4">
            <div className="flex items-center gap-3">
                <div className="p-2.5 bg-orange-500/10 rounded-xl text-orange-400 border border-orange-500/20">
                    <Calculator size={18} />
                </div>
                <div>
                    <h3 className="text-white font-bold">Fine Calculator</h3>
                    <p className="text-slate-500 text-xs">₹{FINE_RATE}/day after {GRACE_PERIOD} days</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 block">Borrow Date</label>
                    <input type="date" value={borrowDate} onChange={e => setBorrowDate(e.target.value)}
                        className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-accent/50 transition-colors" />
                </div>
                <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 block">Return Date</label>
                    <input type="date" value={returnDate} onChange={e => setReturnDate(e.target.value)}
                        className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-accent/50 transition-colors" />
                </div>
            </div>

            <button onClick={calculate} className="btn-premium w-full py-3 text-sm">
                Calculate Fine
            </button>

            {result && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-xl border ${result.fine > 0 ? 'bg-red-500/10 border-red-500/20' : 'bg-emerald-500/10 border-emerald-500/20'}`}>
                    <div className="grid grid-cols-3 gap-3 text-center">
                        <div>
                            <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest">Total Days</p>
                            <p className="text-white text-xl font-black">{result.totalDays}</p>
                        </div>
                        <div>
                            <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest">Overdue</p>
                            <p className={`text-xl font-black ${result.overdueDays > 0 ? 'text-red-400' : 'text-emerald-400'}`}>{result.overdueDays}d</p>
                        </div>
                        <div>
                            <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest">Fine</p>
                            <p className={`text-xl font-black ${result.fine > 0 ? 'text-red-400' : 'text-emerald-400'}`}>₹{result.fine}</p>
                        </div>
                    </div>
                    <p className="text-center text-xs mt-2 font-medium">
                        {result.fine === 0
                            ? <span className="text-emerald-400">✅ No fine! Returned on time.</span>
                            : <span className="text-red-400">⚠️ Please pay ₹{result.fine} at the library desk.</span>
                        }
                    </p>
                </motion.div>
            )}
        </div>
    );
};

const StudentDashboard = () => {
    const { user } = useAuth();
    const { addToast } = useToast();
    const stream = user?.stream || 'CSE';
    const streamBooks = BOOKS_BY_STREAM[stream] || BOOKS_BY_STREAM['CSE'];
    const featuredBooks = streamBooks.slice(0, 6);

    const borrowedBooks = [
        { id: 1, title: 'Data Structures Made Easy', author: 'Karumanchi', dueDate: '2026-03-20', daysLeft: 5, borrowDate: '2026-03-06' },
        { id: 2, title: 'Programming in ANSI C', author: 'Balagurusamy', dueDate: '2026-03-18', daysLeft: 3, borrowDate: '2026-03-04' },
    ];

    const notifications = [
        { id: 1, type: 'warning', msg: '"Data Structures Made Easy" due in 5 days', time: '2h ago' },
        { id: 2, type: 'info', msg: '3 new books added in your stream', time: '1d ago' },
        { id: 3, type: 'success', msg: 'Reading streak: 7 days 🔥', time: '1d ago' },
    ];

    const stats = [
        { label: 'Books Borrowed', value: 2, icon: BookCopy, color: 'accent' },
        { label: 'Books Read', value: 12, icon: BookMarked, color: 'emerald' },
        { label: 'Reading Streak', value: '7 🔥', icon: Flame, color: 'orange' },
        { label: 'Study Hours', value: 48, icon: Clock, color: 'purple' },
    ];

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 pb-10">
            {/* Header */}
            <div className="flex items-end justify-between">
                <div>
                    <div className="flex items-center gap-2 text-accent text-[10px] uppercase font-black tracking-[.4em] mb-2">
                        <span className="w-6 h-[1px] bg-accent/30" /> {stream} Student Dashboard
                    </div>
                    <h1 className="text-4xl font-black text-white tracking-tighter">
                        Welcome, {user?.username || 'Student'}! 👋
                    </h1>
                    <p className="text-slate-500 mt-2 text-lg">Your personalized {stream} B.Tech library experience.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <button className="p-3 bg-white/5 rounded-xl border border-white/10 text-slate-400 hover:text-white transition-colors relative">
                            <Bell size={20} />
                            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] font-black flex items-center justify-center">3</span>
                        </button>
                    </div>
                    <Link to="/fine-calculator" className="btn-premium flex items-center gap-2 px-5 py-3 text-sm">
                        <Calculator size={16} /> Fine Calc
                    </Link>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                    <motion.div key={s.label} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}
                        className="glass-card p-5 flex items-center gap-4 glow-border group hover:scale-105 transition-transform">
                        <div className={`p-3 rounded-xl bg-${s.color}-500/10 border border-${s.color}-500/20 text-${s.color}-400`}>
                            <s.icon size={18} />
                        </div>
                        <div>
                            <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest">{s.label}</p>
                            <p className="text-white text-2xl font-black tracking-tight">{s.value}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main content */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Currently Borrowed */}
                    <div className="glass-card glow-border p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-xl font-black text-white">Currently Borrowed</h2>
                            <Link to="/my-books" className="text-accent text-xs font-bold hover:underline flex items-center gap-1">View All <ChevronRight size={12} /></Link>
                        </div>
                        <div className="space-y-4">
                            {borrowedBooks.map(b => (
                                <div key={b.id} className="flex items-center gap-4 p-4 bg-white/[0.02] rounded-xl border border-white/5 hover:border-accent/20 transition-colors group">
                                    <div className="w-10 h-14 bg-accent/10 rounded-lg flex items-center justify-center text-accent shrink-0">
                                        <BookOpen size={18} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-white font-bold truncate group-hover:text-accent transition-colors">{b.title}</p>
                                        <p className="text-slate-500 text-xs italic">{b.author}</p>
                                    </div>
                                    <div className="text-right shrink-0">
                                        <p className={`text-xs font-black ${b.daysLeft <= 3 ? 'text-red-400' : b.daysLeft <= 7 ? 'text-amber-400' : 'text-emerald-400'}`}>
                                            {b.daysLeft}d left
                                        </p>
                                        <p className="text-slate-600 text-[10px]">Due {b.dueDate}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recommended for your stream */}
                    <div className="glass-card glow-border p-6">
                        <div className="flex items-center justify-between mb-5">
                            <div>
                                <h2 className="text-xl font-black text-white">📚 For {stream} Students</h2>
                                <p className="text-slate-500 text-xs mt-1">Recommended books for your stream</p>
                            </div>
                            <Link to="/books" className="text-accent text-xs font-bold hover:underline flex items-center gap-1">Browse All <ChevronRight size={12} /></Link>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {featuredBooks.map((book, i) => (
                                <motion.div key={book.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05 }}
                                    className="group cursor-pointer">
                                    <div className="aspect-[3/4] rounded-xl overflow-hidden mb-2 relative">
                                        <img src={book.coverImageUrl} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                                            <a href={book.readUrl} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
                                                className="w-full flex items-center justify-center gap-1 py-1.5 bg-accent text-white text-[10px] font-black rounded-lg">
                                                <ExternalLink size={10} /> Read
                                            </a>
                                        </div>
                                    </div>
                                    <p className="text-white text-xs font-bold line-clamp-1 group-hover:text-accent transition-colors">{book.title}</p>
                                    <p className="text-slate-500 text-[10px] italic truncate">{book.author}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Reading Progress */}
                    <div className="glass-card glow-border p-6">
                        <h2 className="text-xl font-black text-white mb-5">📈 Reading Progress</h2>
                        <div className="space-y-4">
                            {[
                                { book: 'Data Structures Made Easy', progress: 65, color: 'accent' },
                                { book: 'Programming in ANSI C', progress: 40, color: 'emerald' },
                                { book: 'Higher Engineering Mathematics', progress: 22, color: 'purple' },
                            ].map(item => (
                                <div key={item.book}>
                                    <div className="flex justify-between text-xs mb-1.5">
                                        <span className="text-slate-300 font-medium truncate max-w-[70%]">{item.book}</span>
                                        <span className="text-slate-500 font-bold">{item.progress}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${item.progress}%` }}
                                            transition={{ duration: 1, delay: 0.3 }}
                                            className={`h-full rounded-full bg-${item.color}-500`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Fine Calculator Widget */}
                    <FineCalculatorWidget />

                    {/* Notifications */}
                    <div className="glass-card glow-border p-5">
                        <h3 className="text-white font-black mb-4 flex items-center gap-2">
                            <Bell size={16} className="text-accent" /> Notifications
                        </h3>
                        <div className="space-y-3">
                            {notifications.map(n => (
                                <div key={n.id} className={`flex items-start gap-3 p-3 rounded-xl border ${
                                    n.type === 'warning' ? 'bg-amber-500/5 border-amber-500/15' :
                                    n.type === 'success' ? 'bg-emerald-500/5 border-emerald-500/15' :
                                    'bg-blue-500/5 border-blue-500/15'
                                }`}>
                                    <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                                        n.type === 'warning' ? 'bg-amber-400' :
                                        n.type === 'success' ? 'bg-emerald-400' : 'bg-blue-400'
                                    }`} />
                                    <div>
                                        <p className="text-slate-300 text-xs font-medium leading-snug">{n.msg}</p>
                                        <p className="text-slate-600 text-[10px] mt-0.5">{n.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Study Streak */}
                    <div className="glass-card glow-border p-5 bg-gradient-to-br from-orange-500/5 to-transparent">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2.5 bg-orange-500/10 rounded-xl text-orange-400 border border-orange-500/20">
                                <Flame size={18} />
                            </div>
                            <div>
                                <h3 className="text-white font-black">Study Streak</h3>
                                <p className="text-slate-500 text-xs">Keep it going!</p>
                            </div>
                        </div>
                        <div className="flex items-baseline gap-2 mb-3">
                            <span className="text-5xl font-black text-white">7</span>
                            <span className="text-orange-400 font-bold text-lg">days 🔥</span>
                        </div>
                        <div className="grid grid-cols-7 gap-1">
                            {['M','T','W','T','F','S','S'].map((d, i) => (
                                <div key={i} className="text-center">
                                    <div className={`w-full aspect-square rounded-lg flex items-center justify-center text-[10px] font-black mb-1 ${i < 7 ? 'bg-orange-500/20 text-orange-400' : 'bg-white/5 text-slate-600'}`}>
                                        ✓
                                    </div>
                                    <span className="text-slate-600 text-[9px] font-bold">{d}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="glass-card glow-border p-5">
                        <h3 className="text-white font-black mb-4">Quick Actions</h3>
                        <div className="space-y-2">
                            {[
                                { label: 'Browse All Books', icon: BookOpen, to: '/books' },
                                { label: 'Borrow History', icon: Clock, to: '/history' },
                                { label: 'Fine Calculator', icon: Calculator, to: '/fine-calculator' },
                                { label: 'My Profile', icon: Award, to: '/profile' },
                            ].map(a => (
                                <Link key={a.label} to={a.to}
                                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group border border-transparent hover:border-white/10">
                                    <a.icon size={16} className="text-slate-500 group-hover:text-accent transition-colors" />
                                    <span className="text-slate-400 text-sm font-medium group-hover:text-white transition-colors">{a.label}</span>
                                    <ChevronRight size={14} className="text-slate-600 ml-auto group-hover:text-accent transition-colors" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default StudentDashboard;
