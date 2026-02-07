import React, { useState } from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function SubscriptionDetail() {
  const navigate = useNavigate();
  const [status, setStatus] = useState('Draft'); // States: Draft, Sent, Active, Closed

  // The lifecycle stages visualization
  const stages = ['Draft', 'Sent', 'Active', 'Closed'];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      
      {/* 1. Header & Actions */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/app/subscriptions')} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={20} className="text-gray-500" />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">SUB/2023/001</h1>
        </div>
        
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-50 bg-white text-gray-700">
            <Printer size={16} /> Print
          </button>
          
          {status === 'Draft' && (
            <>
              <button onClick={() => setStatus('Sent')} className="px-4 py-2 bg-secondary text-white rounded hover:bg-opacity-90">
                Send by Email
              </button>
              <button onClick={() => setStatus('Active')} className="px-4 py-2 bg-primary text-white rounded hover:bg-opacity-90">
                Confirm
              </button>
            </>
          )}
          
          {status === 'Active' && (
             <button onClick={() => setStatus('Closed')} className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
                Close Subscription
             </button>
          )}
        </div>
      </div>

      {/* 2. Status Bar (The Odoo "Ribbon") */}
      <div className="bg-white border rounded-t-lg shadow-sm p-4 flex justify-end mb-1">
        <div className="flex border rounded-md overflow-hidden bg-gray-50">
          {stages.map((stage) => (
            <div 
              key={stage}
              className={`px-6 py-2 text-sm font-medium border-r last:border-0 relative
                ${status === stage ? 'bg-primary text-white' : 'text-gray-500'}
              `}
            >
              {stage}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Main Form Content */}
      <div className="bg-white p-8 rounded-b-lg shadow-sm border border-t-0">
        
        {/* Customer Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-8">
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Customer</h3>
            <div className="space-y-1">
              <p className="text-lg font-bold text-gray-800">Acme Corporation</p>
              <p className="text-gray-600">123 Business Rd, Tech City</p>
              <p className="text-gray-600">United States</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-500">Date of Order</label>
              <p className="font-medium">Oct 24, 2023</p>
            </div>
            <div>
              <label className="text-sm text-gray-500">Recurring Plan</label>
              <p className="font-medium text-primary">Monthly Standard</p>
            </div>
            <div>
              <label className="text-sm text-gray-500">End Date</label>
              <p className="font-medium">--</p>
            </div>
            <div>
               <label className="text-sm text-gray-500">Next Invoice</label>
               <p className="font-medium">Nov 24, 2023</p>
            </div>
          </div>
        </div>

        {/* Order Lines Table */}
        <div className="mt-8">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Order Lines</h3>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-2 font-semibold text-gray-600">Product</th>
                <th className="py-2 font-semibold text-gray-600 text-right">Quantity</th>
                <th className="py-2 font-semibold text-gray-600 text-right">Unit Price</th>
                <th className="py-2 font-semibold text-gray-600 text-right">Taxes</th>
                <th className="py-2 font-semibold text-gray-600 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="py-4">SaaS Basic Subscription</td>
                <td className="py-4 text-right">1.00</td>
                <td className="py-4 text-right">$29.00</td>
                <td className="py-4 text-right text-gray-500">15%</td>
                <td className="py-4 text-right font-medium">$29.00</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Totals Section */}
        <div className="flex justify-end mt-6">
          <div className="w-64">
            <div className="flex justify-between py-2 text-gray-600">
              <span>Untaxed Amount</span>
              <span>$29.00</span>
            </div>
            <div className="flex justify-between py-2 text-gray-600 border-b">
              <span>Taxes</span>
              <span>$4.35</span>
            </div>
            <div className="flex justify-between py-3 text-xl font-bold text-gray-800">
              <span>Total</span>
              <span>$33.35</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}