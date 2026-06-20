import React, { useState } from 'react';
import { CalendarDays, Truck, User, Trash2 } from 'lucide-react';

const sampleDrivers = [
  { id: 1, name: 'Saman Kumara' },
  { id: 2, name: 'Nimal Perera' }
];

const sampleVehicles = [
  { id: 1, registrationNumber: 'NB-4567' },
  { id: 2, registrationNumber: 'ND-1234' }
];

const sampleRoutes = [
  { id: 1, routeName: 'Colombo - Kandy' },
  { id: 2, routeName: 'Galle - Colombo' }
];

const initialSchedules = [
  { id: 1, route: 'Colombo - Kandy', driver: 'Saman Kumara', vehicle: 'NB-4567', departureTime: '2026-06-20T08:00', arrivalTime: '2026-06-20T13:00', status: 'Scheduled' },
  { id: 2, route: 'Galle - Colombo', driver: 'Nimal Perera', vehicle: 'ND-1234', departureTime: '2026-06-20T14:00', arrivalTime: '2026-06-20T18:30', status: 'Scheduled' }
];

const ScheduleManagement = () => {
  const [schedules, setSchedules] = useState(initialSchedules);
  const [formData, setFormData] = useState({ routeId: '', driverId: '', vehicleId: '', departureTime: '', arrivalTime: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const route = sampleRoutes.find((item) => item.id === Number(formData.routeId));
    const driver = sampleDrivers.find((item) => item.id === Number(formData.driverId));
    const vehicle = sampleVehicles.find((item) => item.id === Number(formData.vehicleId));

    setSchedules([{ id: Date.now(), route: route.routeName, driver: driver.name, vehicle: vehicle.registrationNumber, departureTime: formData.departureTime, arrivalTime: formData.arrivalTime, status: 'Scheduled' }, ...schedules]);
    setFormData({ routeId: '', driverId: '', vehicleId: '', departureTime: '', arrivalTime: '' });
  };

  const removeSchedule = (id) => setSchedules(schedules.filter((schedule) => schedule.id !== id));

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
            <CalendarDays size={36} className="text-sky-600" /> Schedule Management
          </h2>
          <p className="text-slate-500 mt-2">Plan trips, assign drivers, and detect schedule conflicts.</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <User size={20} className="text-sky-600" />
            <h3 className="text-lg font-bold text-slate-900">New schedule</h3>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">Route</label>
            <select name="routeId" value={formData.routeId} onChange={handleChange} required className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none">
              <option value="">Select a route</option>
              {sampleRoutes.map((route) => <option key={route.id} value={route.id}>{route.routeName}</option>)}
            </select>

            <label className="block text-sm font-medium text-slate-700">Driver</label>
            <select name="driverId" value={formData.driverId} onChange={handleChange} required className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none">
              <option value="">Select a driver</option>
              {sampleDrivers.map((driver) => <option key={driver.id} value={driver.id}>{driver.name}</option>)}
            </select>

            <label className="block text-sm font-medium text-slate-700">Vehicle</label>
            <select name="vehicleId" value={formData.vehicleId} onChange={handleChange} required className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none">
              <option value="">Select a vehicle</option>
              {sampleVehicles.map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.registrationNumber}</option>)}
            </select>

            <label className="block text-sm font-medium text-slate-700">Departure</label>
            <input type="datetime-local" name="departureTime" value={formData.departureTime} onChange={handleChange} required className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none" />

            <label className="block text-sm font-medium text-slate-700">Arrival</label>
            <input type="datetime-local" name="arrivalTime" value={formData.arrivalTime} onChange={handleChange} required className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none" />

            <button type="submit" className="w-full rounded-2xl bg-linear-to-r from-sky-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/10 transition hover:brightness-110">Schedule Trip</button>
          </form>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Upcoming schedules</h3>
              <p className="text-sm text-slate-500">Review assigned drivers and vehicles.</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">{schedules.length} items</span>
          </div>

          <div className="space-y-4">
            {schedules.map((schedule) => (
              <div key={schedule.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{schedule.route}</p>
                    <p className="text-sm text-slate-500">Driver: {schedule.driver} • Vehicle: {schedule.vehicle}</p>
                    <p className="text-sm text-slate-500">{new Date(schedule.departureTime).toLocaleString()} → {new Date(schedule.arrivalTime).toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{schedule.status}</span>
                    <button onClick={() => removeSchedule(schedule.id)} className="inline-flex items-center gap-2 rounded-2xl border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100">
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleManagement;
