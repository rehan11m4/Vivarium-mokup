import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function StaffSchedule() {
  const shifts = [
    { date: 'Today, Oct 26', time: '08:00 AM - 04:00 PM', location: 'Facility Alpha, Floor 1', role: 'Primary Technician' },
    { date: 'Tomorrow, Oct 27', time: '08:00 AM - 04:00 PM', location: 'Facility Alpha, Floor 1', role: 'Primary Technician' },
    { date: 'Friday, Oct 29', time: '10:00 AM - 06:00 PM', location: 'Facility Beta, Floor 2', role: 'Support Technician' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Shift Schedule</h1>
          <p className="text-sm text-slate-500 mt-1">View your upcoming shifts and requested time off.</p>
        </div>
        <Button variant="outline" className="gap-2"><CalendarDays className="w-4 h-4"/> Request Time Off</Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shifts.map((shift, i) => (
          <Card key={i} className={i === 0 ? "border-blue-200 shadow-md ring-1 ring-blue-50" : ""}>
            {i === 0 && <div className="bg-blue-600 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-t-lg">Current Shift</div>}
            <CardHeader className={i === 0 ? "pt-4" : ""}>
              <CardTitle className="text-lg">{shift.date}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
               <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock className="w-4 h-4 text-slate-400" /> {shift.time}
               </div>
               <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin className="w-4 h-4 text-slate-400" /> {shift.location}
               </div>
               <div className="text-sm font-medium text-slate-800 bg-slate-50 p-2 rounded mt-2 border border-slate-100">
                  {shift.role}
               </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
