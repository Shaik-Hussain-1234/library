import React, { createContext, useContext, useState, useEffect } from 'react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState(() => {
        const saved = localStorage.getItem('app-notifications');
        return saved ? JSON.parse(saved) : [
            { id: 1, title: 'Welcome to LibStack', message: 'Explore our collection of 500+ B.Tech books.', type: 'info', time: 'Just now', read: false },
            { id: 2, title: 'Return Reminder', message: 'The C Programming book is due in 3 days.', type: 'warning', time: '2 hours ago', read: false },
        ];
    });

    useEffect(() => {
        localStorage.setItem('app-notifications', JSON.stringify(notifications));
    }, [notifications]);

    const addNotification = (notif) => {
        setNotifications(prev => [{ ...notif, id: Date.now(), read: false, time: 'Just now' }, ...prev]);
    };

    const markAsRead = (id) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const markAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const clearAll = () => {
        setNotifications([]);
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <NotificationContext.Provider value={{ notifications, addNotification, markAsRead, markAllAsRead, clearAll, unreadCount }}>
            {children}
        </NotificationContext.Provider>
    );
};

export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (!context) throw new Error('useNotifications must be used within NotificationProvider');
    return context;
};
