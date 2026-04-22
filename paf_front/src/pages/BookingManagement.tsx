import React, { useState, useEffect } from 'react';
import { Calendar, Clock, FileText, MapPin, Eye, XCircle } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import apiClient from '../services/api';

export function BookingManagement() {
  const [activeTab, setActiveTab] = useState<'new' | 'history'>('new');
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Form states
  const [resourceId, setResourceId] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [purpose, setPurpose] = useState('');

  const fetchBookings = async () => {
    try {
      const response = await apiClient.get('/bookings/my-bookings');
      setBookings(response.data.data || []);
    } catch (err) {
      console.error('Failed to fetch bookings', err);
    }
  };

  useEffect(() => {
    if (activeTab === 'history') {
      fetchBookings();
    }
  }, [activeTab]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Ensure time is in HH:mm format (some browsers might differ)
      const formattedStartTime = startTime.length === 5 ? startTime : startTime.split(':').slice(0, 2).join(':');
      const formattedEndTime = endTime.length === 5 ? endTime : endTime.split(':').slice(0, 2).join(':');

      await apiClient.post('/bookings', {
        resourceId,
        bookingDate,
        startTime: formattedStartTime,
        endTime: formattedEndTime,
        purpose,
        expectedAttendees: 5 // Default for now
      });
      // Clear form
      setResourceId('');
      setBookingDate('');
      setStartTime('');
      setEndTime('');
      setPurpose('');
      alert('Booking request submitted successfully!');
      setActiveTab('history');
    } catch (err: any) {
      const errorData = err.response?.data;
      if (errorData?.data && typeof errorData.data === 'object') {
        // Validation errors
        const messages = Object.entries(errorData.data)
          .map(([field, msg]) => `${field}: ${msg}`)
          .join('\n');
        alert(`Validation Error:\n${messages}`);
      } else {
        alert(errorData?.message || 'Failed to submit booking request.');
      }
      console.error('Booking submission error:', err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id: string) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await apiClient.post(`/bookings/${id}/cancel`);
      fetchBookings();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to cancel booking.');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Booking Management
        </h1>
        <p className="text-slate-500 mt-1">
          Request new bookings or manage your existing ones.
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-white p-1 rounded-lg border border-slate-200 inline-flex">
        <button
          onClick={() => setActiveTab('new')}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'new' ? 'bg-blue-50 text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
          New Booking
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'history' ? 'bg-blue-50 text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
          Booking History
        </button>
      </div>

      {/* Content */}
      {activeTab === 'new' ?
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">
              Request a Facility or Asset
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Fill out the form below to submit a booking request. Approvals may
              take up to 24 hours.
            </p>
          </div>
          <form className="p-6 space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Facility / Asset
                </label>
                <div className="relative">
                  <MapPin className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <select 
                    required
                    value={resourceId}
                    onChange={e => setResourceId(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all">
                    <option value="">Select a facility...</option>
                    <optgroup label="Rooms">
                      <option value="Conference Room A">Conference Room A</option>
                      <option value="Auditorium Main">Auditorium Main</option>
                      <option value="Study Room 4B">Study Room 4B</option>
                    </optgroup>
                    <optgroup label="Labs">
                      <option value="Physics Lab 201">Physics Lab 201</option>
                      <option value="Computer Lab 1">Computer Lab 1</option>
                    </optgroup>
                    <optgroup label="Equipment">
                      <option value="Projector Pro X1">Projector Pro X1</option>
                      <option value="Portable PA System">Portable PA System</option>
                    </optgroup>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Date
                </label>
                <div className="relative">
                  <Calendar className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    required
                    type="date"
                    value={bookingDate}
                    onChange={e => setBookingDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Start Time
                </label>
                <div className="relative">
                  <Clock className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    required
                    type="time"
                    value={startTime}
                    onChange={e => setStartTime(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  End Time
                </label>
                <div className="relative">
                  <Clock className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    required
                    type="time"
                    value={endTime}
                    onChange={e => setEndTime(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Purpose of Booking
              </label>
              <div className="relative">
                <FileText className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
                <textarea
                  required
                  rows={4}
                  value={purpose}
                  onChange={e => setPurpose(e.target.value)}
                  placeholder="Please provide details about how you plan to use this facility..."
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all resize-none">
                </textarea>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setResourceId('');
                  setPurpose('');
                  setStartTime('');
                  setEndTime('');
                  setBookingDate('');
                }}
                className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
                Clear
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-50">
                {loading ? 'Submitting...' : 'Submit Request'}
              </button>
            </div>
          </form>
        </div> :

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 font-medium">Booking ID</th>
                  <th className="px-6 py-4 font-medium">Facility</th>
                  <th className="px-6 py-4 font-medium">Date & Time</th>
                  <th className="px-6 py-4 font-medium">Purpose</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                      No bookings found.
                    </td>
                  </tr>
                ) : bookings.map((booking: any) =>
                <tr
                  key={booking.id}
                  className="hover:bg-slate-50 transition-colors">
                  
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {booking.id.substring(0, 8).toUpperCase()}
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        {booking.resourceId}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        <div>{booking.bookingDate}</div>
                        <div className="text-xs text-slate-400">
                          {booking.startTime} - {booking.endTime}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-600 max-w-[200px] truncate">
                        {booking.purpose}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={booking.status?.toLowerCase() || 'pending'} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                            title="View Details">
                            <Eye size={18} />
                          </button>
                          {booking.status === 'PENDING' &&
                            <button
                              onClick={() => handleCancel(booking.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
                              title="Cancel Booking">
                              <XCircle size={18} />
                            </button>
                          }
                        </div>
                      </td>
                    </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      }
    </div>);
}