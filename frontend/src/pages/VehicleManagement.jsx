import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bus, Settings2, Users, AlertCircle, CheckCircle2, Search, PlusCircle, PenTool, Trash2, Fuel, Calendar } from 'lucide-react';

const VehicleManagement = () => {
    const [vehicles, setVehicles] = useState([
        { id: 1, regNumber: 'NB-4567', brand: 'Leyland Ashok', type: 'AC Luxury', capacity: 54, fuel: 'Diesel', year: 2020, isAvailable: true },
        { id: 2, regNumber: 'ND-1234', brand: 'Tata Marcopolo', type: 'Non-AC Normal', capacity: 42, fuel: 'Diesel', year: 2018, isAvailable: false }
    ]);

    const [formData, setFormData] = useState({ regNumber: '', brand: '', type: '', capacity: '', fuel: 'Diesel', year: '', isAvailable: true });
    const [searchTerm, setSearchTerm] = useState('');

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setVehicles([{ ...formData, id: Date.now() }, ...vehicles]);
        setFormData({ regNumber: '', brand: '', type: '', capacity: '', fuel: 'Diesel', year: '', isAvailable: true });
    };

    const deleteVehicle = (id) => setVehicles(vehicles.filter(v => v.id !== id));

    const filteredVehicles = vehicles.filter(v => v.regNumber.toLowerCase().includes(searchTerm.toLowerCase()) || v.brand.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto p-6 max-w-7xl">
            
            {/* Header Section */}
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-3xl font-extrabold text-gray-800 flex items-center gap-3">
                        <Bus className="text-green-600" size={36} /> Fleet Management
                    </h2>
                    <p className="text-gray-500 mt-1">Add, update, and track your buses and their current availability.</p>
                </div>
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* ADD VEHICLE FORM */}
                <motion.div initial={{ y: 20 }} animate={{ y: 0 }} className="xl:col-span-1 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 to-green-600"></div>
                    <h3 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2"><PlusCircle size={20} className="text-green-600"/> Register New Bus</h3>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="relative">
                            <label className="text-xs font-semibold text-gray-500 uppercase">Reg Number</label>
                            <input name="regNumber" value={formData.regNumber} onChange={handleChange} required className="w-full mt-1 bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block p-2.5 font-mono uppercase" placeholder="e.g. NB-1234" />
                        </div>
                        <div className="relative">
                            <label className="text-xs font-semibold text-gray-500 uppercase">Brand / Model</label>
                            <input name="brand" value={formData.brand} onChange={handleChange} required className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm" placeholder="Leyland / Tata" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Seat Capacity</label>
                                <input type="number" name="capacity" value={formData.capacity} onChange={handleChange} required className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm" placeholder="e.g. 54" />
                            </div>
                            <div className="relative">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Mfg Year</label>
                                <input type="number" name="year" value={formData.year} onChange={handleChange} required className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm" placeholder="2022" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Service Type</label>
                                <select name="type" value={formData.type} onChange={handleChange} required className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm">
                                    <option value="">Select</option>
                                    <option value="AC Luxury">AC Luxury</option>
                                    <option value="Semi-Luxury">Semi-Luxury</option>
                                    <option value="Non-AC Normal">Non-AC Normal</option>
                                </select>
                            </div>
                            <div className="relative">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Fuel</label>
                                <select name="fuel" value={formData.fuel} onChange={handleChange} required className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm">
                                    <option value="Diesel">Diesel</option>
                                    <option value="Petrol">Petrol</option>
                                    <option value="EV">Electric (EV)</option>
                                </select>
                            </div>
                        </div>
                        
                        <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg mt-4 flex items-center justify-between cursor-pointer" onClick={() => setFormData({...formData, isAvailable: !formData.isAvailable})}>
                            <div>
                                <p className="text-sm font-bold text-gray-800">Current Status</p>
                                <p className="text-xs text-gray-500">Is the bus ready for dispatch?</p>
                            </div>
                            <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${formData.isAvailable ? 'bg-green-500' : 'bg-gray-300'}`}>
                                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ease-in-out ${formData.isAvailable ? 'translate-x-6' : 'translate-x-0'}`}></div>
                            </div>
                        </div>

                        <button type="submit" className="w-full mt-4 text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 font-bold rounded-lg text-sm px-5 py-3 text-center shadow-lg transform transition hover:-translate-y-0.5">
                            Save Vehicle
                        </button>
                    </form>
                </motion.div>

                {/* VEHICLES GRID/TABLE */}
                <motion.div initial={{ y: -20 }} animate={{ y: 0 }} className="xl:col-span-2 bg-white rounded-2xl shadow-xl border border-gray-100 flex flex-col">
                    <div className="p-6 bg-white border-b flex justify-between items-center rounded-t-2xl">
                        <h3 className="text-xl font-bold text-gray-800">Fleet Inventory</h3>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input type="text" placeholder="Search reg number..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-green-500 w-64 shadow-inner" />
                        </div>
                    </div>
                    
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto max-h-[600px] custom-scrollbar">
                        <AnimatePresence>
                            {filteredVehicles.map(vehicle => (
                                <motion.div key={vehicle.id} initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow bg-white relative group">
                                    
                                    {/* Availability Dot */}
                                    <div className="absolute top-4 right-4 flex items-center gap-1.5">
                                        {vehicle.isAvailable ? 
                                            <span className="flex items-center gap-1 text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded-full"><CheckCircle2 size={12}/> Available</span> : 
                                            <span className="flex items-center gap-1 text-xs font-bold text-red-700 bg-red-100 px-2 py-1 rounded-full"><AlertCircle size={12}/> Workshop</span>
                                        }
                                    </div>

                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="bg-gray-100 p-3 rounded-lg text-gray-700">
                                            <Bus size={24} />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-black text-gray-800 tracking-wider font-mono">{vehicle.regNumber}</h4>
                                            <p className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded uppercase w-fit mt-1">{vehicle.type}</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 text-sm mb-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                                        <div className="flex items-center gap-2 text-gray-600"><Settings2 size={14}/> <span className="font-medium">{vehicle.brand}</span></div>
                                        <div className="flex items-center gap-2 text-gray-600"><Users size={14}/> <span className="font-medium">{vehicle.capacity} Seats</span></div>
                                        <div className="flex items-center gap-2 text-gray-600"><Fuel size={14}/> <span className="font-medium">{vehicle.fuel}</span></div>
                                        <div className="flex items-center gap-2 text-gray-600"><Calendar size={14}/> <span className="font-medium">Model {vehicle.year}</span></div>
                                    </div>

                                    <div className="flex justify-end gap-2 border-t pt-3 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="text-sm flex items-center gap-1 text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-md font-medium transition"><PenTool size={14}/> Edit</button>
                                        <button onClick={() => deleteVehicle(vehicle.id)} className="text-sm flex items-center gap-1 text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-md font-medium transition"><Trash2 size={14}/> Delete</button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {filteredVehicles.length === 0 && (
                            <div className="col-span-full text-center py-10 text-gray-400">No vehicles found.</div>
                        )}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default VehicleManagement;