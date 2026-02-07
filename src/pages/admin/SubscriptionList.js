import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Filter, Plus, Loader2 } from 'lucide-react';
import axios from 'axios'; // Ensure you have installed axios: npm install axios

export default function SubscriptionList() {
  const navigate = useNavigate();
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 1. Fetch Data from Backend
  useEffect(() => {
    const fetchSubscriptions = async () => {
      try {
        // Adjust URL to match your backend port (e.g., localhost:5000)
        const response = await axios.get('http://localhost:5000/api/subscriptions');
        setSubscriptions(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching subscriptions:", err);
        setError("Failed to load subscriptions");
        setLoading(false);
      }
    };

    fetchSubscriptions();
  }, []);

  // 2. Helper for Status Colors
  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Quotation Sent':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Draft':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Cancelled':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        <Loader2 className="animate-spin mr-2" /> Loading Subscriptions...
      </div>
    );
  }

  if (error) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Subscriptions</h1>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg bg-white hover:bg-gray-50 transition-colors">
            <Filter size={18} /> Filter
          </button>
          
          {/* Navigate to Create Page */}
          <button 
            onClick={() => navigate('/app/subscriptions/new')}
            className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg shadow hover:bg-opacity-90 transition-all"
          >
            <Plus size={18} /> Create
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {subscriptions.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No subscriptions found. Create one to get started.</div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <tr>
                <th className="p-4">Reference</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Date Created</th>
                <th className="p-4 text-right">Total</th>
                <th className="p-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {subscriptions.map((s) => (
                <tr 
                  key={s.id} 
                  onClick={() => navigate(`/app/subscriptions/${s.id}`)}
                  className="hover:bg-blue-50 cursor-pointer transition-colors duration-150"
                >
                  <td className="p-4 font-bold text-primary">SUB/{new Date().getFullYear()}/{String(s.id).padStart(3, '0')}</td>
                  <td className="p-4 font-medium text-gray-900">{s.customerName}</td>
                  <td className="p-4 text-gray-500 text-sm">
                    {new Date(s.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-right font-medium text-gray-900">
                    ${parseFloat(s.totalAmount).toFixed(2)}
                  </td>
                  <td className="p-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase border ${getStatusColor(s.status)}`}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}