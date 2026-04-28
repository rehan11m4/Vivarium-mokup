import React from 'react';
import { Button } from '@/components/ui/Button';

export default function AdminNotifications() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Notification Setup</h1>
          <p className="text-sm text-slate-500 mt-1">Configure automated alerts and routing rules.</p>
        </div>
        <Button>Save Preferences</Button>
      </div>
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm max-w-2xl space-y-4 text-sm text-slate-700">
        <label className="flex items-center gap-3 border-b pb-4">
          <input type="checkbox" className="rounded" defaultChecked />
          <div>
            <div className="font-semibold text-slate-900">Critical Cage Alerts</div>
            <div className="text-slate-500 text-xs">Instantly notify assigned staff via SMS when food/water reaches critical levels.</div>
          </div>
        </label>
        <label className="flex items-center gap-3 border-b pb-4">
          <input type="checkbox" className="rounded" defaultChecked />
          <div>
            <div className="font-semibold text-slate-900">Task Reminders</div>
            <div className="text-slate-500 text-xs">Send 15-minute reminders before a scheduled maintenance task.</div>
          </div>
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" className="rounded" />
          <div>
            <div className="font-semibold text-slate-900">Daily Digest</div>
            <div className="text-slate-500 text-xs">Send daily email summary of facility health and pending tasks to managers.</div>
          </div>
        </label>
      </div>
    </div>
  );
}
