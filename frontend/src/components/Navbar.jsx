import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bus, Users, LayoutDashboard, MapPin, CalendarDays, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-linear-to-r from-blue-900 to-indigo-800 p-4 text-white shadow-xl sticky top-0 z-50">
            <div className="container mx-auto flex flex-col lg:flex-row justify-between items-center gap-4">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3"
                >
                    <div className="bg-white p-2 rounded-lg text-blue-900">
                        <Bus size={24} className="font-bold" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-wide">Transpo<span className="text-blue-400">Pro</span></h1>
                        <p className="text-xs text-gray-300">Advanced Fleet Management</p>
                    </div>
                </motion.div>

                <div className="flex flex-wrap items-center justify-center gap-2 bg-white/10 p-2 rounded-lg backdrop-blur-sm">
                    <Link to="/dashboard" className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${location.pathname === '/dashboard' ? 'bg-blue-600 shadow-lg' : 'hover:bg-white/20'}`}>
                        <LayoutDashboard size={18} /> Dashboard
                    </Link>
                    <Link to="/drivers" className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${location.pathname === '/drivers' ? 'bg-blue-600 shadow-lg' : 'hover:bg-white/20'}`}>
                        <Users size={18} /> Drivers
                    </Link>
                    <Link to="/vehicles" className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${location.pathname === '/vehicles' ? 'bg-blue-600 shadow-lg' : 'hover:bg-white/20'}`}>
                        <Bus size={18} /> Vehicles
                    </Link>
                    <Link to="/routes" className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${location.pathname === '/routes' ? 'bg-blue-600 shadow-lg' : 'hover:bg-white/20'}`}>
                        <MapPin size={18} /> Routes
                    </Link>
                    <Link to="/schedules" className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${location.pathname === '/schedules' ? 'bg-blue-600 shadow-lg' : 'hover:bg-white/20'}`}>
                        <CalendarDays size={18} /> Schedules
                    </Link>
                </div>

                <div className="flex items-center gap-3">
                    {user ? (
                        <>
                            <span className="rounded-full bg-white/10 px-3 py-2 text-sm text-slate-100">{user.name}</span>
                            <button onClick={handleLogout} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/20 transition">
                                <LogOut size={16} /> Logout
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/20 transition">Sign In</Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;