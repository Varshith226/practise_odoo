import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';

const PLANS = [
  { id: 1, name: 'Monthly Standard', price: 29.00, features: ['5 Users', 'Basic Support', '1GB Storage'] },
  { id: 2, name: 'Monthly Pro', price: 99.00, features: ['Unlimited Users', '24/7 Support', '100GB Storage'], popular: true },
  { id: 3, name: 'Yearly Enterprise', price: 999.00, features: ['Custom Integrations', 'Dedicated Manager', 'Unlimited Storage'] },
];

export default function Shop() {
  const navigate = useNavigate();

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">Choose Your Plan</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PLANS.map((plan) => (
          <div key={plan.id} className={`bg-white rounded-xl shadow-sm border flex flex-col relative ${plan.popular ? 'border-primary ring-2 ring-primary ring-opacity-50' : 'border-gray-200'}`}>
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold tracking-wide">
                MOST POPULAR
              </span>
            )}
            <div className="p-6 text-center border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-700">{plan.name}</h3>
              <div className="mt-4 flex items-baseline justify-center">
                <span className="text-4xl font-extrabold text-gray-900">${plan.price}</span>
                <span className="ml-1 text-xl text-gray-500">/mo</span>
              </div>
            </div>
            <div className="p-6 flex-1">
              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check size={18} className="text-green-500 mr-2" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-gray-50 rounded-b-xl">
              <button 
                onClick={() => navigate('/portal/cart')}
                className={`w-full py-3 rounded-lg font-semibold transition ${plan.popular ? 'bg-primary text-white hover:bg-opacity-90' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}