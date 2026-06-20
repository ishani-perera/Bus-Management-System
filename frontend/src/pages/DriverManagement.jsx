import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Search, IdCard, Phone, Map, Calendar, ShieldCheck, ShieldAlert, Edit, Trash2 } from 'lucide-react';

const DriverManagement = () => {
    const [drivers, setDrivers] = useState([
        { id: 1, name: 'Saman Kumara', nic: '851234567V', licenseNumber: 'B1234567', contact: '0771234567', route: 'Colombo - Kandy', expireDate: '2025-12-31', experience: 5 },
        { id: 2, name: 'Nimal Perera', nic: '901234567V', licenseNumber: 'B9876543', contact: '0719876543', route: 'Galle - Colombo', expireDate: '2023-05-10', experience: 8 }
    ]);

    const [formData, setFormData] = useState({ name: '', nic: '', licenseNumber: '', contact: '', route: '', expireDate: '', experience: '' });
    const [searchTerm, setSearchTerm] = useState('');

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        setDrivers([{ ...formData, id: Date.now() }, ...drivers]);
        setFormData({ name: '', nic: '', licenseNumber: '', contact: '', route: '', expireDate: '', experience: '' });
    };

    const deleteDriver = (id) => setDrivers(drivers.filter(d => d.id !== id));

    const checkLicenseStatus = (date) => {
        const isExpired = new Date(date) < new Date();
        return isExpired 
            ? <div className="flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold border border-red-200 w-fit"><ShieldAlert size={14}/> Expired</div>
            : <div className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-200 w-fit"><ShieldCheck size={14}/> Valid</div>;
    };

    const filteredDrivers = drivers.filter(d => d.name.toLowerCase().includes(searchTerm.toLowerCase()) || d.licenseNumber.includes(searchTerm));

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto p-6 max-w-7xl">
            
            {/* Header Section */}
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-3xl font-extrabold text-gray-800 flex items-center gap-3">
                        <IdCard className="text-blue-600" size={36} /> Driver Management
                    </h2>
                    <p className="text-gray-500 mt-1">Manage your fleet operators, licenses, and route assignments.</p>
                </div>
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* ADD DRIVER FORM */}
                <motion.div initial={{ x: -20 }} animate={{ x: 0 }} className="xl:col-span-1 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                    <h3 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2"><UserPlus size={20} className="text-blue-600"/> Add New Driver</h3>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="relative">
                            <label className="text-xs font-semibold text-gray-500 uppercase">Full Name</label>
                            <input name="name" value={formData.name} onChange={handleChange} required className="w-full mt-1 bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5" placeholder="John Doe" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative">
                                <label className="text-xs font-semibold text-gray-500 uppercase">NIC</label>
                                <input name="nic" value={formData.nic} onChange={handleChange} required className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm" placeholder="ID Number" />
                            </div>
                            <div className="relative">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Experience (Yrs)</label>
                                <input type="number" name="experience" value={formData.experience} onChange={handleChange} required className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm" placeholder="Years" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative">
                                <label className="text-xs font-semibold text-gray-500 uppercase">License No</label>
                                <input name="licenseNumber" value={formData.licenseNumber} onChange={handleChange} required className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm" placeholder="B12345" />
                            </div>
                            <div className="relative">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Expiry Date</label>
                                <input name="expireDate" type="date" value={formData.expireDate} onChange={handleChange} required className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm" />
                            </div>
                        </div>
                        <div className="relative">
                            <label className="text-xs font-semibold text-gray-500 uppercase">Contact Number</label>
                            <input name="contact" value={formData.contact} onChange={handleChange} required className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm" placeholder="07X XXX XXXX" />
                        </div>
                        <div className="relative">
                            <label className="text-xs font-semibold text-gray-500 uppercase">Assign Route</label>
                            <select name="route" value={formData.route} onChange={handleChange} required className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm">
                                <option value="">Select a Route</option>
                                <option value="Colombo - Kandy">Colombo - Kandy</option>
                                <option value="Galle - Colombo">Galle - Colombo</option>
                                <option value="Kandy - Jaffna">Kandy - Jaffna</option>
                                <option value="Standby">Standby (No Route)</option>
                            </select>
                        </div>
                        <button type="submit" className="w-full text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 font-medium rounded-lg text-sm px-5 py-3 text-center shadow-lg transform transition hover:-translate-y-0.5">
                            Register Driver
                        </button>
                    </form>
                </motion.div>

                {/* DRIVER PROFILES TABLE */}
                <motion.div initial={{ x: 20 }} animate={{ x: 0 }} className="xl:col-span-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden flex flex-col">
                    <div className="p-6 bg-white border-b flex justify-between items-center bg-gray-50/50">
                        <h3 className="text-xl font-bold text-gray-800">Active Personnel</h3>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input type="text" placeholder="Search drivers..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 w-64 shadow-sm" />
                        </div>
                    </div>
                    
                    <div className="overflow-x-auto p-2 flex-grow">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="text-xs font-semibold tracking-wide text-gray-500 uppercase border-b border-gray-200">
                                    <th className="px-4 py-3">Driver Info</th>
                                    <th className="px-4 py-3">License & Status</th>
                                    <th className="px-4 py-3">Assignment</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <AnimatePresence>
                                    {filteredDrivers.map(driver => (
                                        <motion.tr key={driver.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -10 }} className="border-b border-gray-100 hover:bg-blue-50/30 transition duration-200">
                                            <td className="px-4 py-4">
                                                <div className="flex items-center">
                                                    <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mr-3 shadow-sm">
                                                        {driver.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-gray-800">{driver.name}</p>
                                                        <p className="text-xs text-gray-500 flex items-center gap-1"><Phone size={12}/>{driver.contact}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <p className="font-semibold text-gray-700 text-sm mb-1">{driver.licenseNumber}</p>
                                                {checkLicenseStatus(driver.expireDate)}
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="bg-indigo-100 p-1.5 rounded-md text-indigo-600"><Map size={16} /></div>
                                                    <div>
                                                        <p className="font-semibold text-indigo-900 text-sm">{driver.route}</p>
                                                        <p className="text-xs text-gray-500">{driver.experience} Yrs Exp.</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-4 text-center">
                                                <div className="flex justify-center gap-2">
                                                    <button className="p-1.5 text-blue-600 hover:bg-blue-100 rounded-md transition"><Edit size={16} /></button>
                                                    <button onClick={() => deleteDriver(driver.id)} className="p-1.5 text-red-600 hover:bg-red-100 rounded-md transition"><Trash2 size={16} /></button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>
                        {filteredDrivers.length === 0 && (
                            <div className="text-center py-10 text-gray-400">No drivers found matching your search.</div>
                        )}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default DriverManagement;