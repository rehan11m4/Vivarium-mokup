import React from 'react';
import { Button } from '@/components/ui/Button';

export default function AdminSettings() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">General Settings</h1>
          <p className="text-sm text-slate-500 mt-1">Configure global application preferences.</p>
        </div>
        <Button>Save Changes</Button>
      </div>
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
        <div className="space-y-4 max-w-lg">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Organization Name</label>
            <input type="text" className="w-full border-slate-200 rounded-md" defaultValue="Vivre Facility Management" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Timezone</label>
            <select className="w-full border-slate-200 rounded-md">
              <option>UTC (Coordinated Universal Time)</option>
              <option>EST (Eastern Standard Time)</option>
              <option>PST (Pacific Standard Time)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
