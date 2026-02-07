import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Tag } from 'lucide-react';

const DISCOUNTS = [
  { id: 1, name: 'Welcome 10%', code: 'WELCOME10', type: 'Percentage', value: '10%', status: 'Active' },
  { id: 2, name: 'Black Friday', code: 'BF2023', type: 'Fixed Amount', value: '$50.00', status: 'Expired' },
];

export default function DiscountList() {
  const navigate = useNavigate();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Discount Rules</h1>
        <button 
          onClick={() => navigate('/app/discounts/new')}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded shadow hover:bg-opacity-90"
        >
          <Plus size={18} /> New
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b text-sm text-gray-600">
            <tr>
              <th className="p-4">Program Name</th>
              <th className="p-4">Code</th>
              <th className="p-4">Type</th>
              <th className="p-4">Value</th>
              <th className="p-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {DISCOUNTS.map((d) => (
              <tr key={d.id} className="hover:bg-gray-50 cursor-pointer">
                <td className="p-4 font-medium text-primary">{d.name}</td>
                <td className="p-4 font-mono bg-gray-50 w-fit px-2 rounded">{d.code}</td>
                <td className="p-4">{d.type}</td>
                <td className="p-4 font-bold">{d.value}</td>
                <td className="p-4 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${d.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {d.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}