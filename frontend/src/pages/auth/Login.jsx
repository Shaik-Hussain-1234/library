import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, User, Lock, ArrowRight, Eye, EyeOff, GraduationCap } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { login } = useAuth();
    const { addToast } = useToast();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const result = await login(username, password);
            const role = result?.role || 'student';
            addToast(`Welcome back! 👋 Signing you in as ${role}.`, 'success');
            if (role === 'admin') navigate('/admin');
            else if (role === 'teacher') navigate('/teacher-dashboard');
            else navigate('/student-dashboard');
        } catch (err) {
            addToast('Invalid credentials. Please check your username and password.', 'error');
        }
    };

    const quickLogin = async (uname, pw, label) => {
        setUsername(uname);
        setPassword(pw);
        try {
            const result = await login(uname, pw);
            const role = result?.role || 'student';
            addToast(`Logged in as ${label} 🚀`, 'success');
            if (role === 'admin') navigate('/admin');
            else if (role === 'teacher') navigate('/teacher-dashboard');
            else navigate('/student-dashboard');
        } catch { addToast('Quick login failed.', 'error'); }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/10 blur-[100px] rounded-full animate-pulse-soft" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/5 blur-[120px] rounded-full animate-float" />

            <div className="max-w-md w-full relative z-20 space-y-4">
                {/* Logo */}
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6">
                    <div className="bg-accent w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-accent/40">
                        <BookOpen className="text-white w-8 h-8" />
                    </div>
                    <h1 className="text-4xl font-black text-white tracking-tight">Welcome Back</h1>
                    <p className="text-slate-500 font-medium mt-1">Sign in to your Libris account</p>
                </motion.div>

                {/* Quick Demo Login Buttons */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                    className="grid grid-cols-3 gap-2">
                    {[
                        { label: '🎓 Student Demo', u: 'student', p: 'demo123', tag: 'student' },
                        { label: '👨‍🏫 Teacher Demo', u: 'teacher', p: 'teacher', tag: 'teacher' },
                        { label: '🛡️ Admin Demo', u: 'admin', p: 'admin', tag: 'admin' },
                    ].map(d => (
                        <button key={d.tag} onClick={() => quickLogin(d.u, d.p, d.label)}
                            className="px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-slate-400 hover:text-white hover:bg-white/10 hover:border-accent/30 transition-all text-center">
                            {d.label}
                        </button>
                    ))}
                </motion.div>

                <div className="flex items-center gap-3">
                    <div className="flex-1 h-[1px] bg-white/10" />
                    <span className="text-slate-600 text-xs font-bold uppercase tracking-widest">or sign in manually</span>
                    <div className="flex-1 h-[1px] bg-white/10" />
                </div>

                {/* Main Form */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="glass-card p-8">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Username</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-accent transition-colors" />
                                <input type="text" placeholder="Enter your username" className="input-premium pl-11 text-sm"
                                    value={username} onChange={e => setUsername(e.target.value)} required />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Password</label>
                                <a href="#" className="text-[10px] text-accent font-bold hover:underline">Forgot?</a>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-accent transition-colors" />
                                <input type={showPassword ? 'text' : 'password'} placeholder="••••••••"
                                    className="input-premium pl-11 pr-12 text-sm"
                                    value={password} onChange={e => setPassword(e.target.value)} required />
                                <button type="button" onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="btn-premium w-full py-4 text-base group">
                            Sign In <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-6 pt-6 border-t border-white/5 text-center">
                        <p className="text-slate-500 text-sm">New to Libris?{' '}
                            <Link to="/register" className="text-accent font-bold hover:underline">Create Account</Link>
                        </p>
                    </div>
                </motion.div>

                <p className="text-center text-slate-600 text-[10px] uppercase font-bold tracking-widest">
                    Secure · Encrypted · Libris 2026
                </p>
            </div>
        </div>
    );
};

export default Login;
