import React from 'react';
import { Search, Filter, Download } from 'lucide-react';

const PAYMENTS = [
  { id: 'PAY/001', date: 'Oct 24, 2023', customer: 'Acme Corp', amount: 113.85, method: 'Stripe', status: 'Posted' },
  { id: 'PAY/002', date: 'Oct 23, 2023', customer: 'Globex Inc', amount: 99.00, method: 'Bank Wire', status: 'Posted' },
  { id: 'PAY/003', date: 'Oct 22, 2023', customer: 'Soylent Corp', amount: 29.00, method: 'PayPal', status: 'Pending' },
];

export default function PaymentList() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Payments</h1>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-4 py-2 border rounded bg-white hover:bg-gray-50">
             <Filter size={18} /> Filter
           </button>
           <button className="flex items-center gap-2 px-4 py-2 border rounded bg-white hover:bg-gray-50">
             <Download size={18} /> Export
           </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b text-sm text-gray-600">
            <tr>
              <th className="p-4">Payment Ref</th>
              <th className="p-4">Date</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Journal</th>
              <th className="p-4 text-right">Amount</th>
              <th className="p-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {PAYMENTS.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50 cursor-pointer">
                <td className="p-4 font-bold text-primary">{p.id}</td>
                <td className="p-4">{p.date}</td>
                <td className="p-4">{p.customer}</td>
                <td className="p-4 text-sm text-gray-500">{p.method}</td>
                <td className="p-4 text-right font-medium">${p.amount.toFixed(2)}</td>
                <td className="p-4 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${p.status === 'Posted' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}>
                    {p.status}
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