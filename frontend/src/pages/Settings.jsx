import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Shield, Palette, Globe, Save } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';

const Settings = () => {
    const { isDarkMode, toggleTheme, accentColor, setAccentColor } = useTheme();
    const { addToast } = useToast();
    
    const sections = [
        { id: 'general', title: 'General', icon: Palette, sub: 'Appearance and UI settings' },
        { id: 'security', title: 'Security', icon: Shield, sub: 'Password and access control' },
        { id: 'notif', title: 'Notifications', icon: Bell, sub: 'Alerts and system updates' },
    ];

    const colors = [
        { name: 'Indigo', hex: '#6366f1' },
        { name: 'Rose', hex: '#f43f5e' },
        { name: 'Violet', hex: '#8b5cf6' },
        { name: 'Emerald', hex: '#10b981' },
        { name: 'Sky', hex: '#0ea5e9' },
        { name: 'Amber', hex: '#f59e0b' },
    ];

    const handleSave = () => {
        addToast('Settings synchronized successfully!', 'success');
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12 pb-10"
        >
            <div>
                <div className="flex items-center gap-2 text-accent text-[10px] uppercase font-black tracking-[.4em] mb-2 px-1">
                    <span className="w-8 h-[1px] bg-accent/30 inline-block"></span> Configuration
                </div>
                <h1 className="text-5xl font-black text-white tracking-tighter leading-none italic">Settings</h1>
                <p className="text-slate-500 mt-4 text-xl font-medium max-w-xl">Customize your portal experience and secure your account.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Navigation */}
                <div className="lg:col-span-1 space-y-4">
                    {sections.map((section) => (
                        <div key={section.id} className="glass-card p-6 flex items-center gap-5 hover:bg-white/5 cursor-pointer glow-border transition-all">
                            <div className="p-3 bg-white/5 rounded-2xl text-slate-400">
                                <section.icon size={22} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold leading-none mb-1">{section.title}</h3>
                                <p className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">{section.sub}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="glass-card p-10 glow-border">
                        <h2 className="text-2xl font-black text-white mb-8">Personalization</h2>
                        
                        <div className="space-y-10">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="text-white font-bold mb-1 uppercase text-xs tracking-widest">Quantum Dark Mode</h4>
                                    <p className="text-slate-500 text-sm">Enable deep-space aesthetics</p>
                                </div>
                                <button 
                                    onClick={toggleTheme}
                                    className={`w-14 h-8 rounded-full relative transition-colors duration-300 ${isDarkMode ? 'bg-accent' : 'bg-slate-300'}`}
                                >
                                    <motion.div 
                                        animate={{ x: isDarkMode ? 24 : 4 }}
                                        className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg"
                                    />
                                </button>
                            </div>

                            <div className="h-[1px] bg-white/5 w-full"></div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="text-white font-bold mb-1 uppercase text-xs tracking-widest">Interface Language</h4>
                                    <p className="text-slate-500 text-sm">System primary localization</p>
                                </div>
                                <div className="flex items-center gap-4 text-slate-300 font-bold px-4 py-2 bg-white/5 rounded-xl cursor-not-allowed">
                                    <Globe size={16} /> English (Global)
                                </div>
                            </div>

                            <div className="h-[1px] bg-white/5 w-full"></div>

                            <div className="space-y-4">
                                <h4 className="text-white font-bold uppercase text-xs tracking-widest">Theme Palette</h4>
                                <div className="flex gap-4 flex-wrap">
                                    {colors.map((c) => (
                                        <div 
                                            key={c.hex} 
                                            onClick={() => setAccentColor(c.hex)}
                                            className={`w-10 h-10 rounded-2xl border-2 cursor-pointer hover:scale-110 transition-all flex items-center justify-center ${accentColor === c.hex ? 'border-white scale-110' : 'border-white/10'}`}
                                            style={{ backgroundColor: c.hex }}
                                            title={c.name}
                                        >
                                            {accentColor === c.hex && <div className="w-2 h-2 bg-white rounded-full" />}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <button 
                            onClick={handleSave}
                            className="btn-premium w-full mt-12 py-5 text-base uppercase font-black tracking-widest"
                        >
                            <Save size={20} /> Synchronize Preferences
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Settings;
