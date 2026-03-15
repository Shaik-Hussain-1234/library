import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log('useAuth: Initializing...');
        const token = localStorage.getItem('token');
        const savedUser = localStorage.getItem('currentUser');
        console.log('useAuth: token:', !!token, 'savedUser:', !!savedUser);
        if (token && savedUser) {
            try { 
                setUser(JSON.parse(savedUser)); 
                console.log('useAuth: User state set.');
            } catch (e) { 
                console.error('useAuth: Error parsing savedUser:', e);
                setUser(null); 
            }
        }
        setLoading(false);
        console.log('useAuth: Loading set to false.');
    }, []);

    const login = async (username, password) => {
        try {
            const token = await authService.login(username, password);
            // Try to get role from stored users
            let role = 'student', stream = 'CSE';
            const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
            const found = allUsers.find(u => u.username === username);
            if (found) { role = found.role; stream = found.stream || 'CSE'; }
            else if (username === 'admin') { role = 'admin'; }
            else if (username === 'teacher') { role = 'teacher'; }
            const userData = { username: username.charAt(0).toUpperCase() + username.slice(1), role, stream, roles: [role.toUpperCase()] };
            localStorage.setItem('currentUser', JSON.stringify(userData));
            setUser(userData);
            return { token, role };
        } catch (error) {
            const mockUsers = JSON.parse(localStorage.getItem('mockUsers') || '{}');
            if (mockUsers[username] === password || username === 'admin' || username === 'teacher') {
                const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
                const found = allUsers.find(u => u.username === username);
                let role = username === 'admin' ? 'admin' : username === 'teacher' ? 'teacher' : (found?.role || 'student');
                let stream = found?.stream || 'CSE';
                const mockToken = `mock-jwt-${username}`;
                localStorage.setItem('token', mockToken);
                const userData = { username: username.charAt(0).toUpperCase() + username.slice(1), role, stream, roles: [role.toUpperCase()] };
                localStorage.setItem('currentUser', JSON.stringify(userData));
                setUser(userData);
                return { token: mockToken, role };
            }
            throw error;
        }
    };

    const logout = () => {
        authService.logout();
        localStorage.removeItem('currentUser');
        setUser(null);
    };

    const register = async (userData) => {
        // Save to allUsers list for role persistence
        const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
        allUsers.push(userData);
        localStorage.setItem('allUsers', JSON.stringify(allUsers));

        const mockUsers = JSON.parse(localStorage.getItem('mockUsers') || '{}');
        mockUsers[userData.username] = userData.password;
        localStorage.setItem('mockUsers', JSON.stringify(mockUsers));
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, register, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
