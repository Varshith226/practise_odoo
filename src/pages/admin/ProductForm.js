import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, X } from 'lucide-react';

export default function ProductForm() {
  const navigate = useNavigate();

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Control Bar */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">New Product</h1>
        <div className="flex gap-3">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-50 text-gray-600">
            <X size={18} /> Discard
          </button>
          <button onClick={() => navigate('/app/products')} className="flex items-center gap-2 bg-primary text-white px-6 py-2 rounded hover:bg-opacity-90 shadow-sm">
            <Save size={18} /> Save
          </button>
        </div>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
        
        {/* Top Section */}
        <div className="mb-8">
          <label className="block text-sm font-bold text-gray-700 mb-1">Product Name</label>
          <input 
            className="w-full text-2xl font-semibold p-2 border-b-2 border-gray-200 focus:border-primary outline-none placeholder-gray-300" 
            placeholder="e.g. Gold Subscription Plan" 
            autoFocus
          />
        </div>

        {/* Tabs / Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* General Information */}
          <div>
            <h3 className="text-sm uppercase tracking-wide text-gray-500 font-bold mb-4 border-b pb-2">General Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Product Type</label>
                <select className="w-full p-2 border rounded bg-white">
                  <option>Service</option>
                  <option>Consumable</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Sales Price</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-gray-400">$</span>
                    <input className="w-full pl-8 p-2 border rounded" placeholder="0.00" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Cost</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-gray-400">$</span>
                    <input className="w-full pl-8 p-2 border rounded" placeholder="0.00" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Subscription Details */}
          <div>
            <h3 className="text-sm uppercase tracking-wide text-gray-500 font-bold mb-4 border-b pb-2">Subscription Details</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <input type="checkbox" id="recurring" className="w-4 h-4 text-primary" defaultChecked />
                <label htmlFor="recurring" className="font-medium text-gray-700">Recurring Product</label>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Billing Period</label>
                <select className="w-full p-2 border rounded bg-white">
                  <option>Monthly</option>
                  <option>Yearly</option>
                  <option>Quarterly</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Automatic Closing</label>
                <input className="w-full p-2 border rounded" placeholder="Days unpaid before closing" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}