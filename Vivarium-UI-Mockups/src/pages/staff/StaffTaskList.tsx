import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Clock, MapPin, AlertCircle, CheckCircle2 } from 'lucide-react';

const tasks = [
  { id: 'TSK-1042', title: 'Routine Audit Rack A-42', facility: 'Primary Datacenter', location: 'Floor 1, Room A, Rack 42', status: 'Pending', priority: 'High', due: 'Today, 4:00 PM', description: 'Perform full visual audit of connectivity and power links on Rack A-42.' },
  { id: 'TSK-1043', title: 'Cage Cleaning Sector B', facility: 'Secondary Node', location: 'Floor 2, Room C', status: 'In Progress', priority: 'Medium', due: 'Tomorrow, 10:00 AM', description: 'Standard cleaning procedure for the security cages.' },
];

const getPriorityVariant = (priority: string) => {
  switch(priority) {
    case 'Critical': return 'destructive';
    case 'High': return 'warning';
    default: return 'secondary';
  }
};

export default function StaffTaskList() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">My Tasks</h1>
        <p className="text-sm text-slate-500 mt-1">You have 2 pending tasks today.</p>
      </div>

      <div className="space-y-4">
        {tasks.map((task) => (
          <Card key={task.id} className="overflow-hidden border-slate-200">
            <div className={`h-1 w-full ${task.priority === 'High' || task.priority === 'Critical' ? 'bg-orange-500' : 'bg-blue-500'}`} />
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start mb-2">
                 <Badge variant={getPriorityVariant(task.priority)} className="mb-2">{task.priority}</Badge>
                 <Badge variant={task.status === 'In Progress' ? 'warning' : 'outline'}>{task.status}</Badge>
              </div>
              <CardTitle className="text-lg leading-tight text-slate-900">{task.title}</CardTitle>
              <div className="flex items-center text-sm text-slate-500 mt-2">
                <MapPin className="w-4 h-4 mr-1 shrink-0 text-slate-400" />
                <span className="truncate">{task.location} ({task.facility})</span>
              </div>
              <div className="flex items-center text-sm text-slate-500 mt-1">
                <Clock className="w-4 h-4 mr-1 shrink-0 text-slate-400" />
                <span>Due: {task.due}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-700 mb-4 line-clamp-2">{task.description}</p>
              
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
                {task.status === 'Pending' ? (
                  <Button className="w-full sm:w-auto text-blue-600 bg-blue-50 hover:bg-blue-100 border-none shadow-none">
                    <AlertCircle className="w-4 h-4 mr-2" /> Start Task
                  </Button>
                ) : (
                  <Button variant="success" className="w-full sm:w-auto">
                    <CheckCircle2 className="w-4 h-4 mr-2" /> Complete Task
                  </Button>
                )}
                <Button variant="outline" className="w-full sm:w-auto text-slate-600 border-slate-200">View Details</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
