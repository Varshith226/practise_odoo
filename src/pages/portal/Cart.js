import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';

export default function Cart() {
  const navigate = useNavigate();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 bg-white rounded shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-4 font-semibold text-gray-600">Product</th>
                <th className="p-4 font-semibold text-gray-600 text-center">Qty</th>
                <th className="p-4 font-semibold text-gray-600 text-right">Price</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4">
                  <div className="font-bold text-gray-800">Monthly Pro Plan</div>
                  <div className="text-sm text-gray-500">Subscription - 1 Month</div>
                </td>
                <td className="p-4 text-center">
                  <input type="number" defaultValue="1" className="w-16 border rounded p-1 text-center" />
                </td>
                <td className="p-4 text-right font-medium">$99.00</td>
                <td className="p-4 text-center text-red-500 cursor-pointer hover:bg-red-50 rounded">
                  <Trash2 size={18} />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Order Summary */}
        <div className="w-full md:w-80 h-fit bg-white p-6 rounded shadow-sm border">
          <h3 className="font-bold text-lg mb-4">Order Summary</h3>
          <div className="space-y-3 border-b pb-4 mb-4 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>$99.00</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes (15%)</span>
              <span>$14.85</span>
            </div>
          </div>
          <div className="flex justify-between font-bold text-xl mb-6">
            <span>Total</span>
            <span>$113.85</span>
          </div>
          <button 
            onClick={() => navigate('/portal/orders/S0001')} 
            className="w-full bg-primary text-white py-3 rounded flex items-center justify-center gap-2 hover:bg-opacity-90 transition"
          >
            Pay Now <ArrowRight size={18} />
          </button>
          <p className="text-xs text-center text-gray-400 mt-4">Secure Checkout via Stripe/PayPal</p>
        </div>
      </div>
    </div>
  );
}