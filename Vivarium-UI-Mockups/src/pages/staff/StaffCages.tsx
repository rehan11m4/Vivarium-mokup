import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Box, Droplets, Wind, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function StaffCages() {
  const assignedRacks = [
    { id: 'RK-102', cages: 12, alerts: 1, location: 'Room Alpha' },
    { id: 'RK-105', cages: 8, alerts: 0, location: 'Room Alpha' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Cage Monitoring</h1>
          <p className="text-sm text-slate-500 mt-1">Review your assigned cages and submit status reports.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {assignedRacks.map(rack => (
          <Card key={rack.id}>
            <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Rack {rack.id}</CardTitle>
                <p className="text-xs text-slate-500 mt-1">{rack.location}</p>
              </div>
              {rack.alerts > 0 ? (
                <div className="flex items-center gap-1 text-red-600 bg-red-50 px-2 py-1 flex-shrink-0 rounded text-xs font-bold">
                  <AlertTriangle className="w-3.5 h-3.5" /> {rack.alerts} Alert
                </div>
              ) : (
                <div className="text-green-600 bg-green-50 px-2 py-1 rounded flex-shrink-0 text-xs font-bold">
                  All Clear
                </div>
              )}
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Total Cages</span>
                <span className="font-semibold">{rack.cages}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-slate-50 p-2 rounded text-center border border-slate-100">
                  <Droplets className="w-4 h-4 mx-auto text-blue-500 mb-1" />
                  <div className="text-[10px] uppercase text-slate-500 font-semibold mb-1">Water</div>
                  <div className="text-xs font-bold text-slate-800">Checked</div>
                </div>
                <div className="bg-slate-50 p-2 rounded text-center border border-slate-100">
                  <Box className="w-4 h-4 mx-auto text-amber-500 mb-1" />
                  <div className="text-[10px] uppercase text-slate-500 font-semibold mb-1">Food</div>
                  <div className="text-xs font-bold text-slate-800">Checked</div>
                </div>
                <div className="bg-slate-50 p-2 rounded text-center border border-slate-100">
                  <Wind className="w-4 h-4 mx-auto text-cyan-500 mb-1" />
                  <div className="text-[10px] uppercase text-slate-500 font-semibold mb-1">Air</div>
                  <div className="text-xs font-bold text-slate-800">Checked</div>
                </div>
              </div>
              <Button className="w-full" variant="outline">View Grid</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
