import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter } from 'lucide-react';

const PRODUCTS = [
  { id: 1, name: 'SaaS Basic', price: 29.00, cost: 5.00, type: 'Service', recurring: 'Monthly' },
  { id: 2, name: 'SaaS Pro', price: 99.00, cost: 15.00, type: 'Service', recurring: 'Monthly' },
  { id: 3, name: 'Implementation Fee', price: 500.00, cost: 200.00, type: 'Service', recurring: 'One-time' },
];

export default function ProductList() {
  const navigate = useNavigate();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Products</h1>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input 
              placeholder="Search..." 
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 w-64"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 bg-white">
            <Filter size={18} /> Filter
          </button>
          <button 
            onClick={() => navigate('/app/products/new')}
            className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition shadow-sm"
          >
            <Plus size={18} /> New
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 font-semibold text-sm border-b">
            <tr>
              <th className="p-4">Product Name</th>
              <th className="p-4">Type</th>
              <th className="p-4">Recurring</th>
              <th className="p-4">Sales Price</th>
              <th className="p-4">Cost</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {PRODUCTS.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50 cursor-pointer transition">
                <td className="p-4 font-medium text-primary">{p.name}</td>
                <td className="p-4 text-gray-600">{p.type}</td>
                <td className="p-4">
                  <span className={`text-xs px-2 py-1 rounded-full ${p.recurring === 'Monthly' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>
                    {p.recurring}
                  </span>
                </td>
                <td className="p-4">${p.price.toFixed(2)}</td>
                <td className="p-4 text-gray-500">${p.cost.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}