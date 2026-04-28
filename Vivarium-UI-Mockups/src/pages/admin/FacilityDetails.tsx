import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { ArrowLeft, MapPin, Building2, Server, CheckCircle2, AlertCircle, Plus, ChevronDown, ChevronRight, Edit, Trash2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Modal } from '@/components/ui/Modal';

// Mock facility data
const initialFacilityData = {
  id: 'FAC-001',
  name: 'Primary Datacenter',
  location: 'New York, NY',
  status: 'Active',
  manager: 'Sarah Manager',
  totalCages: 120,
  activeCages: 102,
  occupancyHistory: [
    { name: 'Jan', occupancy: 70 },
    { name: 'Feb', occupancy: 75 },
    { name: 'Mar', occupancy: 78 },
    { name: 'Apr', occupancy: 80 },
    { name: 'May', occupancy: 82 },
    { name: 'Jun', occupancy: 85 },
  ],
  healthMetrics: [
    { name: 'Power', status: 99.9, full: 100 },
    { name: 'Cooling', status: 98.5, full: 100 },
    { name: 'Network', status: 100, full: 100 },
    { name: 'Security', status: 99.0, full: 100 },
  ],
  floors: [
    { 
      id: 'F1', name: 'Floor 1', rooms: 5, racks: 40, status: 'Operational',
      roomData: [
        { 
          id: 'R101', name: 'Server Room A', racks: 20, status: 'Operational',
          rackData: [
            { id: 'RCK-01', name: 'Rack A1', capacity: '42U', status: 'Operational' },
            { id: 'RCK-02', name: 'Rack A2', capacity: '42U', status: 'Operational' },
          ]
        },
        { 
          id: 'R102', name: 'Server Room B', racks: 20, status: 'Operational',
          rackData: [
            { id: 'RCK-03', name: 'Rack B1', capacity: '42U', status: 'Operational' },
          ]
        },
      ]
    },
    { 
      id: 'F2', name: 'Floor 2', rooms: 5, racks: 40, status: 'Operational',
      roomData: [
        { 
          id: 'R201', name: 'Main Distribution Area', racks: 25, status: 'Operational',
          rackData: [
            { id: 'RCK-04', name: 'Network Rack A', capacity: '20U', status: 'Operational' },
            { id: 'RCK-05', name: 'Network Rack B', capacity: '20U', status: 'Operational' },
          ]
        },
        { 
          id: 'R202', name: 'Storage Room', racks: 15, status: 'Operational',
          rackData: []
        },
      ]
    },
    { 
      id: 'F3', name: 'Floor 3', rooms: 5, racks: 40, status: 'Warning',
      roomData: [
        { 
          id: 'R301', name: 'Server Room C', racks: 40, status: 'Warning',
          rackData: [
            { id: 'RCK-06', name: 'Rack C1', capacity: '42U', status: 'Warning' },
          ]
        },
      ]
    },
  ]
};

