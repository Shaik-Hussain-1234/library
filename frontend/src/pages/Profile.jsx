import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Shield, Calendar, Edit3, Camera } from 'lucide-react';

const Profile = () => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-4xl mx-auto space-y-12 pb-10"
        >
            <div className="text-center">
                <div className="relative inline-block group mb-8">
                    <div className="w-40 h-40 rounded-[3rem] bg-gradient-to-tr from-accent to-rose-500 p-1 relative z-10 overflow-hidden">
                        <div className="w-full h-full bg-background rounded-[2.8rem] flex items-center justify-center text-slate-700">
                             <User size={80} className="text-slate-300" />
                        </div>
                    </div>
                    <div className="absolute -inset-4 bg-accent/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <button className="absolute bottom-0 right-0 p-3 bg-white text-background rounded-2xl shadow-2xl hover:bg-accent hover:text-white transition-all z-20">
                        <Camera size={20} />
                    </button>
                </div>
                
                <h1 className="text-4xl font-black text-white tracking-tighter mb-2">Shaik Hussain</h1>
                <p className="text-accent uppercase font-black tracking-[0.4em] text-xs">Standard Member • LIB-7241</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass-card p-8 glow-border group">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-accent/10 border border-accent/20 rounded-2xl text-accent">
                            <User size={20} />
                        </div>
                        <h3 className="text-xl font-bold text-white">Identity Details</h3>
                    </div>
                    
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-slate-500 text-[10px] uppercase font-black tracking-widest pl-1">Full Name</label>
                            <div className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/5 rounded-2xl text-white font-medium">
                                Shaik Hussain
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-slate-500 text-[10px] uppercase font-black tracking-widest pl-1">Email Stream</label>
                            <div className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/5 rounded-2xl text-white font-medium">
                                shaik.hussain@example.com
                            </div>
                        </div>
                    </div>
                </div>

                <div className="glass-card p-8 glow-border group">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-500">
                            <Shield size={20} />
                        </div>
                        <h3 className="text-xl font-bold text-white">System Access</h3>
                    </div>
                    
                    <div className="space-y-6">
                        <div className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5">
                            <div className="flex items-center gap-4">
                                <Calendar size={18} className="text-slate-400" />
                                <div>
                                    <p className="text-white font-bold text-sm">Joined Matrix</p>
                                    <p className="text-slate-500 text-xs font-medium">March 2026</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5">
                            <div className="flex items-center gap-4">
                                <Shield size={18} className="text-slate-400" />
                                <div>
                                    <p className="text-white font-bold text-sm">Trust Level</p>
                                    <p className="text-slate-500 text-xs font-medium">Verified User • Level 2</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-premium py-5 flex items-center justify-center gap-4 text-base uppercase font-black tracking-widest mt-4"
            >
                <Edit3 size={20} /> Edit Matrix Identity
            </motion.button>
        </motion.div>
    );
};

export default Profile;
