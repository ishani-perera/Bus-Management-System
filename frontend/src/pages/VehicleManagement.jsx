import React, { useState, useEffect } from 'react';
import api from '../api';

const VehicleManagement = () => {
    const [vehicles, setVehicles] = useState([]);
    const [formData, setFormData] = useState({ registrationNumber: '', capacity: '', availability: true });

    useEffect(() => {
        fetchVehicles();
    }, []);

    const fetchVehicles = async () => {
        const res = await api.get('/vehicles');
        setVehicles(res.data);
    };

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.post('/vehicles', formData);
        setFormData({ registrationNumber: '', capacity: '', availability: true });
        fetchVehicles();
    };

    return (
        <div className="container mx-auto p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Vehicle Management</h2>
            
            {/* Add Vehicle Form */}
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <input name="registrationNumber" value={formData.registrationNumber} onChange={handleChange} placeholder="Registration Number" required className="border p-2 rounded" />
                <input name="capacity" type="number" value={formData.capacity} onChange={handleChange} placeholder="Capacity" required className="border p-2 rounded" />
                <div className="flex items-center space-x-2">
                    <input name="availability" type="checkbox" checked={formData.availability} onChange={handleChange} className="h-4 w-4" />
                    <label>Available</label>
                </div>
                <button type="submit" className="bg-green-600 text-white p-2 rounded hover:bg-green-700">Add Vehicle</button>
            </form>

            {/* Vehicles Table */}
            <div className="bg-white rounded shadow overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-100 border-b">
                            <th className="p-3">Reg Number</th>
                            <th className="p-3">Capacity</th>
                            <th className="p-3">Availability</th>
                        </tr>
                    </thead>
                    <tbody>
                        {vehicles.map(vehicle => (
                            <tr key={vehicle._id} className="border-b hover:bg-gray-50">
                                <td className="p-3">{vehicle.registrationNumber}</td>
                                <td className="p-3">{vehicle.capacity}</td>
                                <td className="p-3">
                                    <span className={`px-2 py-1 rounded text-sm ${vehicle.availability ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        {vehicle.availability ? 'Available' : 'Unavailable'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default VehicleManagement;