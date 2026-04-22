import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate } from
'react-router-dom';
import { DashboardLayout } from './components/DashboardLayout';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { FacilitiesAssets } from './pages/FacilitiesAssets';
import { BookingManagement } from './pages/BookingManagement';
import { AdminApprovals } from './pages/AdminApprovals';
import { IncidentTicketing } from './pages/IncidentTicketing';
import { TicketDetails } from './pages/TicketDetails';
import { UserProfile } from './pages/UserProfile';

export function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes wrapped in DashboardLayout */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route
          path="/dashboard"
          element={
          <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          } />
        

        <Route
          path="/facilities"
          element={
          <DashboardLayout>
              <FacilitiesAssets />
            </DashboardLayout>
          } />
        

        <Route
          path="/bookings"
          element={
          <DashboardLayout>
              <BookingManagement />
            </DashboardLayout>
          } />
        

        <Route
          path="/approvals"
          element={
          <DashboardLayout>
              <AdminApprovals />
            </DashboardLayout>
          } />
        

        <Route
          path="/incidents"
          element={
          <DashboardLayout>
              <IncidentTicketing />
            </DashboardLayout>
          } />
        

        <Route
          path="/tickets/:id"
          element={
          <DashboardLayout>
              <TicketDetails />
            </DashboardLayout>
          } />
        

        <Route
          path="/profile"
          element={
          <DashboardLayout>
              <UserProfile />
            </DashboardLayout>
          } />
        

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>);

}