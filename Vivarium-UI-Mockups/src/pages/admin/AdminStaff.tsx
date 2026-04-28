import React from 'react';
import { Button } from '@/components/ui/Button';
import { Plus, Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';

export default function AdminStaff() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Staff Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage facility staff, shifts, and assignments.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> Add Staff Member
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between bg-slate-50/50">
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input className="pl-9" placeholder="Search staff members..." />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon"><Filter className="w-4 h-4" /></Button>
          </div>
        </div>
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Current Assignment</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">Dr. Sarah Jenkins</TableCell>
              <TableCell>Head Tech</TableCell>
              <TableCell>Facility Alpha - Floor 2</TableCell>
              <TableCell><span className="text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-semibold">Active</span></TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Mark Torres</TableCell>
              <TableCell>Technician</TableCell>
              <TableCell>Off Duty</TableCell>
              <TableCell><span className="text-slate-600 bg-slate-100 px-2 py-1 rounded text-xs font-semibold">Offline</span></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
