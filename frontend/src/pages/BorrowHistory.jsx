import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { History, BookOpen, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const BorrowHistory = () => {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get('/borrow/history');
                setHistory(res.data);
            } catch (err) {
                // Mock history data
                setHistory([
                    { id: 1, bookTitle: 'The Art of Computing', borrowDate: '2026-03-01', returnDate: '2026-03-10', status: 'RETURNED' },
                    { id: 2, bookTitle: 'Stellar Mechanics', borrowDate: '2026-03-12', returnDate: null, status: 'BORROWED' },
                    { id: 3, bookTitle: 'Quantum Flux', borrowDate: '2026-02-15', returnDate: '2026-03-05', status: 'RETURNED' },
                ]);
            }
        };
        fetchHistory();
    }, []);

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
        >
            <div>
                <h1 className="text-4xl font-bold text-white tracking-tight">Borrow History</h1>
                <p className="text-slate-500 mt-2 text-lg">Timeline of your past explorations.</p>
            </div>

            <div className="glass-card glow-border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                                <th className="px-8 py-6">Knowledge Asset</th>
                                <th className="px-8 py-6">Borrow Date</th>
                                <th className="px-8 py-6">Return Date</th>
                                <th className="px-8 py-6">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {history.map((record) => (
                                <tr key={record.id} className="hover:bg-white/[0.02] transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-accent/10 rounded-lg text-accent">
                                                <BookOpen size={16} />
                                            </div>
                                            <span className="text-white font-medium group-hover:text-accent transition-colors">
                                                {record.bookTitle}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-slate-400 font-mono text-xs">{record.borrowDate}</td>
                                    <td className="px-8 py-6 text-slate-400 font-mono text-xs">
                                        {record.returnDate || <span className="text-slate-600">--</span>}
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                                            record.status === 'RETURNED' 
                                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                                            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                        }`}>
                                            {record.status === 'RETURNED' ? (
                                                <span className="flex items-center gap-1"><CheckCircle2 size={12} /> Returned</span>
                                            ) : (
                                                <span className="flex items-center gap-1"><Clock size={12} /> Borrowed</span>
                                            )}
                                        </span>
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

export default BorrowHistory;
