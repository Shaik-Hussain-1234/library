import React from 'react';
import { Search, Bell, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useNotifications } from '../hooks/useNotifications';

const ROLE_LABELS = {
    student: { label: 'Student', color: 'text-accent bg-accent/10 border-accent/20' },
    teacher: { label: 'Faculty', color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
    admin: { label: 'Admin', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
};

const TopNav = () => {
    const { user } = useAuth();
    const { notifications, markAsRead, markAllAsRead, unreadCount, clearAll } = useNotifications();
    const navigate = useNavigate();
    const [showNotif, setShowNotif] = React.useState(false);
    
    const role = user?.role || 'student';
    const roleInfo = ROLE_LABELS[role] || ROLE_LABELS.student;
    const displayName = user?.stream && role === 'student' ? `${user.username} · ${user.stream}` : user?.username || 'Guest';

    return (
        <header className="h-20 border-b border-white/5 bg-background/50 backdrop-blur-xl sticky top-0 z-40 px-8 flex items-center justify-between">
            {/* Search */}
            <div className="relative w-80 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-accent transition-colors" size={16} />
                <input type="text"
                    placeholder="Search books, authors..."
                    onKeyDown={e => { if (e.key === 'Enter') navigate('/books?q=' + e.target.value); }}
                    className="input-premium pl-11 text-sm py-3"
                />
            </div>

            {/* Right */}
            <div className="flex items-center gap-5">
                {/* Notification Bell */}
                <div className="relative">
                    <button 
                        onClick={() => setShowNotif(!showNotif)}
                        className="relative p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all"
                    >
                        <Bell size={18} />
                        {unreadCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-2 border-background text-[10px] font-black text-white flex items-center justify-center">
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    {/* Dropdown */}
                    {showNotif && (
                        <>
                            <div className="fixed inset-0 z-40" onClick={() => setShowNotif(false)} />
                            <div className="absolute right-0 mt-3 w-80 glass-card glow-border p-4 z-50 shadow-2xl animate-in fade-in zoom-in duration-200">
                                <div className="flex items-center justify-between mb-4 px-2">
                                    <h3 className="text-white font-black text-sm uppercase tracking-widest">Notifications</h3>
                                    <button onClick={markAllAsRead} className="text-[10px] font-bold text-accent hover:underline">Mark all read</button>
                                </div>
                                
                                <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                    {notifications.length === 0 ? (
                                        <div className="text-center py-8 text-slate-500 text-xs italic">No notifications yet</div>
                                    ) : (
                                        notifications.map(n => (
                                            <div 
                                                key={n.id} 
                                                onClick={() => markAsRead(n.id)}
                                                className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                                                    n.read ? 'bg-white/5 border-white/5 opacity-60' : 'bg-accent/10 border-accent/20 border-l-4 border-l-accent'
                                                }`}
                                            >
                                                <div className="flex justify-between items-start mb-1">
                                                    <h4 className="text-white text-xs font-bold leading-tight">{n.title}</h4>
                                                    <span className="text-slate-500 text-[9px] font-medium whitespace-nowrap ml-2">{n.time}</span>
                                                </div>
                                                <p className="text-slate-400 text-[10px] leading-relaxed">{n.message}</p>
                                            </div>
                                        ))
                                    )}
                                </div>
                                
                                {notifications.length > 0 && (
                                    <button onClick={clearAll} className="w-full mt-4 pt-3 border-t border-white/5 text-[10px] font-black text-slate-500 hover:text-red-400 transition-colors uppercase tracking-widest">
                                        Clear All
                                    </button>
                                )}
                            </div>
                        </>
                    )}
                </div>

                {/* User profile */}
                <Link to="/profile" className="flex items-center gap-3 pl-5 border-l border-white/5 hover:opacity-80 transition-opacity">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-bold text-white leading-tight">{displayName}</p>
                        <span className={`inline-block mt-0.5 px-2 py-0.5 rounded border text-[9px] font-black uppercase tracking-widest ${roleInfo.color}`}>
                            {roleInfo.label}
                        </span>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center text-accent font-black text-sm">
                        {user?.username?.charAt(0).toUpperCase() || <User size={18} />}
                    </div>
                </Link>
            </div>
        </header>
    );
};

export default TopNav;
