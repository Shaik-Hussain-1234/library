import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, User, Lock, Mail, ArrowRight, GraduationCap, BookMarked, ChevronDown, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

const STREAMS = [
    { id: 'CSE', label: 'CSE', full: 'Computer Science & Engineering', icon: '💻' },
    { id: 'ECE', label: 'ECE', full: 'Electronics & Communication', icon: '📡' },
    { id: 'EEE', label: 'EEE', full: 'Electrical & Electronics', icon: '⚡' },
    { id: 'CIVIL', label: 'Civil', full: 'Civil Engineering', icon: '🏗️' },
    { id: 'MECH', label: 'Mechanical', full: 'Mechanical Engineering', icon: '⚙️' },
    { id: 'CSE-AIML', label: 'CSE-AIML', full: 'AI & Machine Learning', icon: '🤖' },
    { id: 'CSE-DS', label: 'CSE-DS', full: 'Data Science', icon: '📊' },
    { id: 'CSE-CS', label: 'CSE-CS', full: 'Cyber Security', icon: '🔐' },
];

const Register = () => {
    const [step, setStep] = useState(1); // 1: choose role, 2: fill form
    const [role, setRole] = useState('');
    const [stream, setStream] = useState('CSE');
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [showStreamDropdown, setShowStreamDropdown] = useState(false);
    const { register } = useAuth();
    const { addToast } = useToast();
    const navigate = useNavigate();

    const handleRoleSelect = (selectedRole) => {
        setRole(selectedRole);
        setStep(2);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.username.length < 3) {
            addToast('Username must be at least 3 characters.', 'error');
            return;
        }
        try {
            await register({ ...formData, role, stream: role === 'student' ? stream : null });
            addToast(`Account created! Welcome, ${role === 'student' ? `${stream} Student` : 'Teacher'}! 🎉`, 'success');
            navigate('/login');
        } catch (err) {
            addToast('Registration failed. Please try again.', 'error');
        }
    };

    const selectedStream = STREAMS.find(s => s.id === stream);

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/10 blur-[120px] rounded-full animate-pulse-soft" />
            <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-purple-500/8 blur-[100px] rounded-full animate-float" />

            <div className="max-w-lg w-full relative z-20">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-8"
                >
                    <div className="bg-accent w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-accent/40">
                        <BookOpen className="text-white w-8 h-8" />
                    </div>
                    <h1 className="text-3xl font-black text-white tracking-tight">Join Libris</h1>
                    <p className="text-slate-500 mt-1">Create your account to get started</p>
                </motion.div>

                {/* Step indicator */}
                <div className="flex items-center gap-3 mb-8 justify-center">
                    <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${step >= 1 ? 'text-accent' : 'text-slate-600'}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${step >= 1 ? 'bg-accent text-white' : 'bg-white/5 text-slate-600'}`}>1</div>
                        Choose Role
                    </div>
                    <div className={`w-12 h-[2px] rounded-full ${step >= 2 ? 'bg-accent' : 'bg-white/10'} transition-colors duration-500`} />
                    <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${step >= 2 ? 'text-accent' : 'text-slate-600'}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${step >= 2 ? 'bg-accent text-white' : 'bg-white/5 text-slate-600'}`}>2</div>
                        Your Info
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -30 }}
                            className="space-y-4"
                        >
                            <p className="text-center text-slate-400 text-sm mb-6">Who are you? Select your role to get a personalized experience.</p>
                            
                            {/* Student Card */}
                            <motion.button
                                whileHover={{ scale: 1.02, y: -4 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleRoleSelect('student')}
                                className="w-full glass-card p-8 text-left group hover:border-accent/40 transition-all duration-300 glow-border relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-full blur-2xl group-hover:bg-accent/10 transition-colors" />
                                <div className="relative z-10 flex items-start gap-5">
                                    <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-3xl group-hover:bg-accent/20 transition-colors shrink-0">
                                        🎓
                                    </div>
                                    <div>
                                        <h3 className="text-white text-xl font-black group-hover:text-accent transition-colors">I'm a Student</h3>
                                        <p className="text-slate-500 text-sm mt-1">B.Tech student looking for textbooks, notes & study resources</p>
                                        <div className="flex flex-wrap gap-2 mt-3">
                                            {['Browse Books', 'Fine Calculator', 'Reading Tracker', '500+ Books'].map(f => (
                                                <span key={f} className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-widest rounded-lg border border-emerald-500/20">{f}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <ArrowRight className="text-slate-600 group-hover:text-accent transition-colors ml-auto shrink-0 mt-1" size={20} />
                                </div>
                            </motion.button>

                            {/* Teacher Card */}
                            <motion.button
                                whileHover={{ scale: 1.02, y: -4 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleRoleSelect('teacher')}
                                className="w-full glass-card p-8 text-left group hover:border-purple-500/40 transition-all duration-300 glow-border relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-colors" />
                                <div className="relative z-10 flex items-start gap-5">
                                    <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-3xl group-hover:bg-purple-500/20 transition-colors shrink-0">
                                        👨‍🏫
                                    </div>
                                    <div>
                                        <h3 className="text-white text-xl font-black group-hover:text-purple-400 transition-colors">I'm a Teacher</h3>
                                        <p className="text-slate-500 text-sm mt-1">Faculty member managing reading lists and student resources</p>
                                        <div className="flex flex-wrap gap-2 mt-3">
                                            {['Recommend Books', 'Student Activity', 'Inventory View', 'Issue Books'].map(f => (
                                                <span key={f} className="px-2 py-0.5 bg-purple-500/10 text-purple-400 text-[10px] font-black uppercase tracking-widest rounded-lg border border-purple-500/20">{f}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <ArrowRight className="text-slate-600 group-hover:text-purple-400 transition-colors ml-auto shrink-0 mt-1" size={20} />
                                </div>
                            </motion.button>

                            <div className="text-center mt-6">
                                <p className="text-slate-500 text-sm">Already have an account? <Link to="/login" className="text-accent font-bold hover:underline">Sign In</Link></p>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -30 }}
                            className="glass-card p-8"
                        >
                            {/* Role badge */}
                            <div className="flex items-center gap-3 mb-6 p-3 bg-white/5 rounded-xl border border-white/10">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${role === 'student' ? 'bg-accent/10' : 'bg-purple-500/10'}`}>
                                    {role === 'student' ? '🎓' : '👨‍🏫'}
                                </div>
                                <div className="flex-1">
                                    <p className="text-white font-bold">{role === 'student' ? 'Student Account' : 'Teacher Account'}</p>
                                    <p className="text-slate-500 text-xs">Creating your personalized profile</p>
                                </div>
                                <button onClick={() => setStep(1)} className="text-slate-500 hover:text-white text-xs font-bold transition-colors">Change →</button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                {/* Username */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Username</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                        <input type="text" placeholder="your_username" className="input-premium pl-11 text-sm" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} required minLength={3} />
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">College Email</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                        <input type="email" placeholder="you@college.edu" className="input-premium pl-11 text-sm" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
                                    </div>
                                </div>

                                {/* Password */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                        <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" className="input-premium pl-11 pr-12 text-sm" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required minLength={6} />
                                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">
                                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </button>
                                    </div>
                                </div>

                                {/* Stream selector — only for students */}
                                {role === 'student' && (
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Your Engineering Stream</label>
                                        <div className="relative">
                                            <button type="button" onClick={() => setShowStreamDropdown(!showStreamDropdown)}
                                                className="w-full flex items-center justify-between px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white hover:border-accent/40 transition-all">
                                                <span className="flex items-center gap-2">
                                                    <span className="text-base">{selectedStream?.icon}</span>
                                                    <span className="font-semibold">{selectedStream?.label}</span>
                                                    <span className="text-slate-500 text-xs">— {selectedStream?.full}</span>
                                                </span>
                                                <ChevronDown size={16} className={`text-slate-500 transition-transform ${showStreamDropdown ? 'rotate-180' : ''}`} />
                                            </button>
                                            <AnimatePresence>
                                                {showStreamDropdown && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: -8 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -8 }}
                                                        className="absolute z-50 top-full mt-1 w-full bg-[#0d0d16] border border-white/10 rounded-xl overflow-hidden shadow-2xl"
                                                    >
                                                        {STREAMS.map(s => (
                                                            <button key={s.id} type="button"
                                                                onClick={() => { setStream(s.id); setShowStreamDropdown(false); }}
                                                                className={`w-full flex items-center gap-3 px-4 py-3 text-sm text-left hover:bg-white/5 transition-colors ${stream === s.id ? 'bg-accent/10 text-accent' : 'text-slate-300'}`}
                                                            >
                                                                <span className="text-base">{s.icon}</span>
                                                                <span className="font-bold">{s.label}</span>
                                                                <span className="text-slate-500 text-xs ml-1">{s.full}</span>
                                                                {stream === s.id && <CheckCircle2 size={14} className="ml-auto text-accent" />}
                                                            </button>
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                )}

                                <button type="submit" className="btn-premium w-full py-4 text-base mt-2 group">
                                    Create Account <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>

                            <p className="text-center text-slate-500 text-sm mt-6">
                                Already have an account? <Link to="/login" className="text-accent font-bold hover:underline">Sign In</Link>
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Register;
