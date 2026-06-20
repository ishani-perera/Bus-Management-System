import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import DriverManagement from './pages/DriverManagement';
import VehicleManagement from './pages/VehicleManagement';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50">
                <Navbar />
                <Routes>
                    <Route path="/" element={<DriverManagement />} />
                    <Route path="/vehicles" element={<VehicleManagement />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;