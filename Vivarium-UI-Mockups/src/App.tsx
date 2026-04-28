/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Layout
import AppLayout from './components/layout/AppLayout';

// Auth Pages
import Login from './pages/auth/Login';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import UserList from './pages/admin/UserList';
import TaskList from './pages/admin/TaskList';
import FacilityList from './pages/admin/FacilityList';
import FacilityDetails from './pages/admin/FacilityDetails';
import FacilityExplorer from './pages/admin/FacilityExplorer';
import AdminRoles from './pages/admin/AdminRoles';
import AdminStaff from './pages/admin/AdminStaff';
import AdminCages from './pages/admin/AdminCages';
import AdminIncidents from './pages/admin/AdminIncidents';
import AdminReports from './pages/admin/AdminReports';
import AdminSettings from './pages/admin/AdminSettings';
import AdminNotifications from './pages/admin/AdminNotifications';
import AdminIntegrations from './pages/admin/AdminIntegrations';

// Staff Pages
import StaffDashboard from './pages/staff/StaffDashboard';
import StaffTaskList from './pages/staff/StaffTaskList';
import StaffCages from './pages/staff/StaffCages';
import StaffSchedule from './pages/staff/StaffSchedule';
import StaffSettings from './pages/staff/StaffSettings';

function RequireAuth({ children, roleRequired }: { children: React.ReactNode, roleRequired?: 'admin' | 'staff' }) {
  const { role } = useAuth();
  
  if (!role) {
    return <Navigate to="/login" replace />;
  }

  if (roleRequired && role !== roleRequired) {
    return <Navigate to={role === 'admin' ? '/admin' : '/staff'} replace />;
  }

  return <>{children}</>;
}

function RootRedirect() {
  const { role } = useAuth();
  if (role === 'admin') return <Navigate to="/admin" replace />;
  if (role === 'staff') return <Navigate to="/staff" replace />;
  return <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Root Redirect */}
          <Route path="/" element={<RootRedirect />} />

          {/* App Layout Routes */}
          <Route element={<AppLayout />}>
            {/* Admin Routes */}
            <Route path="/admin" element={
              <RequireAuth roleRequired="admin">
                <AdminDashboard />
              </RequireAuth>
            } />
            <Route path="/admin/users" element={
              <RequireAuth roleRequired="admin">
                <UserList />
              </RequireAuth>
            } />
            <Route path="/admin/tasks" element={
              <RequireAuth roleRequired="admin">
                <TaskList />
              </RequireAuth>
            } />
             <Route path="/admin/facilities" element={
              <RequireAuth roleRequired="admin">
                <FacilityList />
              </RequireAuth>
            } />
             <Route path="/admin/facilities/:id" element={
              <RequireAuth roleRequired="admin">
                <FacilityDetails />
              </RequireAuth>
            } />
            <Route path="/admin/facility-explorer" element={
              <RequireAuth roleRequired="admin">
                <FacilityExplorer />
              </RequireAuth>
            } />
            <Route path="/admin/roles" element={
              <RequireAuth roleRequired="admin">
                <AdminRoles />
              </RequireAuth>
            } />
            <Route path="/admin/staff" element={
              <RequireAuth roleRequired="admin">
                <AdminStaff />
              </RequireAuth>
            } />
            <Route path="/admin/cages" element={
              <RequireAuth roleRequired="admin">
                <AdminCages />
              </RequireAuth>
            } />
            <Route path="/admin/incidents" element={
              <RequireAuth roleRequired="admin">
                <AdminIncidents />
              </RequireAuth>
            } />
            <Route path="/admin/reports" element={
              <RequireAuth roleRequired="admin">
                <AdminReports />
              </RequireAuth>
            } />
            <Route path="/admin/settings" element={
              <RequireAuth roleRequired="admin">
                <AdminSettings />
              </RequireAuth>
            } />
            <Route path="/admin/notifications" element={
              <RequireAuth roleRequired="admin">
                <AdminNotifications />
              </RequireAuth>
            } />
            <Route path="/admin/integrations" element={
              <RequireAuth roleRequired="admin">
                <AdminIntegrations />
              </RequireAuth>
            } />
            {/* Catch-all for undefined admin routes to render a placeholder */}
            <Route path="/admin/*" element={
              <RequireAuth roleRequired="admin">
                <div className="flex h-[50vh] items-center justify-center text-gray-500">
                  This section is under construction.
                </div>
              </RequireAuth>
            } />

            {/* Staff Routes */}
            <Route path="/staff" element={
              <RequireAuth roleRequired="staff">
                <StaffDashboard />
              </RequireAuth>
            } />
            <Route path="/staff/tasks" element={
              <RequireAuth roleRequired="staff">
                <StaffTaskList />
              </RequireAuth>
            } />
            <Route path="/staff/cages" element={
              <RequireAuth roleRequired="staff">
                <StaffCages />
              </RequireAuth>
            } />
            <Route path="/staff/schedule" element={
              <RequireAuth roleRequired="staff">
                <StaffSchedule />
              </RequireAuth>
            } />
            <Route path="/staff/settings" element={
              <RequireAuth roleRequired="staff">
                <StaffSettings />
              </RequireAuth>
            } />
             <Route path="/staff/*" element={
              <RequireAuth roleRequired="staff">
                <div className="flex h-[50vh] items-center justify-center text-gray-500">
                  This section is under construction.
                </div>
              </RequireAuth>
            } />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
