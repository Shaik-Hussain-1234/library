import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Star, Bookmark, Share2, ExternalLink, BookCopy } from 'lucide-react';
import { useToast } from '../hooks/useToast';

const BookCard = ({ book, index, viewMode = 'grid' }) => {
    const { addToast } = useToast();
    const [bookmarked, setBookmarked] = useState(false);

    const handleReadOnline = (e) => {
        e.stopPropagation();
        if (book.readUrl) {
            window.open(book.readUrl, '_blank', 'noopener,noreferrer');
        } else {
            addToast(`No online resource available for "${book.title}"`, 'info');
        }
    };

    const handleBorrow = (e) => {
        e.stopPropagation();
        if (book.availableCopies > 0) {
            addToast(`📚 Successfully reserved: ${book.title}`, 'success');
        } else {
            addToast(`"${book.title}" is currently on loan. Join the waitlist?`, 'info');
        }
    };

    const handleBookmark = (e) => {
        e.stopPropagation();
        setBookmarked(!bookmarked);
        addToast(bookmarked ? `Removed "${book.title}" from bookmarks` : `📖 "${book.title}" added to your reading list`, 'info');
    };

    const handleShare = (e) => {
        e.stopPropagation();
        if (navigator.clipboard) {
            navigator.clipboard.writeText(window.location.href + '?book=' + book.id);
        }
        addToast('📋 Book link copied to clipboard!', 'success');
    };

    // List view
    if (viewMode === 'list') {
        return (
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                className="glass-card glow-border flex items-center gap-6 p-5 group hover:border-accent/30 transition-all duration-300"
            >
                <div className="w-14 h-20 rounded-xl overflow-hidden shrink-0 shadow-lg">
                    <img
                        src={book.coverImageUrl || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=200'}
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="text-white font-bold text-base leading-tight group-hover:text-accent transition-colors truncate">{book.title}</h3>
                    <p className="text-slate-500 text-xs font-medium italic mt-0.5 truncate">{book.author}</p>
                    {book.category?.name && (
                        <span className="inline-block mt-2 px-2 py-0.5 bg-accent/10 text-accent text-[10px] font-black uppercase tracking-widest rounded-lg border border-accent/20">
                            {book.category.name}
                        </span>
                    )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <span className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.15em] border ${book.availableCopies > 0 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                        {book.availableCopies > 0 ? `${book.availableCopies} Available` : 'On Loan'}
                    </span>
                    <button
                        onClick={handleReadOnline}
                        className="flex items-center gap-1.5 px-4 py-2 bg-accent/10 text-accent rounded-xl text-xs font-bold hover:bg-accent hover:text-white transition-all border border-accent/20"
                    >
                        <ExternalLink size={13} /> Read Online
                    </button>
                    <button
                        onClick={handleBorrow}
                        className="flex items-center gap-1.5 px-4 py-2 bg-white/5 text-white rounded-xl text-xs font-bold hover:bg-white/10 transition-all border border-white/10"
                    >
                        <BookCopy size={13} /> Borrow
                    </button>
                </div>
            </motion.div>
        );
    }

    // Grid view (default)
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -8, scale: 1.01 }}
            className="glass-card group cursor-pointer overflow-hidden flex flex-col h-full glow-border shadow-2xl"
        >
            {/* Cover Image */}
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-dark">
                <img
                    src={book.coverImageUrl || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400'}
                    alt={book.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                {/* Action buttons on hover */}
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-6 gap-3 px-5 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-4 group-hover:translate-y-0">
                    <button
                        onClick={handleReadOnline}
                        className="w-full flex items-center justify-center gap-2 py-3 bg-accent text-white font-bold rounded-2xl text-sm hover:bg-accent/90 transition-all shadow-lg shadow-accent/30"
                    >
                        <ExternalLink size={16} /> Read Online
                    </button>
                    <button
                        onClick={handleBorrow}
                        className="w-full flex items-center justify-center gap-2 py-2.5 bg-white/15 backdrop-blur-md text-white font-semibold rounded-2xl text-sm hover:bg-white/25 transition-all border border-white/20"
                    >
                        <BookOpen size={16} /> {book.availableCopies > 0 ? 'Borrow' : 'Join Waitlist'}
                    </button>
                    <div className="flex gap-3 w-full">
                        <button
                            onClick={handleBookmark}
                            className={`flex-1 flex items-center justify-center p-2.5 backdrop-blur-md rounded-xl border transition-all ${bookmarked ? 'bg-accent/20 border-accent/40 text-accent' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'}`}
                        >
                            <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
                        </button>
                        <button
                            onClick={handleShare}
                            className="flex-1 flex items-center justify-center p-2.5 bg-white/10 backdrop-blur-md text-white rounded-xl border border-white/20 hover:bg-white/20 transition-all"
                        >
                            <Share2 size={16} />
                        </button>
                    </div>
                </div>

                {/* Availability badge */}
                <div className="absolute top-4 left-4 z-20">
                    <span className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] backdrop-blur-2xl border ${book.availableCopies > 0
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                        : 'bg-red-500/20 text-red-400 border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
                    }`}>
                        {book.availableCopies > 0 ? 'In Stock' : 'On Loan'}
                    </span>
                </div>

                {/* Category badge */}
                {book.category?.name && (
                    <div className="absolute top-4 right-4 z-20">
                        <span className="px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-[0.15em] backdrop-blur-2xl bg-black/40 text-slate-300 border border-white/10">
                            {book.category.name}
                        </span>
                    </div>
                )}
            </div>

            {/* Card Body */}
            <div className="p-5 flex flex-col flex-1">
                <h3 className="text-white text-base font-bold leading-tight group-hover:text-accent transition-colors line-clamp-2 tracking-tight mb-1">
                    {book.title}
                </h3>
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest mb-4 italic">{book.author}</p>

                {book.description && (
                    <p className="text-slate-600 text-xs leading-relaxed line-clamp-2 mb-4">{book.description}</p>
                )}

                <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                        <div className="flex text-amber-400">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={10} className={i === 5 ? 'opacity-30' : 'fill-current'} />)}
                        </div>
                        <span className="text-white text-[10px] font-black tracking-widest">4.8</span>
                    </div>
                    <span className="text-[9px] text-slate-500 uppercase font-black tracking-[0.2em]">
                        {book.availableCopies}/{book.totalCopies} Copies
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

export default BookCard;
