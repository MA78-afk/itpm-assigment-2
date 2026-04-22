import React, { useState, useEffect } from 'react';
import {
  CalendarDays,
  AlertTriangle,
  Building2,
  Clock,
  ChevronRight } from
'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar } from
'recharts';
import { StatsCard } from '../components/StatsCard';
import { StatusBadge } from '../components/StatusBadge';
import { PriorityBadge } from '../components/PriorityBadge';
import { Link } from 'react-router-dom';
import apiClient from '../services/api';

const areaData = [
{ name: 'Mon', bookings: 40 },
{ name: 'Tue', bookings: 30 },
{ name: 'Wed', bookings: 55 },
{ name: 'Thu', bookings: 45 },
{ name: 'Fri', bookings: 60 },
{ name: 'Sat', bookings: 20 },
{ name: 'Sun', bookings: 15 }
];

const barData = [
{ name: 'HVAC', count: 12 },
{ name: 'IT', count: 19 },
{ name: 'Plumbing', count: 8 },
{ name: 'Electrical', count: 15 },
{ name: 'Structural', count: 4 }
];

const recentIncidents = [
{
  id: 'INC-892',
  title: 'Projector not connecting',
  priority: 'high',
  status: 'in-progress',
  assigned: 'IT Support',
  created: '2h ago'
},
{
  id: 'INC-893',
  title: 'Water leak near entrance',
  priority: 'critical',
  status: 'pending',
  assigned: 'Plumbing',
  created: '3h ago'
},
{
  id: 'INC-894',
  title: 'AC blowing warm air',
  priority: 'medium',
  status: 'resolved',
  assigned: 'HVAC',
  created: '1d ago'
},
{
  id: 'INC-895',
  title: 'Flickering lights',
  priority: 'low',
  status: 'pending',
  assigned: 'Electrical',
  created: '1d ago'
},
{
  id: 'INC-896',
  title: 'Broken chair',
  priority: 'low',
  status: 'closed',
  assigned: 'Facilities',
  created: '2d ago'
}];

export function Dashboard() {
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [userName, setUserName] = useState('Sarah');

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      try {
        const parsedUser = JSON.parse(user);
        if (parsedUser && parsedUser.name) {
          setUserName(parsedUser.name.split(' ')[0]);
        }
      } catch (e) {
        console.error('Failed to parse user data:', e);
      }
    }

    const fetchDashboardBookings = async () => {
      try {
        const response = await apiClient.get('/bookings/my-bookings');
        const data = response.data.data || [];
        setRecentBookings(data.slice(0, 5)); // Keep only first 5
      } catch (err) {
        console.error('Failed to fetch dashboard bookings:', err);
      }
    };
    fetchDashboardBookings();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Dashboard Overview
          </h1>
          <p className="text-slate-500 mt-1">
            Welcome back, {userName}. Here's what's happening today.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
            Download Report
          </button>
          <Link
            to="/bookings"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            
            New Booking
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Bookings"
          value="1,284"
          icon={CalendarDays}
          trend={12}
          delay={0} />
        
        <StatsCard
          title="Active Incidents"
          value="24"
          icon={AlertTriangle}
          trend={-5}
          delay={0.1} />
        
        <StatsCard
          title="Facilities"
          value="156"
          icon={Building2}
          delay={0.2} />
        
        <StatsCard
          title="Pending Approvals"
          value="18"
          icon={Clock}
          trend={2}
          trendLabel="vs yesterday"
          delay={0.3} />
        
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Booking Trends (Last 7 Days)
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={areaData}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
                  bottom: 0
                }}>
                
                <defs>
                  <linearGradient
                    id="colorBookings"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1">
                    
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E2E8F0" />
                
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748B',
                    fontSize: 12
                  }}
                  dy={10} />
                
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748B',
                    fontSize: 12
                  }} />
                
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  itemStyle={{
                    color: '#0F172A',
                    fontWeight: 500
                  }} />
                
                <Area
                  type="monotone"
                  dataKey="bookings"
                  stroke="#2563EB"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorBookings)" />
                
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Incidents by Category
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={barData}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
                  bottom: 0
                }}>
                
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E2E8F0" />
                
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748B',
                    fontSize: 12
                  }}
                  dy={10} />
                
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748B',
                    fontSize: 12
                  }} />
                
                <Tooltip
                  cursor={{
                    fill: '#F1F5F9'
                  }}
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }} />
                
                <Bar
                  dataKey="count"
                  fill="#3B82F6"
                  radius={[4, 4, 0, 0]}
                  barSize={40} />
                
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-white">
            <h3 className="text-lg font-semibold text-slate-900">
              Recent Bookings
            </h3>
            <Link
              to="/bookings"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center">
              
              View all <ChevronRight size={16} />
            </Link>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Facility</th>
                  <th className="px-5 py-3 font-medium">Date & Time</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentBookings.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-5 py-6 text-center text-slate-500">
                      No recent bookings.
                    </td>
                  </tr>
                ) : recentBookings.map((booking: any) =>
                <tr
                  key={booking.id}
                  className="hover:bg-slate-50 transition-colors">
                  
                    <td className="px-5 py-3 font-medium text-slate-900">
                      {booking.resourceId}
                    </td>
                    <td className="px-5 py-3 text-slate-600">
                      <div>{booking.bookingDate}</div>
                      <div className="text-xs text-slate-400">
                        {booking.startTime} - {booking.endTime}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge status={booking.status?.toLowerCase() || 'pending'} />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Incidents */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-white">
            <h3 className="text-lg font-semibold text-slate-900">
              Recent Incidents
            </h3>
            <Link
              to="/incidents"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center">
              
              View all <ChevronRight size={16} />
            </Link>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">ID & Title</th>
                  <th className="px-5 py-3 font-medium">Priority</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Assigned</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentIncidents.map((incident) =>
                <tr
                  key={incident.id}
                  className="hover:bg-slate-50 transition-colors">
                  
                    <td className="px-5 py-3">
                      <div className="font-medium text-slate-900">
                        {incident.title}
                      </div>
                      <div className="text-xs text-slate-400">
                        {incident.id} • {incident.created}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <PriorityBadge priority={incident.priority} />
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge status={incident.status} />
                    </td>
                    <td className="px-5 py-3 text-slate-600">
                      {incident.assigned}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>);
}