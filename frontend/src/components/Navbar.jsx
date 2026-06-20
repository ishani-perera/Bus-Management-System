import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bus, Users, LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const location = useLocation();

    return (
        <nav className="bg-gradient-to-r from-blue-900 to-indigo-800 p-4 text-white shadow-xl sticky top-0 z-50">
            <div className="container mx-auto flex justify-between items-center">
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

                <div className="flex space-x-2 bg-white/10 p-1 rounded-lg backdrop-blur-sm">
                    <Link to="/" className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-300 ${location.pathname === '/' ? 'bg-blue-600 shadow-lg' : 'hover:bg-white/20'}`}>
                        <Users size={18} /> <span className="font-medium">Drivers</span>
                    </Link>
                    <Link to="/vehicles" className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-300 ${location.pathname === '/vehicles' ? 'bg-blue-600 shadow-lg' : 'hover:bg-white/20'}`}>
                        <Bus size={18} /> <span className="font-medium">Vehicles</span>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;