import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, StickyNote, User as UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/70 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2"
                >
                    <Link to="/" className="flex items-center gap-2 text-primary-600 transition-colors hover:text-primary-700">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white shadow-sm">
                            <StickyNote size={20} />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900">NotesApp</span>
                    </Link>
                </motion.div>

                <div className="flex items-center gap-4">
                    {user ? (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-4"
                        >
                            <div className="hidden flex-col items-end sm:flex">
                                <span className="text-sm font-medium text-slate-900">{user.username}</span>
                                <span className={`text-[10px] font-bold uppercase tracking-wider ${user.role === 'admin' ? 'text-purple-600' : 'text-primary-600'}`}>
                                    {user.role}
                                </span>
                            </div>
                            <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 text-slate-600">
                                <UserIcon size={16} />
                            </div>
                            <button
                                onClick={handleLogout}
                                className="btn btn-secondary !py-1.5 gap-2 text-xs"
                            >
                                <LogOut size={14} />
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        </motion.div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900">
                                Sign in
                            </Link>
                            <Link to="/register" className="btn btn-primary !py-1.5 text-xs">
                                Get Started
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
