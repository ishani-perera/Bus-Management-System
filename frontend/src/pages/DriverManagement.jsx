import React, { useState, useEffect } from 'react';
import api from '../api';

const DriverManagement = () => {
    const [drivers, setDrivers] = useState([]);
    const [formData, setFormData] = useState({ name: '', licenseNumber: '', contact: '', assignedRoute: '' });

    useEffect(() => {
        fetchDrivers();
    }, []);

    const fetchDrivers = async () => {
        const res = await api.get('/drivers');
        setDrivers(res.data);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.post('/drivers', formData);
        setFormData({ name: '', licenseNumber: '', contact: '', assignedRoute: '' });
        fetchDrivers();
    };

    return (
        <div className="container mx-auto p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Driver Management</h2>
            
            {/* Add Driver Form */}
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <input name="name" value={formData.name} onChange={handleChange} placeholder="Driver Name" required className="border p-2 rounded" />
                <input name="licenseNumber" value={formData.licenseNumber} onChange={handleChange} placeholder="License Number" required className="border p-2 rounded" />
                <input name="contact" value={formData.contact} onChange={handleChange} placeholder="Contact Number" required className="border p-2 rounded" />
                <input name="assignedRoute" value={formData.assignedRoute} onChange={handleChange} placeholder="Assigned Route" className="border p-2 rounded" />
                <button type="submit" className="bg-blue-600 text-white p-2 rounded col-span-2 hover:bg-blue-700">Add Driver</button>
            </form>

            {/* Drivers Table */}
            <div className="bg-white rounded shadow overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-100 border-b">
                            <th className="p-3">Name</th>
                            <th className="p-3">License No</th>
                            <th className="p-3">Contact</th>
                            <th className="p-3">Assigned Route</th>
                        </tr>
                    </thead>
                    <tbody>
                        {drivers.map(driver => (
                            <tr key={driver._id} className="border-b hover:bg-gray-50">
                                <td className="p-3">{driver.name}</td>
                                <td className="p-3">{driver.licenseNumber}</td>
                                <td className="p-3">{driver.contact}</td>
                                <td className="p-3">{driver.assignedRoute}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DriverManagement;