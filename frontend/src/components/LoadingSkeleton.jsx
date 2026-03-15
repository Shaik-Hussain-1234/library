import React from 'react';

const LoadingSkeleton = ({ type = 'card', count = 1 }) => {
    const renderSkeleton = (i) => {
        if (type === 'card') {
            return (
                <div key={i} className="glass-card p-8 animate-pulse">
                    <div className="flex gap-6">
                        <div className="w-24 h-36 bg-white/5 rounded-2xl shrink-0"></div>
                        <div className="flex-1 space-y-4 py-2">
                            <div className="h-6 bg-white/10 rounded-lg w-3/4"></div>
                            <div className="h-4 bg-white/5 rounded-lg w-1/2"></div>
                            <div className="space-y-2 pt-4">
                                <div className="h-3 bg-white/5 rounded-full w-full"></div>
                                <div className="h-3 bg-white/5 rounded-full w-5/6"></div>
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        if (type === 'stat') {
            return (
                <div key={i} className="glass-card p-7 animate-pulse flex items-start justify-between">
                    <div className="space-y-4 flex-1">
                        <div className="h-3 bg-white/5 rounded-full w-20"></div>
                        <div className="h-10 bg-white/10 rounded-xl w-24"></div>
                        <div className="h-3 bg-white/5 rounded-full w-32"></div>
                    </div>
                    <div className="w-16 h-16 bg-white/5 rounded-[2rem]"></div>
                </div>
            );
        }

        return null;
    };

    return (
        <div className={`grid gap-8 ${type === 'stat' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 lg:grid-cols-2'}`}>
            {[...Array(count)].map((_, i) => renderSkeleton(i))}
        </div>
    );
};

export default LoadingSkeleton;
