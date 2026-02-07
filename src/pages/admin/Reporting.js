import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const DATA = [
  { name: 'Jan', revenue: 4000, churn: 2 },
  { name: 'Feb', revenue: 3000, churn: 1 },
  { name: 'Mar', revenue: 5000, churn: 3 },
  { name: 'Apr', revenue: 7000, churn: 2 },
];

export default function Reporting() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Reporting & Analytics</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded shadow-sm">
          <h3 className="font-bold mb-4 text-gray-700">Monthly Revenue (MRR)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DATA}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#714B67" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded shadow-sm">
          <h3 className="font-bold mb-4 text-gray-700">Churn Rate</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DATA}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="churn" stroke="#dc3545" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}