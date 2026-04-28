import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Users,
  Building2,
  Server,
  ClipboardList,
  BarChart3,
  Menu,
  X,
  Shield,
  Key,
  CalendarDays,
  MenuSquare,
  Box,
  Inbox,
  User,
  LogOut,
  ChevronDown,
  Network,
  List,
  Kanban,
  Map
} from 'lucide-react';

import { Button } from '@/components/ui/Button';

export default function AppLayout() {
  const { role, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Define navigation based on role
  const adminNavigation = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Management', header: true },
    { name: 'User Management', href: '/admin/users', icon: Users },
    { name: 'Roles & Access', href: '/admin/roles', icon: Shield },
    { name: 'Staff Management', href: '/admin/staff', icon: CalendarDays },
    { name: 'Facilities', header: true },
    { name: 'Dashboard', href: '/admin/facilities', icon: Building2 }, // Used to be Facility Config
    { name: 'Explorer (Tree)', href: '/admin/facility-explorer', icon: Box },
    { name: 'Monitoring', header: true },
    { name: 'Task Center', href: '/admin/tasks', icon: ClipboardList },
    { name: 'Live Monitoring', href: '/admin/cages', icon: Inbox },
    { name: 'Incident Log', href: '/admin/incidents', icon: Kanban },
    { name: 'Analytics', header: true },
    { name: 'System Reports', href: '/admin/reports', icon: BarChart3 },
    { name: 'System Core', header: true },
    { name: 'General Settings', href: '/admin/settings', icon: User },
    { name: 'Notification Setup', href: '/admin/notifications', icon: Inbox },
    { name: 'Integration Hub', href: '/admin/integrations', icon: Network },
  ];

  const staffNavigation = [
    { name: 'Dashboard', href: '/staff', icon: LayoutDashboard },
    { name: 'Operations', header: true },
    { name: 'Task Center', href: '/staff/tasks', icon: ClipboardList },
    { name: 'Cage Monitoring', href: '/staff/cages', icon: Inbox },
    { name: 'Shift Schedule', href: '/staff/schedule', icon: CalendarDays },
    { name: 'Account', header: true },
    { name: 'Profile Settings', href: '/staff/settings', icon: User },
  ];

  const navigation = role === 'admin' ? adminNavigation : staffNavigation;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Extract current page name for breadcrumb
  const currentNav = navigation.find(n => n.href && (location.pathname === n.href || (location.pathname.startsWith(n.href) && n.href !== '/admin' && n.href !== '/staff')));
  const pageName = currentNav?.name || 'Overview';

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex overflow-hidden">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-slate-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 border-r border-slate-800 text-slate-300 transform transition-transform duration-200 lg:translate-x-0 lg:static flex flex-col shrink-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white shrink-0">CB</div>
          <span className="text-xl font-bold text-white tracking-tight">CAGEBASE</span>
          <button 
            className="ml-auto lg:hidden text-slate-400 hover:text-slate-200" 
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 text-sm custom-scrollbar">
          {navigation.map((item, idx) => {
            if (item.header) {
              return (
                <div key={idx} className="mt-4 mb-2 px-3 text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                  {item.name}
                </div>
              );
            }
            return (
              <NavLink
                key={idx}
                to={item.href!}
                end={item.href === '/admin' || item.href === '/staff'}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md transition-colors font-medium",
                  isActive 
                    ? "bg-blue-600/10 text-blue-400" 
                    : "hover:bg-slate-800 text-slate-300"
                )}
              >
                {({ isActive }) => (
                  <>
                    <div className={cn(
                      "w-4 h-4 rounded-sm flex-shrink-0 flex items-center justify-center",
                      isActive ? "border-2 border-blue-400" : "border border-slate-500"
                    )}>
                    </div>
                    {item.name}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
        
        {/* Profile Footer in Sidebar */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex items-center gap-3 relative">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs border border-slate-600 font-bold text-white shrink-0">
             {role === 'admin' ? 'AD' : 'ST'}
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-xs font-semibold text-white truncate">{role === 'admin' ? 'Admin User' : 'Staff Worker'}</span>
            <span className="text-[10px] text-slate-500 truncate">{role === 'admin' ? 'System Controller' : 'Field Ops'}</span>
          </div>
          <button 
            className="text-slate-500 hover:text-slate-300 p-1 rounded-md hover:bg-slate-800 transition-colors shrink-0"
            onClick={handleLogout}
            title="Log out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 shrink-0 bg-white border-b border-slate-200 px-4 lg:px-8 flex items-center justify-between z-10 transition-colors">
          <div className="flex items-center gap-2">
            <button 
              className="lg:hidden text-slate-500 hover:text-slate-700 p-1 mr-2 rounded-md"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500">
              <span className="hover:text-blue-600 cursor-pointer">Application</span>
              <span>/</span>
              <span className="text-slate-900 font-medium">{pageName}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center cursor-pointer text-slate-600 hover:bg-slate-200 transition-colors relative">
                🔔
                <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white translate-x-1/4 -translate-y-1/4"></div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-slate-50 custom-scrollbar">
          <div className="mx-auto max-w-[1200px]">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
