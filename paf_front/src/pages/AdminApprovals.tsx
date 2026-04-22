import React, { useState } from 'react';
import { Check, X, Search, Filter } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
const approvalData = [
{
  id: 'B-1043',
  requester: 'Prof. Sarah Harding',
  role: 'Faculty',
  facility: 'Physics Lab 201',
  date: 'Oct 24, 2023',
  time: '01:00 PM - 04:00 PM',
  purpose: 'Lab Setup for upcoming midterms',
  status: 'pending'
},
{
  id: 'B-1047',
  requester: 'Student Union',
  role: 'Student Org',
  facility: 'Auditorium Main',
  date: 'Oct 28, 2023',
  time: '05:00 PM - 10:00 PM',
  purpose: 'Annual Tech Symposium',
  status: 'pending'
},
{
  id: 'B-1048',
  requester: 'Dr. Ian Malcolm',
  role: 'Faculty',
  facility: 'Conference Room A',
  date: 'Oct 25, 2023',
  time: '09:00 AM - 10:30 AM',
  purpose: 'Department Meeting',
  status: 'pending'
},
{
  id: 'B-1042',
  requester: 'Dr. Alan Grant',
  role: 'Faculty',
  facility: 'Conference Room A',
  date: 'Oct 24, 2023',
  time: '10:00 AM - 12:00 PM',
  purpose: 'Grant Review',
  status: 'approved'
},
{
  id: 'B-1045',
  requester: 'John Hammond',
  role: 'Staff',
  facility: 'Study Room 4B',
  date: 'Oct 25, 2023',
  time: '09:00 AM - 11:00 AM',
  purpose: 'Interviews',
  status: 'rejected'
}];

export function AdminApprovals() {
  const [filter, setFilter] = useState('pending');
  const filteredData = approvalData.filter((item) => {
    if (filter === 'all') return true;
    return item.status === filter;
  });
  const counts = {
    all: approvalData.length,
    pending: approvalData.filter((i) => i.status === 'pending').length,
    approved: approvalData.filter((i) => i.status === 'approved').length,
    rejected: approvalData.filter((i) => i.status === 'rejected').length
  };
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Approvals</h1>
        <p className="text-slate-500 mt-1">
          Review and manage facility booking requests.
        </p>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row justify-between gap-4 items-start md:items-center">
        <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg">
          {(['pending', 'all', 'approved', 'rejected'] as const).map((f) =>
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium capitalize flex items-center gap-2 transition-all ${filter === f ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'}`}>
            
              {f}
              <span
              className={`px-1.5 py-0.5 rounded-full text-xs ${filter === f ? 'bg-slate-100 text-slate-600' : 'bg-slate-200 text-slate-500'}`}>
              
                {counts[f]}
              </span>
            </button>
          )}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search requests..."
            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
          
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-medium">Request Details</th>
                <th className="px-6 py-4 font-medium">Requester</th>
                <th className="px-6 py-4 font-medium">Facility & Time</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.map((item) =>
              <tr
                key={item.id}
                className="hover:bg-slate-50 transition-colors">
                
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{item.id}</div>
                    <div
                    className="text-xs text-slate-500 mt-1 max-w-[200px] truncate"
                    title={item.purpose}>
                    
                      {item.purpose}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-slate-900 font-medium">
                      {item.requester}
                    </div>
                    <div className="text-xs text-slate-500">{item.role}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-slate-900 font-medium">
                      {item.facility}
                    </div>
                    <div className="text-xs text-slate-500">
                      {item.date} • {item.time}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    {item.status === 'pending' ?
                  <div className="flex items-center justify-end gap-2">
                        <button className="flex items-center gap-1 px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-md text-xs font-medium transition-colors">
                          <Check size={14} /> Approve
                        </button>
                        <button className="flex items-center gap-1 px-3 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 rounded-md text-xs font-medium transition-colors">
                          <X size={14} /> Reject
                        </button>
                      </div> :

                  <span className="text-slate-400 text-xs italic">
                        Processed
                      </span>
                  }
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {filteredData.length === 0 &&
          <div className="py-12 text-center">
              <p className="text-slate-500">
                No requests found for this filter.
              </p>
            </div>
          }
        </div>
      </div>
    </div>);

}