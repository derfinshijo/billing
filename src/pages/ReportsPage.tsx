import React, { useEffect, useState } from 'react';
import { db } from '../config/firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

export default function ReportsPage() {
  const [metrics, setMetrics] = useState({ totalLeads: 0, activeDeals: 0, revenue: 0, winRate: 0 });
  const [leadStatus, setLeadStatus] = useState<{ name: string; count: number }[]>([]);

  useEffect(() => {
    const unsubMetrics = onSnapshot(collection(db, 'metrics_summary'), (snapshot) => {
      if (!snapshot.empty) {
        const data = snapshot.docs[0].data();
        setMetrics({
          totalLeads: data.totalLeads || 0,
          activeDeals: data.activeDeals || 0,
          revenue: data.totalSalesRevenue || 0,
          winRate: data.winRate || 0,
        });
      }
    });

    const unsubLeads = onSnapshot(collection(db, 'lead_status_breakdown'), (snapshot) => {
      const items = snapshot.docs.map(doc => ({
        name: doc.id,
        count: doc.data().count || 0
      }));
      setLeadStatus(items);
    });

    return () => { unsubMetrics(); unsubLeads(); };
  }, []);

  const COLORS = ['#3b82f6', '#a855f7', '#10b981', '#eab308'];

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-slate-50 space-y-8 h-screen">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Reports & Analytics</h1>
          <p className="text-sm text-slate-500">Track and export sales pipeline and financial performance indicators</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-blue-600 text-white p-6 rounded-xl shadow-sm flex justify-between items-start">
          <div>
            <p className="text-sm opacity-80 font-medium">Total Leads</p>
            <h3 className="text-3xl font-bold mt-2">{metrics.totalLeads}</h3>
          </div>
        </div>
        <div className="bg-purple-600 text-white p-6 rounded-xl shadow-sm flex justify-between items-start">
          <div>
            <p className="text-sm opacity-80 font-medium">Active Deals</p>
            <h3 className="text-3xl font-bold mt-2">{metrics.activeDeals}</h3>
          </div>
        </div>
        <div className="bg-emerald-600 text-white p-6 rounded-xl shadow-sm flex justify-between items-start">
          <div>
            <p className="text-sm opacity-80 font-medium">Total Sales Revenue</p>
            <h3 className="text-3xl font-bold mt-2">₹{metrics.revenue}k</h3>
          </div>
        </div>
        <div className="bg-amber-500 text-white p-6 rounded-xl shadow-sm flex justify-between items-start">
          <div>
            <p className="text-sm opacity-80 font-medium">Win Rate</p>
            <h3 className="text-3xl font-bold mt-2">{metrics.winRate}%</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <h2 className="text-base font-bold text-slate-800 mb-4">Lead Sources</h2>
          <div className="h-64 flex justify-center items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={leadStatus} dataKey="count" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={4}>
                  {leadStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <h2 className="text-base font-bold text-slate-800 mb-4">Deal Pipeline Stages</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leadStatus}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip />
                <Bar dataKey="count" fill="#a855f7" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
        <h2 className="text-base font-bold text-slate-800 mb-4">Lead Status Breakdown</h2>
        <div className="space-y-4">
          {leadStatus.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <span className="w-1/4 text-sm font-medium text-slate-600">{item.name}</span>
              <div className="w-2/4 bg-slate-100 h-2 rounded-full overflow-hidden mx-4">
                <div className="bg-blue-600 h-full transition-all duration-500" style={{ width: `${(item.count / (metrics.totalLeads || 1)) * 100}%` }} />
              </div>
              <span className="w-1/4 text-right text-sm font-bold text-slate-800">{item.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
