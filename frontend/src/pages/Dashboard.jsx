import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Activity, Bus, MapPin, CalendarDays } from 'lucide-react';

const statistics = [
  { label: 'Drivers', value: 24, color: '#6366F1' },
  { label: 'Vehicles', value: 18, color: '#14B8A6' },
  { label: 'Active Routes', value: 12, color: '#F59E0B' },
  { label: 'Scheduled Trips', value: 34, color: '#EF4444' }
];

const routes = [
  { name: 'Colombo - Kandy', active: 6, buses: 4 },
  { name: 'Galle - Colombo', active: 5, buses: 3 },
  { name: 'Kandy - Jaffna', active: 1, buses: 2 }
];

const chartData = [
  { name: 'Mon', trips: 12 },
  { name: 'Tue', trips: 24 },
  { name: 'Wed', trips: 20 },
  { name: 'Thu', trips: 29 },
  { name: 'Fri', trips: 18 },
  { name: 'Sat', trips: 26 },
  { name: 'Sun', trips: 21 }
];

const Dashboard = () => {
  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 mb-8">
        {statistics.map((item) => (
          <div key={item.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
                <h3 className="mt-3 text-3xl font-bold text-slate-900">{item.value}</h3>
              </div>
              <div className="rounded-2xl bg-slate-100 p-3 text-white" style={{ backgroundColor: item.color }}>
                <Activity size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Weekly trips</h2>
              <p className="text-sm text-slate-500">Overview of route activity for the current week.</p>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94A3B8" />
                <YAxis stroke="#94A3B8" />
                <Tooltip />
                <Bar dataKey="trips" fill="#6366F1" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-2xl bg-slate-100 p-3 text-slate-700"><Bus size={20} /></div>
            <div>
              <p className="text-sm text-slate-500">Active vehicles</p>
              <p className="text-3xl font-bold text-slate-900">14</p>
            </div>
          </div>
          <div className="grid gap-4">
            {routes.map((route) => (
              <div key={route.name} className="rounded-3xl bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{route.name}</p>
                    <p className="text-sm text-slate-500">Active buses: {route.buses}</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">{route.active} active</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2 mt-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="rounded-2xl bg-slate-100 p-3 text-slate-700"><MapPin size={20} /></div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Route health</h3>
              <p className="text-sm text-slate-500">Monitor performance and route load.</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statistics} dataKey="value" nameKey="label" innerRadius={50} outerRadius={90} paddingAngle={4}>
                  {statistics.map((entry) => (
                    <Cell key={entry.label} fill={entry.color} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="rounded-2xl bg-slate-100 p-3 text-slate-700"><CalendarDays size={20} /></div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Quick overview</h3>
              <p className="text-sm text-slate-500">Essential operations at a glance.</p>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Pending approvals</p>
              <p className="text-3xl font-bold text-slate-900">6</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Drivers due for relicense</p>
              <p className="text-3xl font-bold text-slate-900">4</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Vehicles in maintenance</p>
              <p className="text-3xl font-bold text-slate-900">3</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
