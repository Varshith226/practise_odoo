import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, X } from 'lucide-react';

export default function DiscountForm() {
  const navigate = useNavigate();
  const [type, setType] = useState('percent'); // 'percent' or 'fixed'

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">New Discount Rule</h1>
        <div className="flex gap-3">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-50">
            <X size={18} /> Discard
          </button>
          <button className="flex items-center gap-2 bg-primary text-white px-6 py-2 rounded hover:bg-opacity-90">
            <Save size={18} /> Save
          </button>
        </div>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-sm border">
        {/* Header Inputs */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Program Name</label>
            <input className="w-full text-xl font-semibold p-2 border-b-2 border-gray-200 focus:border-primary outline-none" placeholder="e.g. Summer Sale" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Discount Code</label>
            <input className="w-full text-xl font-mono p-2 border-b-2 border-gray-200 focus:border-primary outline-none uppercase" placeholder="SUMMER2023" />
          </div>
        </div>

        {/* Configuration Tabs */}
        <div className="grid grid-cols-2 gap-10">
          <div>
            <h3 className="text-sm uppercase tracking-wide text-gray-500 font-bold mb-4 border-b pb-2">Conditions</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Minimum Quantity</label>
                <input type="number" className="w-full p-2 border rounded" defaultValue={1} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Start Date</label>
                <input type="date" className="w-full p-2 border rounded" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">End Date</label>
                <input type="date" className="w-full p-2 border rounded" />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-wide text-gray-500 font-bold mb-4 border-b pb-2">Rewards</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Apply On</label>
                <select className="w-full p-2 border rounded bg-white">
                  <option>Current Order</option>
                  <option>Specific Product</option>
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Type</label>
                  <select 
                    className="w-full p-2 border rounded bg-white"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                  >
                    <option value="percent">Percentage</option>
                    <option value="fixed">Fixed Amount</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Value</label>
                  <div className="relative">
                    <input className="w-full p-2 border rounded pl-8" placeholder="0" />
                    <span className="absolute left-3 top-2 text-gray-400">
                      {type === 'fixed' ? '$' : '%'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}