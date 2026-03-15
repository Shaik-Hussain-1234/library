import React from 'react';
import {
    Users,
    BookCopy,
    BookmarkCheck,
    Library,
    ArrowUpRight,
    Clock,
    ExternalLink,
    ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, color, trend, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ y: -8, scale: 1.02 }}
        className="glass-card p-7 flex items-start justify-between group glow-border cursor-pointer select-none"
    >
        <div className="relative z-10">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2 italic">{title}</p>
            <h3 className="text-white text-4xl font-extrabold tracking-tighter mb-4">{value}</h3>
            <div className="flex items-center gap-2">
                <span className={`flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-lg ${trend > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                    {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
                </span>
                <span className="text-slate-600 text-[9px] uppercase font-bold tracking-widest">Growth rate</span>
            </div>
        </div>
        <div className={`p-5 rounded-[2rem] bg-${color}-500/10 border border-${color}-500/20 text-${color}-400 group-hover:scale-110 transition-transform duration-500 shadow-2xl shadow-${color}-500/10`}>
            <Icon size={28} />
        </div>
    </motion.div>
);

const DashboardHome = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const stats = [
        { title: 'Total Books', value: '1,284', icon: Library, color: 'accent', trend: 12 },
        { title: 'Books Borrowed', value: '452', icon: BookCopy, color: 'blue', trend: 8 },
        { title: 'Available Books', value: '832', icon: BookmarkCheck, color: 'emerald', trend: -3 },
        { title: 'Active Users', value: '246', icon: Users, color: 'purple', trend: 15 },
    ];

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-12 pb-10"
        >
            {/* Welcome Header */}
            <div className="flex items-end justify-between">
                <motion.div variants={itemVariants}>
                    <div className="flex items-center gap-2 text-accent text-[10px] uppercase font-black tracking-[.4em] mb-2 px-1">
                        <span className="w-8 h-[1px] bg-accent/30 inline-block"></span> Insights
                    </div>
                    <h1 className="text-5xl font-black text-white tracking-tighter leading-none">System Intelligence</h1>
                    <p className="text-slate-500 mt-4 text-xl font-medium max-w-xl">Welcome back, <span className="text-white italic">Administrator</span>. Here is the real-time status of your elite library infrastructure.</p>
                </motion.div>

                <motion.button
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-premium px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10"
                >
                    Detailed Analytics <ChevronRight size={18} />
                </motion.button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((stat, idx) => (
                    <StatCard key={stat.title} {...stat} index={idx} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Recent Activity */}
                <motion.div variants={itemVariants} className="lg:col-span-2 glass-card p-10 glow-border group">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h2 className="text-2xl font-black text-white tracking-tight">Flux Streams</h2>
                            <p className="text-slate-500 text-sm mt-1">Live updates of borrowing transactions</p>
                        </div>
                        <button className="p-3 bg-white/5 rounded-2xl border border-white/5 text-slate-400 hover:text-white transition-all">
                            <ExternalLink size={20} />
                        </button>
                    </div>

                    <div className="space-y-4">
                        {[1, 2, 3].map((item, idx) => (
                            <motion.div
                                key={item}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + (idx * 0.1) }}
                                className="flex items-center gap-6 p-5 rounded-3xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all group/item"
                            >
                                <div className="w-14 h-20 bg-surface-light rounded-2xl overflow-hidden shrink-0 group-hover/item:scale-105 transition-transform shadow-xl relative">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                    <div className="absolute inset-0 flex items-center justify-center text-[8px] font-black uppercase text-accent/50 tracking-tighter">LIB-IMG</div>
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-1">
                                        <h4 className="text-white font-bold text-lg leading-none">Modern Architecture</h4>
                                        <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full font-black uppercase tracking-widest border border-emerald-500/20">Synced</span>
                                    </div>
                                    <p className="text-slate-500 text-sm">Interaction by <span className="text-slate-200 font-bold">Sophia Martinez</span> • <span className="italic">Lvl 4 Faculty</span></p>
                                </div>
                                <div className="text-right flex flex-col items-end">
                                    <div className="p-2.5 bg-accent/10 border border-accent/20 rounded-xl text-accent">
                                        <ArrowUpRight size={18} />
                                    </div>
                                    <p className="text-[10px] text-slate-600 uppercase font-black tracking-widest mt-2 leading-none">Details</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Dynamic Sidebar Section */}
                <motion.div variants={itemVariants} className="space-y-8">
                    <div className="glass-card p-8 bg-accent/5 border-accent/10 relative overflow-hidden group glow-border">
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-accent rounded-2xl shadow-xl shadow-accent/40 text-white">
                                    <Clock size={20} />
                                </div>
                                <h2 className="text-xl font-black text-white">Neural Queue</h2>
                            </div>
                            <div className="space-y-4">
                                {[1, 2].map(item => (
                                    <div key={item} className="p-5 bg-black/40 rounded-3xl border border-white/5 hover:border-accent/30 transition-all cursor-pointer group/card">
                                        <div className="flex items-center justify-between mb-3 text-[9px] font-black uppercase tracking-[.2em]">
                                            <span className="text-accent underline decoration-accent/30 underline-offset-4">Due 24h</span>
                                            <span className="text-slate-600">ID: #8327</span>
                                        </div>
                                        <h5 className="text-white font-bold group-hover/card:text-accent transition-colors">Quantum Mechanics V.2</h5>
                                        <div className="w-full bg-white/5 h-[2px] mt-4 rounded-full overflow-hidden">
                                            <div className="bg-accent w-3/4 h-full"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full mt-10 btn-premium py-5 text-base uppercase font-black tracking-[0.25em]"
                            >
                                Clear Queue
                            </motion.button>
                        </div>
                        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent/10 blur-[120px] rounded-full group-hover:scale-110 transition-transform duration-1000"></div>
                    </div>

                    <div className="glass-card p-8 border-white/5 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors group">
                        <div>
                            <p className="text-[10px] text-slate-600 uppercase font-black tracking-[0.3em] mb-1">Support Module</p>
                            <h4 className="text-white font-bold">Librarian Assistant</h4>
                        </div>
                        <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center text-slate-500 group-hover:bg-accent group-hover:text-white transition-all">
                            <ChevronRight size={20} />
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default DashboardHome;
