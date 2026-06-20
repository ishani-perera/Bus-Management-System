import React, { useState } from 'react';
import { MapPin, PlusCircle, Edit, Trash2, CheckCircle2, XCircle } from 'lucide-react';

const initialRoutes = [
  { id: 1, routeName: 'Colombo - Kandy', stops: ['Colombo', 'Pettah', 'Kandy'], distanceKM: 115, active: true },
  { id: 2, routeName: 'Galle - Colombo', stops: ['Galle', 'Matara', 'Colombo'], distanceKM: 135, active: true },
  { id: 3, routeName: 'Kandy - Jaffna', stops: ['Kandy', 'Dambulla', 'Jaffna'], distanceKM: 390, active: false }
];

const RouteManagement = () => {
  const [routes, setRoutes] = useState(initialRoutes);
  const [formData, setFormData] = useState({ routeName: '', stops: '', distanceKM: '', active: true });
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsed = {
      ...formData,
      stops: formData.stops.split(',').map((stop) => stop.trim()).filter(Boolean),
      distanceKM: Number(formData.distanceKM)
    };

    if (editingId) {
      setRoutes(routes.map((route) => (route.id === editingId ? { ...route, ...parsed } : route)));
      setEditingId(null);
    } else {
      setRoutes([{ ...parsed, id: Date.now() }, ...routes]);
    }

    setFormData({ routeName: '', stops: '', distanceKM: '', active: true });
  };

  const handleEdit = (route) => {
    setEditingId(route.id);
    setFormData({
      routeName: route.routeName,
      stops: route.stops.join(', '),
      distanceKM: route.distanceKM.toString(),
      active: route.active
    });
  };

  const handleDelete = (id) => setRoutes(routes.filter((route) => route.id !== id));

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
            <MapPin size={36} className="text-emerald-600" /> Route Management
          </h2>
          <p className="text-slate-500 mt-2">Create and manage bus routes, stops, and route distances.</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <PlusCircle size={20} className="text-emerald-600" />
            <h3 className="text-lg font-bold text-slate-900">{editingId ? 'Edit Route' : 'Add New Route'}</h3>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">Route Name</label>
            <input name="routeName" value={formData.routeName} onChange={handleChange} required className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none" placeholder="Colombo - Kandy" />

            <label className="block text-sm font-medium text-slate-700">Stops</label>
            <input name="stops" value={formData.stops} onChange={handleChange} required className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none" placeholder="Colombo, Pettah, Kandy" />
            <p className="text-xs text-slate-400">Separate stops with commas.</p>

            <label className="block text-sm font-medium text-slate-700">Distance (km)</label>
            <input name="distanceKM" value={formData.distanceKM} onChange={handleChange} required type="number" min="1" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none" placeholder="115" />

            <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
              <input type="checkbox" name="active" checked={formData.active} onChange={handleChange} className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
              Active route
            </label>

            <button type="submit" className="w-full rounded-2xl bg-linear-to-r from-emerald-600 to-teal-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/10 transition hover:brightness-110">
              {editingId ? 'Save Changes' : 'Create Route'}
            </button>
          </form>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Active Routes</h3>
              <p className="text-sm text-slate-500">Manage and update routes for your schedule.</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">{routes.length} routes</span>
          </div>

          <div className="space-y-4">
            {routes.map((route) => (
              <div key={route.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">{route.routeName}</h4>
                    <p className="text-sm text-slate-500">{route.stops.join(' → ')}</p>
                    <p className="mt-2 text-sm text-slate-600">Distance: <span className="font-semibold text-slate-900">{route.distanceKM} km</span></p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${route.active ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                      {route.active ? 'Active' : 'Paused'}
                    </span>
                    <button onClick={() => handleEdit(route)} className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100">
                      <Edit size={14} /> Edit
                    </button>
                    <button onClick={() => handleDelete(route.id)} className="inline-flex items-center gap-2 rounded-2xl border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100">
                      <Trash2 size={14} /> Delete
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

export default RouteManagement;
