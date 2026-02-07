import React from 'react';

export default function Configuration() {
  return (
    <div className="p-6 max-w-3xl">
      <h1 className="text-2xl font-bold mb-6">Configuration</h1>
      
      <div className="bg-white p-6 rounded shadow-sm mb-6">
        <h2 className="text-lg font-bold mb-4">General Settings</h2>
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <span>Enable Automatic Invoice Generation</span>
                <input type="checkbox" defaultChecked className="toggle" />
            </div>
            <div className="flex items-center justify-between">
                <span>Send Welcome Email on Sign Up</span>
                <input type="checkbox" defaultChecked className="toggle" />
            </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded shadow-sm">
        <h2 className="text-lg font-bold mb-4">Tax Rules</h2>
        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium mb-1">Default Tax Rate (%)</label>
                <input type="number" className="border p-2 rounded w-full" defaultValue={15} />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">Tax Label</label>
                <input type="text" className="border p-2 rounded w-full" defaultValue="VAT" />
            </div>
        </div>
        <button className="mt-4 bg-primary text-white px-4 py-2 rounded">Save Settings</button>
      </div>
    </div>
  );
}