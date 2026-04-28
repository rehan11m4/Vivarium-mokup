import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Search, Plus, MapPin, Eye, Edit, Trash2 } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';

const initialFacilities = [
  { id: 'FAC-001', name: 'Primary Datacenter', location: 'New York, NY', floors: 3, rooms: 15, racks: 120, status: 'Active' },
  { id: 'FAC-002', name: 'Secondary Node Alpha', location: 'Newark, NJ', floors: 1, rooms: 4, racks: 45, status: 'Active' },
  { id: 'FAC-003', name: 'West Coast Hub', location: 'San Jose, CA', floors: 2, rooms: 8, racks: 80, status: 'Maintenance' },
];

export default function FacilityList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [facilities, setFacilities] = useState(initialFacilities);
  const [facilityModal, setFacilityModal] = useState<{isOpen: boolean, data: any}>({ isOpen: false, data: null });
  const [formData, setFormData] = useState<any>({});

  const navigate = useNavigate();

  const handleSaveFacility = () => {
    if (facilityModal.data) {
      setFacilities(facilities.map(fac => fac.id === facilityModal.data.id ? { ...fac, ...formData } : fac));
    } else {
      setFacilities([...facilities, { id: `FAC-${Date.now()}`, floors: 0, rooms: 0, racks: 0, ...formData }]);
    }
    setFacilityModal({ isOpen: false, data: null });
  };

  const handleDeleteFacility = (id: string) => {
    if (confirm('Are you sure you want to delete this facility?')) {
      setFacilities(facilities.filter(fac => fac.id !== id));
    }
  };

  const filteredFacilities = facilities.filter(fac => 
    fac.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    fac.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Facility Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your data centers and nodes.</p>
        </div>
        <Button onClick={() => { setFormData({}); setFacilityModal({ isOpen: true, data: null }); }}>
          <Plus className="w-4 h-4 mr-2" /> Add Facility
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3 border-b border-slate-100 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <CardTitle className="text-lg">All Facilities</CardTitle>
          <div className="w-full sm:w-64">
            <Input 
              placeholder="Search facilities..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search className="w-4 h-4" />}
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Facility Name</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Hierarchy</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredFacilities.map((fac) => (
                <TableRow key={fac.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-900">{fac.name}</span>
                      <span className="text-xs text-slate-500">{fac.id}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm text-slate-600">
                      <MapPin className="w-4 h-4 mr-1 text-slate-400 shrink-0" /> {fac.location}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-slate-600">
                      {fac.floors} Floors, {fac.rooms} Rooms, {fac.racks} Racks
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={fac.status === 'Active' ? 'success' : 'warning'}>
                      {fac.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-blue-600 hover:bg-blue-50" onClick={() => navigate(`/admin/facilities/${fac.id}`)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-blue-600 hover:bg-blue-50" onClick={() => { setFormData(fac); setFacilityModal({ isOpen: true, data: fac }); }}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-red-600 hover:bg-red-50" onClick={() => handleDeleteFacility(fac.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Modal 
        isOpen={facilityModal.isOpen} 
        onClose={() => setFacilityModal({ isOpen: false, data: null })} 
        title={facilityModal.data ? 'Edit Facility' : 'Add Facility'}
      >
        <div className="space-y-4 pt-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Facility Name</label>
            <Input 
              value={formData.name || ''} 
              onChange={e => setFormData({ ...formData, name: e.target.value })} 
              placeholder="e.g. Primary Datacenter" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Location</label>
            <Input 
              value={formData.location || ''} 
              onChange={e => setFormData({ ...formData, location: e.target.value })} 
              placeholder="e.g. New York, NY" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Status</label>
            <select 
              className="flex h-9 w-full rounded border border-slate-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-600"
              value={formData.status || 'Active'}
              onChange={e => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="Active">Active</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Offline">Offline</option>
            </select>
          </div>
          <div className="pt-4 flex justify-end gap-2 border-t border-slate-100">
            <Button variant="outline" onClick={() => setFacilityModal({ isOpen: false, data: null })}>Cancel</Button>
            <Button onClick={handleSaveFacility}>Save Facility</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
