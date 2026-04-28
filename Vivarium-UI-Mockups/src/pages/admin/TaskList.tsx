import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Search, Plus, Filter, Eye } from 'lucide-react';

const tasks = [
  { id: 'TSK-1042', title: 'Routine Audit Rack A-42', facility: 'Primary Datacenter', assignee: 'Staff A', status: 'Pending', priority: 'High', dueDate: 'Today, 4:00 PM' },
  { id: 'TSK-1043', title: 'Cage Cleaning Sector B', facility: 'Secondary Node', assignee: 'Staff B', status: 'In Progress', priority: 'Medium', dueDate: 'Tomorrow, 10:00 AM' },
  { id: 'TSK-1044', title: 'Hardware Replacement', facility: 'Primary Datacenter', assignee: 'Staff A', status: 'Completed', priority: 'Critical', dueDate: 'Yesterday' },
  { id: 'TSK-1045', title: 'Temperature Check', facility: 'East Wing', assignee: 'Staff C', status: 'Pending', priority: 'Low', dueDate: 'Oct 28' },
];

const getStatusVariant = (status: string) => {
  switch(status) {
    case 'Completed': return 'success';
    case 'In Progress': return 'warning';
    default: return 'secondary';
  }
};

const getPriorityVariant = (priority: string) => {
  switch(priority) {
    case 'Critical': return 'destructive';
    case 'High': return 'warning';
    case 'Medium': return 'secondary';
    default: return 'outline';
  }
};

export default function TaskList() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Task Monitoring</h1>
          <p className="text-sm text-slate-500 mt-1">Monitor and manage facility tasks.</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" /> Create Task
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3 border-b border-slate-100 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <CardTitle className="text-lg">All Tasks</CardTitle>
          <div className="flex w-full sm:w-auto items-center gap-2">
            <div className="w-full sm:w-64">
              <Input 
                placeholder="Search tasks..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={<Search className="w-4 h-4" />}
              />
            </div>
            <Button variant="outline" size="icon" className="shrink-0">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Task ID / Title</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Assignee</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-900">{task.title}</span>
                      <span className="text-xs text-slate-500">{task.id}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">{task.facility}</TableCell>
                  <TableCell className="text-sm font-medium">{task.assignee}</TableCell>
                  <TableCell>
                    <Badge variant={getPriorityVariant(task.priority)}>
                      {task.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(task.status)}>
                      {task.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-slate-500">
                    {task.dueDate}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="h-8">
                      <Eye className="w-4 h-4 mr-2" /> View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
