import React from 'react';
import { Button } from '@/components/ui/Button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';

export default function AdminRoles() {
  const roles = [
    { name: 'Super Admin', access: 'All Facilities, System Core', users: 2 },
    { name: 'Facility Manager', access: 'Assigned Facilities', users: 4 },
    { name: 'Technician / Staff', access: 'Assigned Floors/Rooms', users: 24 },
    { name: 'Viewer / Auditor', access: 'Read-only Reports', users: 8 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Roles & Access</h1>
          <p className="text-sm text-slate-500 mt-1">Manage user roles and permissions across the facility.</p>
        </div>
        <Button>Create New Role</Button>
      </div>
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Role Name</TableHead>
              <TableHead>Access Level</TableHead>
              <TableHead>Active Users</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {roles.map(r => (
              <TableRow key={r.name}>
                <TableCell className="font-semibold text-slate-900">{r.name}</TableCell>
                <TableCell className="text-slate-600">{r.access}</TableCell>
                <TableCell>{r.users}</TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm">Edit Permissions</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
