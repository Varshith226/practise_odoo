import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Printer, Download } from 'lucide-react';

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-6">
        <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-primary">
          <ArrowLeft size={16} className="mr-2" /> Back
        </button>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-50 text-sm">
            <Printer size={16} /> Print
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded hover:bg-opacity-90 text-sm">
            <Download size={16} /> Download
          </button>
        </div>
      </div>

      <div className="bg-white p-8 rounded shadow-lg border border-gray-200">
        <div className="border-b pb-6 mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Sales Order {id}</h1>
            <p className="text-gray-500 mt-2">Date: October 24, 2023</p>
          </div>
          <div className="text-right">
             <span className="bg-green-100 text-green-700 px-4 py-2 rounded text-sm font-bold border border-green-200">
               PAID / ACTIVE
             </span>
          </div>
        </div>

        {/* Address Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-10">
          <div>
            <h3 className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-3">Invoicing & Shipping Address</h3>
            <div className="text-gray-700 leading-relaxed">
              <p className="font-bold text-black">Mitchell Admin</p>
              <p>215 Vine St</p>
              <p>Scranton, PA 18503</p>
              <p>United States</p>
              <p className="mt-2 text-primary">admin@yourcompany.com</p>
            </div>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-3">Your Contact</h3>
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center font-bold">O</div>
               <div>
                 <p className="font-bold">Odoo Bot</p>
                 <p className="text-sm text-gray-500">Sales Manager</p>
               </div>
            </div>
          </div>
        </div>

        {/* Line Items */}
        <div className="mb-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-3 font-semibold text-gray-600">Product</th>
                <th className="py-3 font-semibold text-gray-600 text-center">Quantity</th>
                <th className="py-3 font-semibold text-gray-600 text-right">Unit Price</th>
                <th className="py-3 font-semibold text-gray-600 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="border-b border-gray-100">
                <td className="py-4">
                  <span className="font-medium">Monthly Pro Plan</span>
                  <div className="text-xs text-gray-400">Recurring Subscription</div>
                </td>
                <td className="py-4 text-center">1.00</td>
                <td className="py-4 text-right">$99.00</td>
                <td className="py-4 text-right font-medium">$99.00</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-64 space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Untaxed Amount</span>
              <span>$99.00</span>
            </div>
            <div className="flex justify-between text-gray-600 border-b pb-3">
              <span>Taxes (15%)</span>
              <span>$14.85</span>
            </div>
            <div className="flex justify-between font-bold text-xl text-gray-900">
              <span>Total</span>
              <span>$113.85</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}