import React, { useState } from 'react';
import { 
  Building2, 
  Layers, 
  Server, 
  Cpu,
  Box,
  ChevronRight, 
  ChevronDown,
  Plus,
  Trash2,
  Save,
  Info,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

// Types
type FacilityNode = { id: string; name: string; type: 'facility'; status: string; code: string; children: FloorNode[] };
type FloorNode = { id: string; name: string; type: 'floor'; status: string; code: string; children: RoomNode[] };
type RoomNode = { id: string; name: string; type: 'room'; status: string; code: string; children: RackNode[] };
type RackNode = { id: string; name: string; type: 'rack'; status: string; code: string; capacity: string; gridRows: number; gridCols: number; children: CageNode[] };
type CageNode = { id: string; name: string; type: 'cage'; status: string; code: string; children: never[] };
type AnyNode = FacilityNode | FloorNode | RoomNode | RackNode | CageNode;

// Initial Mock Data
const initialData: FacilityNode[] = [
  {
    id: 'f1', name: 'Primary Datacenter', type: 'facility', status: 'Operational', code: 'FAC1',
    children: [
      {
        id: 'fl1', name: 'Floor 1', type: 'floor', status: 'Operational', code: 'FL1',
        children: [
          {
            id: 'rm1', name: 'Server Room Alpha', type: 'room', status: 'Operational', code: 'RM1',
            children: [
              { id: 'rk1', name: 'Rack A1', type: 'rack', status: 'Operational', code: 'RK1', capacity: '32U', gridRows: 4, gridCols: 8, children: [
                { id: 'cg1', name: 'Cage 1', type: 'cage', status: 'Operational', code: 'CG1', children: [] }
              ] },
              { id: 'rk2', name: 'Rack A2', type: 'rack', status: 'Warning', code: 'RK2', capacity: '42U', gridRows: 6, gridCols: 7, children: [] },
            ]
          }
        ]
      }
    ]
  }
];

export default function FacilityExplorer() {
  const [data, setData] = useState<FacilityNode[]>(initialData);
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({ f1: true, fl1: true, rm1: true });
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<RackNode>>({});
  const [cageModal, setCageModal] = useState<{isOpen: boolean, row: number, col: number, rackPath: AnyNode[] | null} | null>(null);

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedNodes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCageClick = (row: number, col: number) => {
    setCageModal({ isOpen: true, row, col, rackPath: selectedNodeId ? findNodeAndPath(selectedNodeId, data)?.path || null : null });
  };

  // Find node function to populate form
  const findNodeAndPath = (id: string, nodes: AnyNode[], parentPath: AnyNode[] = []): { node: AnyNode, path: AnyNode[] } | null => {
    for (const node of nodes) {
      if (node.id === id) return { node, path: [...parentPath, node] };
      if (node.children && node.children.length > 0) {
        const found = findNodeAndPath(id, node.children, [...parentPath, node]);
        if (found) return found;
      }
    }
    return null;
  };

  const handleSelectNode = (id: string) => {
    setSelectedNodeId(id);
    const result = findNodeAndPath(id, data);
    if (result) {
      setEditForm(result.node as any);
    }
  };

  // Add Item Logic
  const handleAddItem = (parentId: string | null = null, type: 'facility' | 'floor' | 'room' | 'rack' | 'cage') => {
    const newId = Math.random().toString(36).substr(2, 9);
    const shortType = type === 'facility' ? 'FAC' : type === 'floor' ? 'FL' : type === 'room' ? 'RM' : type === 'rack' ? 'RK' : 'CG';
    const newNode = {
      id: newId,
      name: `New ${type.charAt(0).toUpperCase() + type.slice(1)}`,
      type,
      status: 'Operational',
      code: `${shortType}${Math.floor(Math.random() * 1000)}`,
      children: [],
      ...(type === 'rack' ? { capacity: '32U', gridRows: 4, gridCols: 8 } : {})
    };

    if (parentId === null) {
      setData([...data, newNode as FacilityNode]);
    } else {
      const clonedData = JSON.parse(JSON.stringify(data));
      const parentResult = findNodeAndPath(parentId, clonedData);
      if (parentResult && parentResult.node.children) {
        (parentResult.node.children as any[]).push(newNode);
        setData(clonedData);
        setExpandedNodes(prev => ({ ...prev, [parentId]: true }));
      }
    }
    handleSelectNode(newId);
  };

  // Save Item Logic
  const handleSaveNode = () => {
    if (!selectedNodeId) return;
    const clonedData = JSON.parse(JSON.stringify(data));
    const result = findNodeAndPath(selectedNodeId, clonedData);
    if (result) {
      Object.assign(result.node, editForm);
      setData(clonedData);
    }
  };

  // Delete Item Logic
  const handleDeleteNode = (id: string, parentPath: AnyNode[]) => {
    if (parentPath.length <= 1) { // It's a facility
      setData(data.filter(f => f.id !== id));
    } else {
      const parent = parentPath[parentPath.length - 2];
      const clonedData = JSON.parse(JSON.stringify(data));
      const result = findNodeAndPath(parent.id, clonedData);
      if (result) {
        result.node.children = result.node.children.filter((c: any) => c.id !== id) as never[];
        setData(clonedData);
      }
    }
    if (selectedNodeId === id) {
      setSelectedNodeId(null);
      setEditForm({});
    }
  };

  const selectedNodeInfo = selectedNodeId ? findNodeAndPath(selectedNodeId, data) : null;

  const renderIcon = (type: string) => {
    switch (type) {
      case 'facility': return <Building2 className="w-4 h-4 text-blue-600" />;
      case 'floor': return <Layers className="w-4 h-4 text-indigo-500" />;
      case 'room': return <Server className="w-4 h-4 text-violet-500" />;
      case 'rack': return <Cpu className="w-4 h-4 text-slate-500" />;
      case 'cage': return <Box className="w-4 h-4 text-orange-500" />;
      default: return null;
    }
  };

  const getFullCode = (path: AnyNode[]) => {
    return path.map(n => n.code).filter(Boolean).join('-');
  };

  const renderTree = (nodes: AnyNode[], level: number = 0) => {
    return nodes.map(node => (
      <div key={node.id} className="w-full">
        <div 
          className={cn(
            "flex items-center gap-1.5 py-1.5 px-2 rounded-md hover:bg-slate-100 cursor-pointer transition-colors group",
            selectedNodeId === node.id && "bg-blue-50/80 hover:bg-blue-50"
          )}
          style={{ paddingLeft: `${level * 1.5 + 0.5}rem` }}
          onClick={() => handleSelectNode(node.id)}
        >
          <div onClick={(e) => node.children && node.children.length > 0 && toggleExpand(node.id, e)} className="w-4 h-4 flex items-center justify-center">
            {node.children && node.children.length > 0 ? (
              expandedNodes[node.id] ? <ChevronDown className="w-3 h-3 text-slate-400" /> : <ChevronRight className="w-3 h-3 text-slate-400" />
            ) : <span className="w-3 h-3" />}
          </div>
          {renderIcon(node.type)}
          <span className={cn(
            "text-sm select-none truncate flex-1", 
            selectedNodeId === node.id ? "font-medium text-blue-900" : "text-slate-700"
          )}>
            {node.name}
          </span>
          
          {/* Quick inline status indicator */}
          <div className={cn("w-2 h-2 rounded-full", node.status === 'Operational' ? "bg-green-400" : node.status === 'Warning' ? 'bg-amber-400' : 'bg-red-400')} />
        </div>
        
        {expandedNodes[node.id] && node.children && node.children.length > 0 && (
          <div className="relative">
            {renderTree(node.children, level + 1)}
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Facility Explorer</h1>
        <p className="text-sm text-slate-500 mt-1">A streamlined, hierarchical view to quickly manage facilities, floors, rooms, and racks.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-180px)] min-h-[600px]">
        {/* Left Pane - Tree View */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden shadow-sm">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h2 className="font-semibold text-slate-800 text-sm">Structure</h2>
            <Button size="sm" variant="outline" className="h-7 text-xs px-2 gap-1" onClick={() => handleAddItem(null, 'facility')}>
              <Plus className="w-3 h-3" /> Facility
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {data.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-3 p-6 text-center">
                <Info className="w-8 h-8 opacity-20" />
                <p className="text-xs">No facilities found. Create your first facility to get started.</p>
              </div>
            ) : (
              renderTree(data)
            )}
          </div>
        </div>

        {/* Right Pane - Detail View */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl flex flex-col shadow-sm">
          {selectedNodeInfo ? (
            <>
              <div className="p-5 border-b border-slate-100 flex items-start justify-between bg-slate-50/50">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
                    {renderIcon(selectedNodeInfo.node.type)}
                    {selectedNodeInfo.node.type} Details
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">{selectedNodeInfo.node.name}</h2>
                  <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                    Path: {selectedNodeInfo.path.map(n => n.name).join(' / ')}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {selectedNodeInfo.node.type === 'facility' && (
                    <Button size="sm" variant="outline" className="h-8 gap-1" onClick={() => handleAddItem(selectedNodeInfo.node.id, 'floor')}>
                      <Plus className="w-3.5 h-3.5" /> Add Floor
                    </Button>
                  )}
                  {selectedNodeInfo.node.type === 'floor' && (
                    <Button size="sm" variant="outline" className="h-8 gap-1" onClick={() => handleAddItem(selectedNodeInfo.node.id, 'room')}>
                      <Plus className="w-3.5 h-3.5" /> Add Room
                    </Button>
                  )}
                  {selectedNodeInfo.node.type === 'room' && (
                    <Button size="sm" variant="outline" className="h-8 gap-1" onClick={() => handleAddItem(selectedNodeInfo.node.id, 'rack')}>
                      <Plus className="w-3.5 h-3.5" /> Add Rack
                    </Button>
                  )}
                  {selectedNodeInfo.node.type === 'rack' && (
                    <Button size="sm" variant="outline" className="h-8 gap-1" onClick={() => handleAddItem(selectedNodeInfo.node.id, 'cage')}>
                      <Plus className="w-3.5 h-3.5" /> Add Cage
                    </Button>
                  )}
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-100"
                    onClick={() => handleDeleteNode(selectedNodeInfo.node.id, selectedNodeInfo.path)}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              <div className="p-6 flex-1 overflow-y-auto">
                <div className="max-w-xl space-y-5">
                  <div className="mt-2 p-4 bg-slate-100 rounded-lg border border-slate-200">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Full Unique Code:</label>
                    <div className="font-mono text-xl font-bold text-slate-800 mt-1">{getFullCode(selectedNodeInfo.path)}</div>
                    <p className="text-xs text-slate-500 mt-2">
                       This unique auto-generated code maps exactly to {selectedNodeInfo.node.name}'s image/sensor data.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">Name</label>
                      <Input 
                        value={editForm.name || ''} 
                        onChange={e => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder={`Enter ${selectedNodeInfo.node.type} name`}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">Code (Partial)</label>
                      <Input 
                        value={editForm.code || ''} 
                        onChange={e => setEditForm(prev => ({ ...prev, code: e.target.value }))}
                        placeholder={`e.g. FAC1`}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Status</label>
                    <select 
                      className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      value={editForm.status || 'Operational'}
                      onChange={e => setEditForm(prev => ({ ...prev, status: e.target.value }))}
                    >
                      <option value="Operational">Operational</option>
                      <option value="Warning">Warning</option>
                      <option value="Maintenance">Maintenance</option>
                      <option value="Offline">Offline</option>
                    </select>
                  </div>

                  {selectedNodeInfo.node.type === 'rack' && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-slate-700">Grid Rows</label>
                          <Input 
                            type="number"
                            min="1"
                            value={editForm.gridRows || 4}
                            onChange={e => {
                              const rows = parseInt(e.target.value) || 4;
                              const cols = editForm.gridCols || 8;
                              setEditForm(prev => ({ ...prev, gridRows: rows, capacity: `${rows * cols}U` }));
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-slate-700">Grid Cols</label>
                          <Input 
                            type="number"
                            min="1"
                            value={editForm.gridCols || 8}
                            onChange={e => {
                              const cols = parseInt(e.target.value) || 8;
                              const rows = editForm.gridRows || 4;
                              setEditForm(prev => ({ ...prev, gridCols: cols, capacity: `${rows * cols}U` }));
                            }}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Capacity</label>
                        <Input 
                          value={editForm.capacity || '32U'}
                          readOnly
                          className="bg-slate-50 cursor-not-allowed text-slate-500"
                        />
                      </div>

                      {/* Rack Cage Layout */}
                      <div className="mt-8 space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-semibold text-slate-800">Rack Cage Layout</h3>
                          <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                            {editForm.gridRows || 4}x{editForm.gridCols || 8}
                          </span>
                        </div>
                        <div className="overflow-x-auto pb-4">
                          <div 
                            className="inline-grid gap-2 p-4 bg-slate-100 rounded-lg border border-slate-200"
                            style={{ gridTemplateColumns: `repeat(${editForm.gridCols || 8}, minmax(0, 1fr))` }}
                          >
                            {Array.from({ length: (editForm.gridRows || 4) * (editForm.gridCols || 8) }).map((_, i) => {
                              const r = Math.floor(i / (editForm.gridCols || 8)) + 1;
                              const c = (i % (editForm.gridCols || 8)) + 1;
                              
                              // Check if a cage specifically exists for this generic Rack 
                              const rackNode = selectedNodeInfo.node as RackNode;
                              const isExisting = rackNode.children && rackNode.children.some(child => 
                                child.type === 'cage' && child.name.includes(`R${r}`) && child.name.includes(`C${c}`)
                              );

                              return (
                                <div 
                                  key={i} 
                                  className={cn(
                                    "w-12 h-12 md:w-16 md:h-16 flex flex-col items-center justify-center border border-dashed rounded cursor-pointer transition-colors shadow-sm",
                                    isExisting ? "border-orange-300 bg-orange-50 hover:bg-orange-100" : "bg-white border-slate-300 hover:border-blue-500 hover:bg-blue-50"
                                  )}
                                  onClick={() => handleCageClick(r, c)}
                                >
                                  <span className={cn("text-[10px] font-mono", isExisting ? "text-orange-500" : "text-slate-400")}>Pos</span>
                                  <span className={cn("text-xs font-semibold", isExisting ? "text-orange-700" : "text-slate-700")}>{r}-{c}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="pt-4 border-t border-slate-100 flex gap-3">
                    <Button onClick={handleSaveNode} className="gap-2 w-full sm:w-auto text-sm shrink-0 font-medium tracking-wide">
                      <Save className="w-4 h-4" /> Save Changes
                    </Button>
                    <div className="flex-1 text-xs text-slate-400 flex items-center">
                      Changes are applied locally to the tree.
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 space-y-4 p-8">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                <MousePointerClick className="w-8 h-8 text-slate-300" />
              </div>
              <p className="text-center">Select an item from the structure tree to view or edit its details.</p>
            </div>
          )}
        </div>
      </div>

      {/* Cage Modal */}
      {cageModal && cageModal.isOpen && (
        <div className="fixed justify-center items-center flex inset-0 z-50 bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden relative">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <Box className="w-4 h-4 text-orange-500" /> 
                Cage Details
              </h3>
              <button onClick={() => setCageModal(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5"/>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-slate-100 rounded-lg p-4 border border-slate-200">
                <div className="text-xs uppercase font-semibold text-slate-500 mb-1">Unique Mapping Code</div>
                <div className="font-mono text-lg font-bold text-slate-800 break-all">
                  {cageModal.rackPath ? getFullCode(cageModal.rackPath) + `-R${cageModal.row}C${cageModal.col}` : `R${cageModal.row}C${cageModal.col}`}
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  This code maps directly to image/sensor data streams for this specific position on the rack.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
                  <div className="text-xs font-semibold uppercase text-slate-500 mb-1">Row</div>
                  <div className="text-lg font-medium">{cageModal.row}</div>
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
                  <div className="text-xs font-semibold uppercase text-slate-500 mb-1">Column</div>
                  <div className="text-lg font-medium">{cageModal.col}</div>
                </div>
              </div>
              
              <div className="space-y-3 mt-6">
                <h4 className="text-sm font-semibold text-slate-800 border-b pb-1">Live Sensor Data</h4>
                <div className="flex gap-4">
                  <div className="flex-1 rounded p-2 border border-slate-100 bg-slate-50 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 shrink-0"></span>
                    <div className="flex-1">
                      <div className="text-[10px] text-slate-500 font-semibold uppercase">Food</div>
                      <div className="text-[11px] font-medium leading-tight">Adequate</div>
                    </div>
                  </div>
                  <div className="flex-1 rounded p-2 border border-slate-100 bg-slate-50 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 shrink-0"></span>
                    <div className="flex-1">
                      <div className="text-[10px] text-slate-500 font-semibold uppercase">Water</div>
                      <div className="text-[11px] font-medium leading-tight">Adequate</div>
                    </div>
                  </div>
                  <div className="flex-1 rounded p-2 border border-slate-100 bg-slate-50 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                    <div className="flex-1">
                      <div className="text-[10px] text-slate-500 font-semibold uppercase">Bedding</div>
                      <div className="text-[11px] font-medium leading-tight">Soiled</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-2 bg-slate-50">
              <Button variant="outline" onClick={() => setCageModal(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Inline fallback icon if MousePointerClick isn't imported from lucide-react initially
function MousePointerClick(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 9 5 12 1.8-5.2L21 14Z" />
      <path d="M7.2 3.2 2.8 7.6" />
      <path d="m20.8 3.2-4.4 4.4" />
      <path d="m7.2 20.8-4.4-4.4" />
    </svg>
  );
}
