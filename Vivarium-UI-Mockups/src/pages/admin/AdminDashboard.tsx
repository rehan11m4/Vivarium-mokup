import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';

const recentActivity = [
  { id: 1, user: 'John Doe', action: 'completed task', target: 'Clean Rack A1', time: '10 mins ago' },
  { id: 2, user: 'Jane Smith', action: 'added a new facility', target: 'Main Datacenter', time: '2 hours ago' },
  { id: 3, user: 'Mike Johnson', action: 'updated role for', target: 'Staff Member', time: '5 hours ago' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-sm">
          <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">Avg Food Level</div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">78%</span>
            <span className="text-green-600 text-xs font-medium uppercase">Adequate</span>
          </div>
        </div>
        
        <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-sm">
          <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">Avg Water Level</div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">82%</span>
            <span className="text-blue-600 text-xs font-medium uppercase">Stable</span>
          </div>
        </div>
        
        <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-sm">
          <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">Bedding Alerts</div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">14</span>
            <span className="text-red-500 text-xs font-medium uppercase">Needs Change</span>
          </div>
        </div>
        
        <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-sm">
          <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">Low Food/Water</div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">8</span>
            <span className="text-slate-400 text-xs font-medium uppercase font-mono tracking-tighter">Cages</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        <div className="col-span-1 lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-800">Facility Monitoring</h3>
            <div className="text-xs text-blue-600 font-medium cursor-pointer hover:underline">View All Floors &rarr;</div>
          </div>
          <div className="flex-1 p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="py-3 px-6">Cage Group / Location</TableHead>
                  <TableHead className="py-3 px-6">Food Level</TableHead>
                  <TableHead className="py-3 px-6">Water Level</TableHead>
                  <TableHead className="py-3 px-6">Bedding Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="py-4 px-6">
                    <div className="font-medium text-slate-900">Mice Cohort A</div>
                    <div className="text-xs text-slate-400">Room 204, Rack 1, Cages 1-10</div>
                  </TableCell>
                  <TableCell className="py-4 px-6">
                    <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: '85%' }}></div>
                    </div>
                    <div className="text-[10px] mt-1 text-slate-500">85% Capacity</div>
                  </TableCell>
                  <TableCell className="py-4 px-6">
                    <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-500" style={{ width: '92%' }}></div>
                    </div>
                    <div className="text-[10px] mt-1 text-slate-500">92% Capacity</div>
                  </TableCell>
                  <TableCell className="py-4 px-6">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase">Clean</span>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="py-4 px-6">
                    <div className="font-medium text-slate-900">Rat Breeding Pairs</div>
                    <div className="text-xs text-slate-400">Room 112, Rack 3, Cages 1-5</div>
                  </TableCell>
                  <TableCell className="py-4 px-6">
                    <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-500" style={{ width: '42%' }}></div>
                    </div>
                    <div className="text-[10px] mt-1 text-slate-500">42% Capacity</div>
                  </TableCell>
                  <TableCell className="py-4 px-6">
                    <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500" style={{ width: '18%' }}></div>
                    </div>
                    <div className="text-[10px] mt-1 text-slate-500">18% Capacity</div>
                  </TableCell>
                  <TableCell className="py-4 px-6">
                    <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-[10px] font-bold uppercase">Needs Change</span>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="py-4 px-6">
                    <div className="font-medium text-slate-900">Guinea Pig Group</div>
                    <div className="text-xs text-slate-400">Room 309, Floor Pens</div>
                  </TableCell>
                  <TableCell className="py-4 px-6">
                    <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: '95%' }}></div>
                    </div>
                    <div className="text-[10px] mt-1 text-slate-500">95% Capacity</div>
                  </TableCell>
                  <TableCell className="py-4 px-6">
                    <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-500" style={{ width: '99%' }}></div>
                    </div>
                    <div className="text-[10px] mt-1 text-slate-500">99% Capacity</div>
                  </TableCell>
                  <TableCell className="py-4 px-6">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase">Clean</span>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-800">Quick Actions</h3>
            <div className="w-4 h-4 text-slate-400 leading-none">⚙️</div>
          </div>
          <div className="p-5 space-y-4">
            <div className="flex items-center gap-4 p-3 bg-slate-50 border border-slate-100 rounded-lg group cursor-pointer hover:border-blue-200 transition-all">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded flex items-center justify-center text-lg">💧</div>
              <div>
                <div className="text-sm font-semibold text-slate-900">Assign Refill Task</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-tighter">Food/Water Refill</div>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-slate-50 border border-slate-100 rounded-lg group cursor-pointer hover:border-blue-200 transition-all">
              <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded flex items-center justify-center text-lg">📦</div>
              <div>
                <div className="text-sm font-semibold text-slate-900">Order Supplies</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-tighter">Feed & Bedding</div>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-slate-50 border border-slate-100 rounded-lg group cursor-pointer hover:border-blue-200 transition-all">
              <div className="w-10 h-10 bg-red-100 text-red-600 rounded flex items-center justify-center text-lg">🏥</div>
              <div>
                <div className="text-sm font-semibold text-slate-900">Health Report</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-tighter">Vet Attention</div>
              </div>
            </div>
          </div>
          <div className="mt-auto p-5 bg-slate-900 text-white flex flex-col gap-2">
            <div className="text-xs font-bold uppercase text-slate-500">Shift Progress</div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span>Staff Duty (Day)</span>
              <span>72%</span>
            </div>
            <div className="w-full h-1 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-blue-400" style={{ width: '72%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
