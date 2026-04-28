import React from 'react';
import { Button } from '@/components/ui/Button';

export default function StaffSettings() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Profile Settings</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your account information and preferences.</p>
        </div>
        <Button>Update Profile</Button>
      </div>
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm max-w-lg space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
          <input type="text" className="w-full border-slate-200 rounded-md" defaultValue="Mark Torres" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
          <input type="email" className="w-full border-slate-200 rounded-md" defaultValue="mark@vivre.com" />
        </div>
      </div>
    </div>
  );
}
