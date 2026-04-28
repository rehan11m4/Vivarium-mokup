import React from 'react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { AlertCircle, Clock, CheckCircle2 } from 'lucide-react';

export default function AdminIncidents() {
  const incidents = [
    { id: 'INC-2094', title: 'Temperature fluctuation in RM2', priority: 'High', status: 'Open', time: '10 mins ago', room: 'RM2 - Sector B' },
    { id: 'INC-2093', title: 'Water sensor offline', priority: 'Medium', status: 'In Progress', time: '2 hours ago', room: 'RM1 - Sector A' },
    { id: 'INC-2092', title: 'Routine cleaning delayed', priority: 'Low', status: 'Resolved', time: '1 day ago', room: 'RM4 - Sector D' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Incident Management</h1>
          <p className="text-sm text-slate-500 mt-1">Review and resolve reported incidents across all facilities.</p>
        </div>
        <Button variant="outline">Export Log</Button>
      </div>

      <div className="grid gap-4">
        {incidents.map(inc => (
          <div key={inc.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex gap-4 items-start">
              <div className="mt-1">
                {inc.status === 'Resolved' ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <AlertCircle className="w-5 h-5 text-amber-500" />}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-semibold text-slate-500">{inc.id}</span>
                  <Badge variant={inc.priority === 'High' ? 'destructive' : inc.priority === 'Medium' ? 'warning' : 'secondary'}>{inc.priority} Priority</Badge>
                  <Badge variant={inc.status === 'Resolved' ? 'success' : 'outline'}>{inc.status}</Badge>
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-1">{inc.title}</h3>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {inc.time}</span>
                  <span className="font-medium">Location: {inc.room}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">Details</Button>
              {inc.status !== 'Resolved' && <Button size="sm">Resolve</Button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
