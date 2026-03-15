import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Calendar, Info, AlertTriangle, CheckCircle } from 'lucide-react';

const FINE_RATE = 2;
const GRACE_PERIOD = 14;

const FineCalculator = () => {
    const [borrowDate, setBorrowDate] = useState('');
    const [returnDate, setReturnDate] = useState(new Date().toISOString().split('T')[0]);
    const [result, setResult] = useState(null);

    const calculate = (e) => {
        e?.preventDefault();
        if (!borrowDate) return;
        const borrow = new Date(borrowDate);
        const ret = new Date(returnDate);
        if (ret < borrow) { return; }
        const totalDays = Math.ceil((ret - borrow) / (1000 * 60 * 60 * 24));
        const overdueDays = Math.max(0, totalDays - GRACE_PERIOD);
        const fine = overdueDays * FINE_RATE;
        const perDayCost = overdueDays > 0 ? FINE_RATE : 0;
        setResult({ totalDays, overdueDays, fine, perDayCost });
    };

    const fineHistory = [
        { book: 'Data Structures Made Easy', borrow: '2026-02-01', returned: '2026-02-20', fine: 12 },
        { book: 'Python Crash Course', borrow: '2026-01-10', returned: '2026-01-24', fine: 0 },
        { book: 'Operating System Concepts', borrow: '2025-12-15', returned: '2026-01-05', fine: 14 },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div>
                <div className="flex items-center gap-2 text-orange-400 text-[10px] uppercase font-black tracking-[.4em] mb-2">
                    <span className="w-6 h-[1px] bg-orange-500/30" /> Library Fine System
                </div>
                <h1 className="text-4xl font-black text-white tracking-tighter">📐 Fine Calculator</h1>
                <p className="text-slate-500 mt-2">Calculate your overdue fine before returning a book.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Calculator Form */}
                <div className="space-y-6">
                    <div className="glass-card glow-border p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-orange-500/10 rounded-xl text-orange-400 border border-orange-500/20">
                                <Calculator size={22} />
                            </div>
                            <div>
                                <h2 className="text-white font-black text-xl">Calculate Fine</h2>
                                <p className="text-slate-500 text-sm">Enter your borrow and return dates</p>
                            </div>
                        </div>

                        <form onSubmit={calculate} className="space-y-5">
                            <div>
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2 block">📅 Borrow Date</label>
                                <input type="date" value={borrowDate} onChange={e => setBorrowDate(e.target.value)} required
                                    className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/10 transition-all" />
                            </div>
                            <div>
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2 block">📅 Return Date (Actual / Today)</label>
                                <input type="date" value={returnDate} onChange={e => setReturnDate(e.target.value)} required
                                    className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/10 transition-all" />
                            </div>
                            <button type="submit" className="w-full py-4 bg-orange-500 hover:bg-orange-400 text-white font-black rounded-xl transition-colors text-base flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20">
                                <Calculator size={18} /> Calculate Fine
                            </button>
                        </form>
                    </div>

                    {/* Fine Rules */}
                    <div className="glass-card p-6 border-white/5">
                        <div className="flex items-center gap-2 mb-4">
                            <Info size={16} className="text-blue-400" />
                            <h3 className="text-white font-bold">Fine Rules</h3>
                        </div>
                        <div className="space-y-3">
                            {[
                                { label: 'Grace Period', value: `${GRACE_PERIOD} days`, color: 'emerald' },
                                { label: 'Fine Rate', value: `₹${FINE_RATE} per day`, color: 'red' },
                                { label: 'Maximum Fine', value: '₹500 per book', color: 'orange' },
                                { label: 'Late Return', value: 'Fine applies from day 15', color: 'yellow' },
                            ].map(r => (
                                <div key={r.label} className="flex items-center justify-between p-3 bg-white/[0.02] rounded-xl border border-white/5">
                                    <span className="text-slate-400 text-sm">{r.label}</span>
                                    <span className={`text-${r.color}-400 font-black text-sm`}>{r.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Result + History */}
                <div className="space-y-6">
                    {/* Result Card */}
                    {result ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className={`glass-card p-8 border ${result.fine > 0 ? 'border-red-500/20 bg-red-500/[0.03]' : 'border-emerald-500/20 bg-emerald-500/[0.03]'}`}
                        >
                            <div className="text-center mb-6">
                                <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl ${result.fine > 0 ? 'bg-red-500/10 border border-red-500/20' : 'bg-emerald-500/10 border border-emerald-500/20'}`}>
                                    {result.fine > 0 ? '⚠️' : '✅'}
                                </div>
                                <h2 className={`text-5xl font-black mb-1 ${result.fine > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                                    ₹{result.fine}
                                </h2>
                                <p className="text-slate-500 font-medium">
                                    {result.fine > 0 ? 'Total fine to be paid' : 'No fine! Returned on time 🎉'}
                                </p>
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-center py-4 border-y border-white/5">
                                <div>
                                    <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest mb-1">Days Kept</p>
                                    <p className="text-white text-2xl font-black">{result.totalDays}</p>
                                </div>
                                <div>
                                    <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest mb-1">Overdue</p>
                                    <p className={`text-2xl font-black ${result.overdueDays > 0 ? 'text-red-400' : 'text-emerald-400'}`}>{result.overdueDays}d</p>
                                </div>
                                <div>
                                    <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest mb-1">Rate</p>
                                    <p className="text-white text-2xl font-black">₹{FINE_RATE}/d</p>
                                </div>
                            </div>
                            {result.fine > 0 && (
                                <div className="mt-5 p-4 bg-red-500/10 rounded-xl border border-red-500/15 text-red-300 text-sm text-center">
                                    Please visit the library desk to clear your fine of <strong>₹{result.fine}</strong> before borrowing more books.
                                </div>
                            )}
                        </motion.div>
                    ) : (
                        <div className="glass-card p-8 flex flex-col items-center justify-center text-center h-64 border-dashed border-white/10">
                            <Calculator size={48} className="text-slate-700 mb-4" />
                            <p className="text-slate-500 font-medium">Enter dates and click Calculate</p>
                            <p className="text-slate-600 text-sm mt-1">Your fine result will appear here</p>
                        </div>
                    )}

                    {/* Fine History */}
                    <div className="glass-card glow-border p-6">
                        <h3 className="text-white font-black mb-4">📋 Your Fine History</h3>
                        <div className="space-y-3">
                            {fineHistory.map((h, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 bg-white/[0.02] rounded-xl border border-white/5">
                                    <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${h.fine > 0 ? 'bg-red-400' : 'bg-emerald-400'}`} />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-white text-sm font-bold truncate">{h.book}</p>
                                        <p className="text-slate-600 text-[10px]">{h.borrow} → {h.returned}</p>
                                    </div>
                                    <span className={`font-black text-sm shrink-0 ${h.fine > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                                        {h.fine > 0 ? `₹${h.fine}` : 'No Fine'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FineCalculator;
