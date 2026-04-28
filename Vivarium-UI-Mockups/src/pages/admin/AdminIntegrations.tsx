import React from 'react';
import { Button } from '@/components/ui/Button';

export default function AdminIntegrations() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Integration Hub</h1>
          <p className="text-sm text-slate-500 mt-1">Connect third-party hardware, sensors, and external APIs.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-slate-900">SenseApi Hardware</h3>
            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full font-semibold">Connected</span>
          </div>
          <p className="text-sm text-slate-500 mb-4">Live telemetry streams for temperature and humidity sensors.</p>
          <Button variant="outline" size="sm">Configure</Button>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-slate-900">Vision System Camera</h3>
            <span className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-full font-semibold">Not Configured</span>
          </div>
          <p className="text-sm text-slate-500 mb-4">Connect CV camera feed for live cage video streaming.</p>
          <Button size="sm">Connect API</Button>
        </div>
      </div>
    </div>
  );
}