export default function FacilityDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expandedFloors, setExpandedFloors] = useState<Record<string, boolean>>({});
  const [expandedRooms, setExpandedRooms] = useState<Record<string, boolean>>({});
  const [expandedRacks, setExpandedRacks] = useState<Record<string, boolean>>({});

  // CRUD State
  const [facility, setFacility] = useState(initialFacilityData);
  const [floorModal, setFloorModal] = useState<{isOpen: boolean, data: any}>({ isOpen: false, data: null });
  const [roomModal, setRoomModal] = useState<{isOpen: boolean, floorId: string | null, data: any}>({ isOpen: false, floorId: null, data: null });
  const [rackModal, setRackModal] = useState<{isOpen: boolean, roomId: string | null, floorId: string | null, data: any}>({ isOpen: false, roomId: null, floorId: null, data: null });

  // Form State
  const [formData, setFormData] = useState<any>({});

  const toggleFloor = (floorId: string) => {
    setExpandedFloors(prev => ({ ...prev, [floorId]: !prev[floorId] }));
  };

  const toggleRoom = (roomId: string) => {
    setExpandedRooms(prev => ({ ...prev, [roomId]: !prev[roomId] }));
  };

  const toggleRack = (rackId: string) => {
    setExpandedRacks(prev => ({ ...prev, [rackId]: !prev[rackId] }));
  };

  // Floor CRUD
  const handleSaveFloor = () => {
    let newFloors;
    if (floorModal.data) {
      newFloors = facility.floors.map(f => f.id === floorModal.data.id ? { ...f, ...formData } : f);
    } else {
      newFloors = [...facility.floors, { id: `F-${Date.now()}`, ...formData, roomData: [], rooms: 0, racks: 0 }];
    }
    setFacility({ ...facility, floors: newFloors });
    setFloorModal({ isOpen: false, data: null });
  };

  const handleDeleteFloor = (floorId: string) => {
    if (confirm('Are you sure you want to delete this floor?')) {
      setFacility({ ...facility, floors: facility.floors.filter(f => f.id !== floorId) });
    }
  };

  // Room CRUD
  const handleSaveRoom = () => {
    const { floorId } = roomModal;
    const newFloors = facility.floors.map(f => {
      if (f.id === floorId) {
        let newRooms;
        if (roomModal.data) {
          newRooms = f.roomData.map(r => r.id === roomModal.data.id ? { ...r, ...formData } : r);
        } else {
          newRooms = [...f.roomData, { id: `R-${Date.now()}`, ...formData, rackData: [], racks: 0 }];
        }
        return { ...f, roomData: newRooms, rooms: newRooms.length, racks: newRooms.reduce((acc, r) => acc + (r.racks || 0), 0) };
      }
      return f;
    });
    setFacility({ ...facility, floors: newFloors });
    setRoomModal({ isOpen: false, floorId: null, data: null });
  };

  const handleDeleteRoom = (floorId: string, roomId: string) => {
    if (confirm('Are you sure you want to delete this room?')) {
      const newFloors = facility.floors.map(f => {
        if (f.id === floorId) {
          const newRooms = f.roomData.filter(r => r.id !== roomId);
          return { ...f, roomData: newRooms, rooms: newRooms.length, racks: newRooms.reduce((acc, r) => acc + (r.racks || 0), 0) };
        }
        return f;
      });
      setFacility({ ...facility, floors: newFloors });
    }
  };

  // Rack CRUD
  const handleSaveRack = () => {
    const { floorId, roomId } = rackModal;
    const newFloors = facility.floors.map(f => {
      if (f.id === floorId) {
        const newRooms = f.roomData.map(r => {
          if (r.id === roomId) {
            let newRacks;
            if (rackModal.data) {
              newRacks = r.rackData.map(rack => rack.id === rackModal.data.id ? { ...rack, ...formData } : rack);
            } else {
              newRacks = [...r.rackData, { id: `RCK-${Date.now()}`, ...formData }];
            }
            return { ...r, rackData: newRacks, racks: newRacks.length };
          }
          return r;
        });
        return { ...f, roomData: newRooms, racks: newRooms.reduce((acc, r) => acc + (r.racks || 0), 0) };
      }
      return f;
    });
    setFacility({ ...facility, floors: newFloors });
    setRackModal({ isOpen: false, floorId: null, roomId: null, data: null });
  };

  const handleDeleteRack = (floorId: string, roomId: string, rackId: string) => {
    if (confirm('Are you sure you want to delete this rack?')) {
      const newFloors = facility.floors.map(f => {
        if (f.id === floorId) {
          const newRooms = f.roomData.map(r => {
            if (r.id === roomId) {
              const newRacks = r.rackData.filter(rack => rack.id !== rackId);
              return { ...r, rackData: newRacks, racks: newRacks.length };
            }
            return r;
          });
          return { ...f, roomData: newRooms, racks: newRooms.reduce((acc, r) => acc + (r.racks || 0), 0) };
        }
        return f;
      });
      setFacility({ ...facility, floors: newFloors });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => navigate('/admin/facilities')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{facility.name}</h1>
            <Badge variant={facility.status === 'Active' ? 'success' : 'warning'}>{facility.status}</Badge>
          </div>
          <p className="text-sm text-slate-500 mt-1 flex items-center gap-1">
            <MapPin className="w-4 h-4 text-slate-400" /> {facility.location} &bull; ID: {facility.id}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Cages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{facility.totalCages}</div>
          </CardContent>
        </Card>
        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Cages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{facility.activeCages}</div>
            <p className="text-xs text-slate-500 mt-1">{Math.round((facility.activeCages / facility.totalCages) * 100)}% Utilization</p>
          </CardContent>
        </Card>
        <Card className="bg-white border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Manager</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-slate-900">{facility.manager}</div>
          </CardContent>
        </Card>
        <Card className="bg-white border-slate-200 bg-blue-50/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Overall Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-green-500" />
              <span className="text-2xl font-bold text-slate-900">98.4%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white border-slate-200">
          <CardHeader>
            <CardTitle>Occupancy History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={facility.occupancyHistory} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorOccupancy" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3" />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="occupancy" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorOccupancy)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader>
            <CardTitle>Subsystem Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={facility.healthMetrics} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid horizontal={false} stroke="#e2e8f0" strokeDasharray="3 3" />
                  <XAxis type="number" hide domain={[0, 100]} />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#0f172a', fontWeight: 500 }} />
                  <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                  <Bar dataKey="full" fill="#f1f5f9" barSize={16} radius={[0, 4, 4, 0]} />
                  <Bar dataKey="status" fill="#10b981" barSize={16} radius={[0, 4, 4, 0]} style={{ transform: 'translateY(-16px)' }} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white border-slate-200 overflow-hidden">
        <CardHeader className="border-b border-slate-100 flex flex-row items-center justify-between">
          <CardTitle>Floor & Room Breakdown</CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">Manage Layout</Button>
            <Button size="sm" onClick={() => { setFormData({}); setFloorModal({ isOpen: true, data: null }); }}>
              <Plus className="w-4 h-4 mr-2" /> Add Floor
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="py-3 px-6">Floor</TableHead>
                  <TableHead className="py-3 px-6">Rooms</TableHead>
                  <TableHead className="py-3 px-6">Total Racks</TableHead>
                  <TableHead className="py-3 px-6">Status</TableHead>
                  <TableHead className="py-3 px-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {facility.floors.map((floor) => (
                  <React.Fragment key={floor.id}>
                    <TableRow 
                      className="cursor-pointer hover:bg-slate-50 transition-colors"
                      onClick={() => toggleFloor(floor.id)}
                    >
                      <TableCell className="py-4 px-6 font-medium text-slate-900">
                        <div className="flex items-center gap-2">
                          {expandedFloors[floor.id] ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                          {floor.name}
                        </div>
                      </TableCell>
                      <TableCell className="py-4 px-6 text-slate-600">{floor.rooms}</TableCell>
                      <TableCell className="py-4 px-6 text-slate-600">{floor.racks}</TableCell>
                      <TableCell className="py-4 px-6">
                        <Badge variant={floor.status === 'Operational' ? 'success' : 'warning'}>{floor.status}</Badge>
                      </TableCell>
                      <TableCell className="py-4 px-6 text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="text-slate-500 hover:text-blue-600 hover:bg-blue-50" onClick={(e) => { e.stopPropagation(); setFormData(floor); setFloorModal({ isOpen: true, data: floor }); }}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="text-slate-500 hover:text-red-600 hover:bg-red-50" onClick={(e) => { e.stopPropagation(); handleDeleteFloor(floor.id); }}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    {expandedFloors[floor.id] && (
                      <TableRow className="bg-slate-50/50 hover:bg-slate-50/50">
                        <TableCell colSpan={5} className="p-0 border-b border-slate-200">
                          <div className="p-4 pl-[4.5rem]">
                            <div className="flex items-center justify-between mb-3 mt-1">
                              <h4 className="text-sm font-semibold text-slate-700">Rooms in {floor.name}</h4>
                              <Button size="sm" variant="outline" className="h-8 text-xs" onClick={() => { setFormData({}); setRoomModal({ isOpen: true, floorId: floor.id, data: null }); }}>
                                <Plus className="w-3 h-3 mr-1" /> Add Room
                              </Button>
                            </div>
                            <Table className="bg-white border border-slate-200 rounded-md shadow-sm">
                              <TableHeader className="bg-slate-50">
                                <TableRow>
                                  <TableHead className="py-2 px-4 text-xs h-8">Room/Area Name</TableHead>
                                  <TableHead className="py-2 px-4 text-xs h-8">Racks</TableHead>
                                  <TableHead className="py-2 px-4 text-xs h-8">Status</TableHead>
                                  <TableHead className="py-2 px-4 text-xs h-8 text-right">Actions</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {floor.roomData?.map((room) => (
                                  <React.Fragment key={room.id}>
                                    <TableRow 
                                      className="cursor-pointer hover:bg-slate-50 transition-colors"
                                      onClick={() => toggleRoom(room.id)}
                                    >
                                      <TableCell className="py-2 px-4 text-sm font-medium text-slate-800">
                                        <div className="flex items-center gap-2">
                                          {expandedRooms[room.id] ? <ChevronDown className="w-3 h-3 text-slate-400" /> : <ChevronRight className="w-3 h-3 text-slate-400" />}
                                          {room.name}
                                        </div>
                                      </TableCell>
                                      <TableCell className="py-2 px-4 text-sm text-slate-600">{room.racks}</TableCell>
                                      <TableCell className="py-2 px-4">
                                        <Badge variant={room.status === 'Operational' ? 'success' : 'warning'} className="text-[10px] px-1.5 py-0.5">
                                          {room.status}
                                        </Badge>
                                      </TableCell>
                                      <TableCell className="py-2 px-4 text-right">
                                        <div className="flex justify-end gap-1">
                                          <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-500 hover:text-blue-600 hover:bg-blue-50" onClick={(e) => { e.stopPropagation(); setFormData(room); setRoomModal({ isOpen: true, floorId: floor.id, data: room }); }}>
                                            <Edit className="w-3 h-3" />
                                          </Button>
                                          <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-500 hover:text-red-600 hover:bg-red-50" onClick={(e) => { e.stopPropagation(); handleDeleteRoom(floor.id, room.id); }}>
                                            <Trash2 className="w-3 h-3" />
                                          </Button>
                                        </div>
                                      </TableCell>
                                    </TableRow>
                                    {expandedRooms[room.id] && (
                                      <TableRow className="bg-slate-100/50 hover:bg-slate-100/50">
                                        <TableCell colSpan={4} className="p-0 border-b border-slate-200">
                                          <div className="p-4 pl-[3.5rem]">
                                            <div className="flex items-center justify-between mb-3 mt-1">
                                              <h4 className="text-sm font-semibold text-slate-700">Racks in {room.name}</h4>
                                              <Button size="sm" variant="outline" className="h-8 text-xs" onClick={() => { setFormData({}); setRackModal({ isOpen: true, floorId: floor.id, roomId: room.id, data: null }); }}>
                                                <Plus className="w-3 h-3 mr-1" /> Add Rack
                                              </Button>
                                            </div>
                                            <Table className="bg-white border border-slate-200 rounded shadow-sm">
                                              <TableHeader className="bg-slate-50">
                                                <TableRow>
                                                  <TableHead className="py-2 px-4 text-xs h-7">Rack Name</TableHead>
                                                  <TableHead className="py-2 px-4 text-xs h-7">Capacity</TableHead>
                                                  <TableHead className="py-2 px-4 text-xs h-7">Position</TableHead>
                                                  <TableHead className="py-2 px-4 text-xs h-7">Status</TableHead>
                                                  <TableHead className="py-2 px-4 text-xs h-7 text-right">Actions</TableHead>
                                                </TableRow>
                                              </TableHeader>
                                              <TableBody>
                                                {room.rackData && room.rackData.length > 0 ? (
                                                  room.rackData.map((rack) => (
                                                    <React.Fragment key={rack.id}>
                                                      <TableRow 
                                                        className="cursor-pointer hover:bg-slate-50 transition-colors"
                                                        onClick={() => toggleRack(rack.id)}
                                                      >
                                                        <TableCell className="py-1.5 px-4 text-xs font-medium text-slate-800">
                                                          <div className="flex items-center gap-2">
                                                            {expandedRacks[rack.id] ? <ChevronDown className="w-3 h-3 text-slate-400" /> : <ChevronRight className="w-3 h-3 text-slate-400" />}
                                                            {rack.name}
                                                          </div>
                                                        </TableCell>
                                                        <TableCell className="py-1.5 px-4 text-xs text-slate-600">{rack.capacity}</TableCell>
                                                        <TableCell className="py-1.5 px-4 text-xs text-slate-600">Row {rack.posY || 1}, Col {rack.posX || 1}</TableCell>
                                                        <TableCell className="py-1.5 px-4">
                                                          <Badge variant={rack.status === 'Operational' ? 'success' : 'warning'} className="text-[9px] px-1 py-0 border-none shadow-none">
                                                            {rack.status}
                                                          </Badge>
                                                        </TableCell>
                                                        <TableCell className="py-1.5 px-4 text-right">
                                                          <div className="flex justify-end gap-1">
                                                            <Button variant="ghost" size="icon" className="h-5 w-5 text-slate-500 hover:text-blue-600 hover:bg-blue-50" onClick={(e) => { e.stopPropagation(); setFormData(rack); setRackModal({ isOpen: true, floorId: floor.id, roomId: room.id, data: rack }); }}>
                                                              <Edit className="w-3 h-3" />
                                                            </Button>
                                                            <Button variant="ghost" size="icon" className="h-5 w-5 text-slate-500 hover:text-red-600 hover:bg-red-50" onClick={(e) => { e.stopPropagation(); handleDeleteRack(floor.id, room.id, rack.id); }}>
                                                              <Trash2 className="w-3 h-3" />
                                                            </Button>
                                                          </div>
                                                        </TableCell>
                                                      </TableRow>
                                                      {expandedRacks[rack.id] && (
                                                        <TableRow className="bg-slate-50 hover:bg-slate-50">
                                                          <TableCell colSpan={5} className="p-0 border-b border-slate-200">
                                                            <div className="p-4 pl-10 border-l-2 border-blue-500/20 ml-4 mb-2 mt-2 bg-white rounded-r shadow-sm">
                                                              <h5 className="text-xs font-semibold text-slate-700 mb-3">Rack Layout ({rack.gridRows || 4}x{rack.gridCols || 8})</h5>
                                                              <div className="overflow-x-auto pb-2">
                                                                <div 
                                                                  className="inline-grid gap-1 p-2 bg-slate-100/50 border border-slate-200 rounded min-w-max"
                                                                  style={{ gridTemplateColumns: `repeat(${rack.gridCols || 8}, minmax(0, 1fr))` }}
                                                                >
                                                                  {Array.from({ length: (rack.gridRows || 4) * (rack.gridCols || 8) }).map((_, i) => (
                                                                    <div 
                                                                      key={i} 
                                                                      className="w-8 h-8 md:w-10 md:h-10 border border-dashed border-slate-300 rounded-sm flex items-center justify-center text-[10px] text-slate-400 bg-white hover:border-blue-400 hover:bg-blue-50 cursor-pointer transition-colors"
                                                                      title={`Position ${Math.floor(i / (rack.gridCols || 8)) + 1}, ${(i % (rack.gridCols || 8)) + 1}`}
                                                                    >
                                                                      {i+1}
                                                                    </div>
                                                                  ))}
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </TableCell>
                                                        </TableRow>
                                                      )}
                                                    </React.Fragment>
                                                  ))
                                                ) : (
                                                  <TableRow>
                                                    <TableCell colSpan={4} className="py-3 px-4 text-xs text-slate-500 text-center">No racks configured in this room.</TableCell>
                                                  </TableRow>
                                                )}
                                              </TableBody>
                                            </Table>
                                          </div>
                                        </TableCell>
                                      </TableRow>
                                    )}
                                  </React.Fragment>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Floor Modal */}
      <Modal 
        isOpen={floorModal.isOpen} 
        onClose={() => setFloorModal({ isOpen: false, data: null })} 
        title={floorModal.data ? 'Edit Floor' : 'Add Floor'}
      >
        <div className="space-y-4 pt-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Floor Name</label>
            <Input 
              value={formData.name || ''} 
              onChange={e => setFormData({ ...formData, name: e.target.value })} 
              placeholder="e.g. Floor 1" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Status</label>
            <select 
              className="flex h-9 w-full rounded border border-slate-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-600"
              value={formData.status || 'Operational'}
              onChange={e => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="Operational">Operational</option>
              <option value="Warning">Warning</option>
              <option value="Offline">Offline</option>
            </select>
          </div>
          <div className="pt-4 flex justify-end gap-2 border-t border-slate-100">
            <Button variant="outline" onClick={() => setFloorModal({ isOpen: false, data: null })}>Cancel</Button>
            <Button onClick={handleSaveFloor}>Save Floor</Button>
          </div>
        </div>
      </Modal>

      {/* Room Modal */}
      <Modal 
        isOpen={roomModal.isOpen} 
        onClose={() => setRoomModal({ isOpen: false, floorId: null, data: null })} 
        title={roomModal.data ? 'Edit Room/Area' : 'Add Room/Area'}
      >
        <div className="space-y-4 pt-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Room Name</label>
            <Input 
              value={formData.name || ''} 
              onChange={e => setFormData({ ...formData, name: e.target.value })} 
              placeholder="e.g. Server Room A" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Status</label>
            <select 
              className="flex h-9 w-full rounded border border-slate-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-600"
              value={formData.status || 'Operational'}
              onChange={e => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="Operational">Operational</option>
              <option value="Warning">Warning</option>
              <option value="Offline">Offline</option>
            </select>
          </div>
          <div className="pt-4 flex justify-end gap-2 border-t border-slate-100">
            <Button variant="outline" onClick={() => setRoomModal({ isOpen: false, floorId: null, data: null })}>Cancel</Button>
            <Button onClick={handleSaveRoom}>Save Room</Button>
          </div>
        </div>
      </Modal>

      {/* Rack Modal */}
      <Modal 
        isOpen={rackModal.isOpen} 
        onClose={() => setRackModal({ isOpen: false, floorId: null, roomId: null, data: null })} 
        title={rackModal.data ? 'Edit Rack' : 'Add Rack'}
      >
        <div className="space-y-4 pt-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Rack Name</label>
            <Input 
              value={formData.name || ''} 
              onChange={e => setFormData({ ...formData, name: e.target.value })} 
              placeholder="e.g. Rack A1" 
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Grid Position X (Col)</label>
              <Input 
                type="number"
                min="1"
                value={formData.posX || 1} 
                onChange={e => setFormData({ ...formData, posX: parseInt(e.target.value) || 1 })} 
                placeholder="e.g. 1" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Grid Position Y (Row)</label>
              <Input 
                type="number"
                min="1"
                value={formData.posY || 1} 
                onChange={e => setFormData({ ...formData, posY: parseInt(e.target.value) || 1 })} 
                placeholder="e.g. 1" 
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Rack Grid Rows</label>
              <Input 
                type="number"
                min="1"
                value={formData.gridRows || 4} 
                onChange={e => {
                  const rows = parseInt(e.target.value) || 4;
                  const cols = formData.gridCols || 8;
                  setFormData({ ...formData, gridRows: rows, capacity: `${rows * cols}U` });
                }} 
                placeholder="e.g. 4" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Rack Grid Cols</label>
              <Input 
                type="number"
                min="1"
                value={formData.gridCols || 8} 
                onChange={e => {
                  const cols = parseInt(e.target.value) || 8;
                  const rows = formData.gridRows || 4;
                  setFormData({ ...formData, gridCols: cols, capacity: `${rows * cols}U` });
                }} 
                placeholder="e.g. 8" 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Capacity (Auto-calculated)</label>
            <Input 
              value={formData.capacity || `${(formData.gridRows || 4) * (formData.gridCols || 8)}U`} 
              readOnly
              className="bg-slate-50 cursor-not-allowed text-slate-500"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Status</label>
            <select 
              className="flex h-9 w-full rounded border border-slate-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-600"
              value={formData.status || 'Operational'}
              onChange={e => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="Operational">Operational</option>
              <option value="Warning">Warning</option>
              <option value="Offline">Offline</option>
            </select>
          </div>
          <div className="pt-4 flex justify-end gap-2 border-t border-slate-100">
            <Button variant="outline" onClick={() => setRackModal({ isOpen: false, floorId: null, roomId: null, data: null })}>Cancel</Button>
            <Button onClick={handleSaveRack}>Save Rack</Button>
          </div>
        </div>
      </Modal>

    </div>
  );
}
