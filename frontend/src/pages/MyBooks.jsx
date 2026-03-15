import React from 'react';
import { motion } from 'framer-motion';
import { Book, Clock, MapPin, RefreshCcw, LogOut } from 'lucide-react';

const MyBooks = () => {
    const borrowedBooks = [
        { id: 1, title: 'Clean Architecture', author: 'Robert C. Martin', dueDate: '2026-03-25', status: 'On Time', location: 'Section A-1' },
        { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', dueDate: '2026-03-20', status: 'Soon', location: 'Section B-4' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12 pb-10"
        >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 text-rose-500 text-[10px] uppercase font-black tracking-[.4em] mb-2 px-1">
                        <span className="w-8 h-[1px] bg-rose-500/30 inline-block"></span> Personal
                    </div>
                    <h1 className="text-5xl font-black text-white tracking-tighter leading-none">My Collection</h1>
                    <p className="text-slate-500 mt-4 text-xl font-medium max-w-xl">Manage your active rentals and track your reading journey.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {borrowedBooks.map((book, idx) => (
                    <motion.div
                        key={book.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="glass-card p-8 glow-border group flex gap-6"
                    >
                        <div className="w-24 h-36 bg-surface-light rounded-2xl shrink-0 shadow-2xl relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black uppercase text-accent/40 tracking-tighter text-center px-2">
                                {book.title}
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col justify-between py-1">
                            <div>
                                <h3 className="text-white text-xl font-bold mb-1 group-hover:text-accent transition-colors">{book.title}</h3>
                                <p className="text-slate-500 text-sm mb-4 font-medium italic">{book.author}</p>
                                
                                <div className="space-y-2">
                                    <div className="flex items-center gap-3 text-slate-400 text-xs">
                                        <Clock size={14} className="text-accent" />
                                        <span>Due: <span className="text-white font-bold">{book.dueDate}</span></span>
                                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${book.status === 'Soon' ? 'bg-amber-500/10 text-amber-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
                                            {book.status}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-400 text-xs">
                                        <MapPin size={14} className="text-rose-500" />
                                        <span>Return to: <span className="text-white font-bold">{book.location}</span></span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4 mt-6">
                                <button className="flex-1 btn-premium py-2.5 text-[10px] uppercase font-black tracking-widest bg-white/5 border border-white/5 hover:bg-accent hover:border-accent">
                                    <RefreshCcw size={14} /> Renew
                                </button>
                                <button className="flex-1 btn-premium py-2.5 text-[10px] uppercase font-black tracking-widest bg-rose-500/10 border border-rose-500/20 text-rose-500 hover:bg-rose-500 hover:text-white">
                                    <LogOut size={14} /> Return
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default MyBooks;
