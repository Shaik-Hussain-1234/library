import React, { useEffect, useState, useMemo } from 'react';
import api from '../services/api';
import BookCard from '../components/BookCard';
import { ALL_BOOKS, STREAMS_LIST } from '../data/booksData';
import { Search, Grid, List as ListIcon, Book, SlidersHorizontal } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const SUBJECTS = ['All Subjects', 'C Programming', 'Python', 'Java', 'JavaScript', 'Data Structures & Algorithms',
    'Operating Systems', 'Database Management', 'Computer Networks', 'Machine Learning', 'Deep Learning',
    'Mathematics', 'Circuit Analysis', 'Electronics', 'Power Systems', 'Fluid Mechanics', 'Thermodynamics',
    'Structural Analysis', 'Signals & Systems', 'Cryptography', 'Data Science', 'Story Books'];

const BookList = () => {
    const { user } = useAuth();
    const [books, setBooks] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedStream, setSelectedStream] = useState('ALL');
    const [selectedSubject, setSelectedSubject] = useState('All Subjects');
    const [viewMode, setViewMode] = useState('grid');
    const [loading, setLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        // Pre-select user's stream if they're a student
        if (user?.stream && user.role === 'student') {
            setSelectedStream(user.stream);
        }
    }, [user]);

    useEffect(() => {
        const fetchBooks = async () => {
            setLoading(true);
            try {
                const res = await api.get('/books');
                if (res.data && res.data.length > 5) {
                    // Merge backend books with local data
                    setBooks([...res.data, ...ALL_BOOKS]);
                } else {
                    setBooks(ALL_BOOKS);
                }
            } catch {
                setBooks(ALL_BOOKS);
            } finally {
                setLoading(false);
            }
        };
        fetchBooks();
    }, []);

    const filtered = useMemo(() => {
        return books.filter(b => {
            const matchStream = selectedStream === 'ALL' || b.stream === selectedStream;
            const matchSubject = selectedSubject === 'All Subjects' || b.category?.name === selectedSubject;
            const q = search.toLowerCase();
            const matchSearch = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.category?.name?.toLowerCase().includes(q);
            return matchStream && matchSubject && matchSearch;
        });
    }, [books, selectedStream, selectedSubject, search]);

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter">📚 Digital Library</h1>
                    <p className="text-slate-500 mt-1 text-lg">{books.length}+ books for B.Tech students across all streams.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={() => setShowFilters(!showFilters)}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border transition-all ${showFilters ? 'bg-accent/10 text-accent border-accent/30' : 'bg-white/5 text-slate-400 border-white/10 hover:text-white'}`}>
                        <SlidersHorizontal size={16} /> Filters
                    </button>
                    <div className="flex items-center gap-1 p-1 bg-white/5 rounded-xl border border-white/10">
                        <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-accent text-white' : 'text-slate-500 hover:text-white'}`}><Grid size={16} /></button>
                        <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-accent text-white' : 'text-slate-500 hover:text-white'}`}><ListIcon size={16} /></button>
                    </div>
                </div>
            </div>

            {/* Search */}
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input type="text" placeholder="Search by title, author, or subject..." value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full pl-12 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:border-accent/40 focus:ring-2 focus:ring-accent/10 transition-all" />
            </div>

            {/* Stream Filter tabs */}
            <div className="flex gap-2 flex-wrap">
                {STREAMS_LIST.map(s => (
                    <button key={s.id} onClick={() => setSelectedStream(s.id)}
                        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black border transition-all ${
                            selectedStream === s.id
                                ? 'bg-accent/10 text-accent border-accent/30 shadow-lg shadow-accent/10'
                                : 'bg-white/5 text-slate-400 border-white/10 hover:text-white hover:border-white/20'
                        }`}>
                        <span>{s.icon}</span> {s.label}
                        {selectedStream === s.id && (
                            <span className="ml-1 px-1.5 py-0.5 bg-accent/20 text-accent text-[9px] rounded-md font-black">
                                {filtered.length}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Subject filter (expanded) */}
            {showFilters && (
                <div className="glass-card p-4 flex flex-wrap gap-2">
                    {SUBJECTS.map(s => (
                        <button key={s} onClick={() => setSelectedSubject(s)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                                selectedSubject === s ? 'bg-accent/10 text-accent border-accent/30' : 'bg-white/5 text-slate-500 border-white/5 hover:text-white'
                            }`}>{s}</button>
                    ))}
                </div>
            )}

            {/* Results count */}
            <p className="text-slate-500 text-sm">
                Showing <span className="text-white font-black">{filtered.length}</span> books
                {selectedStream !== 'ALL' && <> in <span className="text-accent font-bold">{selectedStream}</span></>}
                {selectedSubject !== 'All Subjects' && <> · <span className="text-accent font-bold">{selectedSubject}</span></>}
                {search && <> matching "<span className="text-accent">{search}</span>"</>}
            </p>

            {/* Book Grid/List */}
            {loading ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="glass-card animate-pulse rounded-2xl h-72" />
                    ))}
                </div>
            ) : filtered.length === 0 ? (
                <div className="text-center py-24 glass-card rounded-2xl">
                    <Book size={48} className="text-slate-700 mx-auto mb-4" />
                    <p className="text-slate-500 text-lg font-bold">No books found</p>
                    <p className="text-slate-600 text-sm mt-1">Try a different stream or search term</p>
                    <button onClick={() => { setSearch(''); setSelectedStream('ALL'); setSelectedSubject('All Subjects'); }}
                        className="mt-6 px-6 py-2.5 bg-accent/10 text-accent rounded-xl font-bold text-sm border border-accent/20 hover:bg-accent/20 transition-colors">
                        Clear Filters
                    </button>
                </div>
            ) : (
                <div className={viewMode === 'grid'
                    ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'
                    : 'flex flex-col gap-3'
                }>
                    {filtered.map((book, idx) => (
                        <BookCard key={book.id || idx} book={book} index={idx} viewMode={viewMode} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default BookList;
