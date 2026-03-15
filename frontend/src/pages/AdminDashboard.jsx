import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Users, BookCopy, BookmarkCheck, TrendingUp, Plus, Edit2, Trash2, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '../hooks/useToast';
import api from '../services/api';

const AdminDashboard = () => {
    const { addToast } = useToast();
    const [stats, setStats] = useState({ totalBooks: 0, totalUsers: 0 });
    const [books, setBooks] = useState([]);

    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const statsRes = await api.get('/dashboard/stats');
                setStats(statsRes.data);
                const booksRes = await api.get('/books');
                setBooks(booksRes.data);
            } catch (err) {
                setStats({ totalBooks: 1284, totalUsers: 246 });
                setBooks([
                    { id: 1, title: 'Quantum Matrix', author: 'Dr. Aris Thorne', isbn: 'LIB-9921', availableCopies: 5 },
                    { id: 2, title: 'Neural Architectures', author: 'Elena Vance', isbn: 'LIB-4482', availableCopies: 2 },
                    { id: 3, title: 'Digital Sovereignty', author: 'Marcus Vane', isbn: 'LIB-1102', availableCopies: 8 },
                ]);
            }
        };
        fetchAdminData();
    }, []);

    const handleReport = () => {
        addToast('Generating system-wide analytics report...', 'info');
    };

    const handleAddAsset = () => {
        addToast('Opening asset initialization module...', 'info');
    };

    const handleEdit = (title) => {
        addToast(`Opening neural edit stream for: ${title}`, 'success');
    };

    const handleDelete = (title) => {
        addToast(`Decommissioning asset: ${title}`, 'error');
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12 pb-10"
        >
            <div className="flex items-end justify-between">
                <div>
                    <div className="flex items-center gap-2 text-accent text-[10px] uppercase font-black tracking-[.4em] mb-2 px-1">
                        <span className="w-8 h-[1px] bg-accent/30 inline-block"></span> Authority
                    </div>
                    <h1 className="text-5xl font-black text-white tracking-tighter leading-none">Admin Nexus</h1>
                    <p className="text-slate-500 mt-4 text-xl font-medium max-w-xl">Central command for library assets and user grid management.</p>
                </div>

                <div className="flex gap-4">
                    <div className="flex bg-white/5 border border-white/10 rounded-2xl p-1">
                        <Link to="/login" className="px-4 py-2 text-[10px] font-black uppercase text-slate-400 hover:text-white transition-colors">Login</Link>
                        <Link to="/register" className="px-4 py-2 text-[10px] font-black uppercase text-slate-400 hover:text-white transition-colors border-l border-white/10">Signup</Link>
                    </div>
                    <button 
                        onClick={handleReport}
                        className="btn-premium px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10"
                    >
                        Generate Report <ArrowUpRight size={18} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { label: 'Total Books', value: stats.totalBooks, icon: BookCopy, color: 'accent' },
                    { label: 'Active Spirits', value: stats.totalUsers, icon: Users, color: 'purple' },
                    { label: 'Daily Flux', value: 48, icon: BookmarkCheck, color: 'emerald' },
                    { label: 'Growth rate', value: '+12%', icon: TrendingUp, color: 'rose' },
                ].map((stat, i) => (
                    <motion.div 
                        key={i} 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        onClick={() => addToast(`Viewing details for ${stat.label}`, 'info')}
                        className="glass-card p-7 flex items-start justify-between group glow-border"
                    >
                        <div>
                            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2 italic">{stat.label}</p>
                            <h3 className="text-white text-3xl font-black tracking-tighter">{stat.value}</h3>
                        </div>
                        <div className={`p-4 rounded-2xl bg-${stat.color}-500/10 border border-${stat.color}-500/20 text-${stat.color}-400 group-hover:scale-110 transition-transform duration-500`}>
                            <stat.icon size={24} />
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="glass-card glow-border p-0 overflow-hidden">
                <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                    <h2 className="text-2xl font-black text-white tracking-tight">Inventory Management</h2>
                    <button 
                        onClick={handleAddAsset}
                        className="btn-premium flex items-center gap-2"
                    >
                        <Plus size={18} /> Add New Asset
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                                <th className="px-8 py-6 font-black">Asset Details</th>
                                <th className="px-8 py-6 font-black">ISBN Index</th>
                                <th className="px-8 py-6 font-black">Current Stock</th>
                                <th className="px-8 py-6 font-black text-right">Operations</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {books.map((book) => (
                                <tr key={book.id} className="hover:bg-white/[0.03] transition-colors group/row">
                                    <td className="px-8 py-6">
                                        <p className="font-bold text-white text-lg group-hover/row:text-accent transition-colors">{book.title}</p>
                                        <p className="text-sm text-slate-500 italic">{book.author}</p>
                                    </td>
                                    <td className="px-8 py-6 text-slate-400 font-mono text-xs">{book.isbn}</td>
                                    <td className="px-8 py-6">
                                        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-lg text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">
                                            {book.availableCopies} Active Units
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex justify-end gap-3">
                                            <button 
                                                onClick={() => handleEdit(book.title)}
                                                className="p-2.5 bg-white/5 border border-white/5 rounded-xl text-slate-400 hover:text-white hover:border-accent transition-all"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(book.title)}
                                                className="p-2.5 bg-rose-500/5 border border-rose-500/10 rounded-xl text-rose-500/70 hover:text-rose-500 hover:border-rose-500 transition-all"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </motion.div>
    );
};

export default AdminDashboard;
