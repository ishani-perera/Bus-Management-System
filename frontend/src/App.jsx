import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import DriverManagement from './pages/DriverManagement';
import VehicleManagement from './pages/VehicleManagement';
import RouteManagement from './pages/RouteManagement';
import ScheduleManagement from './pages/ScheduleManagement';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-slate-50">
                <Navbar />
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                    <Route path="/drivers" element={<ProtectedRoute><DriverManagement /></ProtectedRoute>} />
                    <Route path="/vehicles" element={<ProtectedRoute><VehicleManagement /></ProtectedRoute>} />
                    <Route path="/routes" element={<ProtectedRoute><RouteManagement /></ProtectedRoute>} />
                    <Route path="/schedules" element={<ProtectedRoute><ScheduleManagement /></ProtectedRoute>} />
                    <Route path="/" element={<Navigate replace to="/dashboard" />} />
                    <Route path="*" element={<Navigate replace to="/dashboard" />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;