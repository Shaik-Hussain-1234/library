import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { ToastProvider } from './hooks/useToast';
import { ThemeProvider } from './hooks/useTheme';
import { NotificationProvider } from './hooks/useNotifications';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import DashboardHome from './pages/DashboardHome';
import BookList from './pages/BookList';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import BackgroundLayout from './components/BackgroundLayout';
import MyBooks from './pages/MyBooks';
import BorrowHistory from './pages/BorrowHistory';
import AdminDashboard from './pages/AdminDashboard';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import FineCalculator from './pages/FineCalculator';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return null;
    return user ? children : <Navigate to="/login" />;
};

const PublicRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return null;
    if (!user) return children;
    // redirect based on role
    if (user.role === 'teacher') return <Navigate to="/teacher-dashboard" />;
    if (user.role === 'admin') return <Navigate to="/admin" />;
    return <Navigate to="/student-dashboard" />;
};

const App = () => (
    <ThemeProvider>
        <NotificationProvider>
            <AuthProvider>
                <ToastProvider>
                    <BackgroundLayout>
                        <Router>
                            <Routes>
                                <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
                                <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
                                <Route path="/*" element={<ProtectedRoute><Layout /></ProtectedRoute>} />
                            </Routes>
                        </Router>
                    </BackgroundLayout>
                </ToastProvider>
            </AuthProvider>
        </NotificationProvider>
    </ThemeProvider>
);

const Layout = () => {
    return (
        <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-[80px] lg:ml-[280px] transition-all duration-300">
                <TopNav />
                <main className="flex-1 p-8 lg:p-12">
                    <Routes>
                        <Route path="/" element={<RoleRedirect />} />
                        <Route path="/dashboard" element={<RoleRedirect />} />
                        <Route path="/student-dashboard" element={<StudentDashboard />} />
                        <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
                        <Route path="/books" element={<BookList />} />
                        <Route path="/my-books" element={<MyBooks />} />
                        <Route path="/history" element={<BorrowHistory />} />
                        <Route path="/fine-calculator" element={<FineCalculator />} />
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="/settings" element={<Settings />} />
                        <Route path="/profile" element={<Profile />} />
                    </Routes>
                </main>

                <footer className="px-12 py-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-[10px] uppercase font-bold tracking-widest">
                    <p>© 2026 Libris — Smart Library System for B.Tech Students</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Documentation</a>
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Support</a>
                    </div>
                </footer>
            </div>
        </div>
    );
};

const RoleRedirect = () => {
    const { user } = useAuth();
    if (user?.role === 'teacher') return <Navigate to="/teacher-dashboard" replace />;
    if (user?.role === 'admin') return <Navigate to="/admin" replace />;
    return <Navigate to="/student-dashboard" replace />;
};

export default App;
