'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  getStudents, getSeats, getAdmissions, getComplaints, Student, Seat, AdmissionRequest, Complaint 
} from '@/utils/storage';
import { 
  Users, Armchair, DollarSign, Bell, MessageSquare, 
  Send, UserPlus, CheckCircle, Clock, Calendar, BarChart2 
} from 'lucide-react';

export default function OwnerDashboard() {
  const [students, setStudents] = useState<Student[]>([]);
  const [seats, setSeats] = useState<Seat[]>([]);
  const [admissions, setAdmissions] = useState<AdmissionRequest[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  
  // Quick actions modal states
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  
  // Add Student Form States
  const [newStudent, setNewStudent] = useState({
    name: '',
    fatherName: '',
    phone: '',
    emergencyContact: '',
    address: 'Harpal, Uttar Pradesh',
    seatNumber: '',
    membershipPlan: '12 Hours (Daily) - Study Zone',
    paymentMethod: 'UPI' as 'UPI' | 'Cash'
  });
  
  // Global Notification Input State
  const [notificationText, setNotificationText] = useState('');
  
  // Success states
  const [toastMessage, setToastMessage] = useState('');

  // Load storage states
  const loadDashboardData = () => {
    setStudents(getStudents());
    setSeats(getSeats());
    setAdmissions(getAdmissions());
    setComplaints(getComplaints());
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4500);
  };

  // KPI Computations
  const totalStudentsCount = students.length;
  const activeStudentsCount = students.filter(s => s.status === 'Active').length;
  const occupiedSeatsCount = seats.filter(s => s.status === 'occupied').length;
  const availableSeatsCount = seats.filter(s => s.status === 'available').length;
  const reservedSeatsCount = seats.filter(s => s.status === 'reserved').length;
  const openComplaintsCount = complaints.filter(c => c.status === 'Open').length;
  const pendingFeesCount = students.filter(s => s.paymentStatus === 'Pending' || s.paymentStatus === 'Late').length;

  // Revenues estimation
  // Summing up plan pricing (UPI/Cash)
  const totalMonthlyCollection = students
    .filter(s => s.paymentStatus === 'Paid')
    .reduce((sum, s) => {
      let fee = 1000; // default 12-hour
      if (s.membershipPlan.includes('6 Hours')) fee = 600;
      if (s.membershipPlan.includes('24 Hours') || s.membershipPlan.includes('AC')) fee = 1800;
      return sum + fee;
    }, 0);

  const pendingFeesCollection = students
    .filter(s => s.paymentStatus === 'Pending' || s.paymentStatus === 'Late')
    .reduce((sum, s) => {
      let fee = 1000;
      if (s.membershipPlan.includes('6 Hours')) fee = 600;
      if (s.membershipPlan.includes('24 Hours') || s.membershipPlan.includes('AC')) fee = 1800;
      return sum + fee;
    }, 0);

  const handleAddStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.phone) return;

    const today = new Date().toISOString().split('T')[0];
    const nextDue = new Date();
    nextDue.setMonth(nextDue.getMonth() + 1);

    const newId = `AD-2026-${String(students.length + 1).padStart(3, '0')}`;
    const studentObj: Student = {
      id: newId,
      name: newStudent.name,
      fatherName: newStudent.fatherName || 'Not Specified',
      phone: newStudent.phone,
      emergencyContact: newStudent.emergencyContact || newStudent.phone,
      address: newStudent.address,
      seatNumber: newStudent.seatNumber || null,
      membershipPlan: newStudent.membershipPlan,
      joinDate: today,
      lastPaidDate: today,
      nextDueDate: nextDue.toISOString().split('T')[0],
      paymentStatus: 'Paid',
      paymentMethod: newStudent.paymentMethod,
      receiptStatus: 'Generated',
      status: 'Active',
      attendanceSummary: { present: 1, total: 1, percentage: 100 }
    };

    // Save
    const updatedStudents = [...students, studentObj];
    localStorage.setItem('adhyayan_students', JSON.stringify(updatedStudents));

    // Update Seat Status if seat assigned
    if (newStudent.seatNumber) {
      const updatedSeats = seats.map(s => {
        if (s.id === newStudent.seatNumber) {
          return { ...s, status: 'occupied' as const, studentId: newId };
        }
        return s;
      });
      localStorage.setItem('adhyayan_seats', JSON.stringify(updatedSeats));
    }

    setShowAddStudent(false);
    setNewStudent({
      name: '',
      fatherName: '',
      phone: '',
      emergencyContact: '',
      address: 'Harpal, Uttar Pradesh',
      seatNumber: '',
      membershipPlan: '12 Hours (Daily) - Study Zone',
      paymentMethod: 'UPI'
    });
    
    loadDashboardData();
    triggerToast(`✓ Student ${studentObj.name} added successfully! Seat ${studentObj.seatNumber || 'N/A'} assigned.`);
  };

  const handleSendNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notificationText) return;

    // Simulate sending notification to students (console simulation)
    setShowNotificationModal(false);
    setNotificationText('');
    triggerToast(`✓ Broadcast announcement successfully dispatched to all student portals!`);
  };

  // Mock revenue chart coordinates
  const revenueChartData = [
    { month: 'Jan', amount: 52000 },
    { month: 'Feb', amount: 58000 },
    { month: 'Mar', amount: 61000 },
    { month: 'Apr', amount: 64000 },
    { month: 'May', amount: 60000 },
    { month: 'Jun', amount: 65000 },
    { month: 'Jul', amount: totalMonthlyCollection }
  ];

  const maxAmount = 75000;

  return (
    <div className="space-y-8 text-left">
      
      {/* 1. Header & Quick Alerts */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">Owner Admin Portal</h1>
          <p className="text-xs text-zinc-400">Welcome, Harpal Singh. Monitor seat occupancies, student approvals, and revenues.</p>
        </div>

        {/* Quick Actions Panel */}
        <div className="flex gap-2">
          <button
            onClick={() => setShowAddStudent(true)}
            className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg hover:bg-blue-500 cursor-pointer"
          >
            <UserPlus className="h-4 w-4" />
            Add Student
          </button>
          <button
            onClick={() => setShowNotificationModal(true)}
            className="flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-xs font-bold text-zinc-300 hover:text-white cursor-pointer"
          >
            <Bell className="h-4 w-4 text-blue-500" />
            Send Broadcast
          </button>
        </div>
      </div>

      {toastMessage && (
        <div className="rounded-xl bg-blue-950/40 border border-blue-900/40 p-4 text-center text-xs text-blue-400 font-bold glow-blue">
          {toastMessage}
        </div>
      )}

      {/* 2. KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Today's Revenue */}
        <div className="glass-card rounded-2xl p-5 border border-zinc-800 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Today's Revenue</span>
            <DollarSign className="h-4 w-4 text-green-500" />
          </div>
          <div>
            <span className="text-2xl font-black text-white block">₹2,000</span>
            <span className="text-[9px] text-green-400 font-semibold block">UPI Transfers</span>
          </div>
        </div>

        {/* Total Month Collections */}
        <div className="glass-card rounded-2xl p-5 border border-zinc-800 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Monthly Collections</span>
            <DollarSign className="h-4 w-4 text-blue-500" />
          </div>
          <div>
            <span className="text-2xl font-black text-white block">₹{totalMonthlyCollection.toLocaleString()}</span>
            <span className="text-[9px] text-zinc-500">Collected in July 2026</span>
          </div>
        </div>

        {/* Pending Collections */}
        <div className="glass-card rounded-2xl p-5 border border-zinc-800 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Pending Fees Ledger</span>
            <Clock className="h-4 w-4 text-red-500 animate-pulse" />
          </div>
          <div>
            <span className="text-2xl font-black text-white block">₹{pendingFeesCollection.toLocaleString()}</span>
            <span className="text-[9px] text-red-400 font-semibold">{pendingFeesCount} students pending payment</span>
          </div>
        </div>

        {/* Occupied Cabins */}
        <div className="glass-card rounded-2xl p-5 border border-zinc-800 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Cabin Occupancy</span>
            <Armchair className="h-4 w-4 text-blue-400" />
          </div>
          <div>
            <span className="text-2xl font-black text-white block">
              {occupiedSeatsCount} <span className="text-sm font-semibold text-zinc-500">/ 80</span>
            </span>
            <span className="text-[9px] text-zinc-500">
              {availableSeatsCount} Available | {reservedSeatsCount} Reserved
            </span>
          </div>
        </div>

      </div>

      {/* Secondary Metrics Card Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card rounded-2xl p-4 border border-zinc-800 flex justify-between items-center">
          <div>
            <span className="text-[9px] text-zinc-500 font-semibold block uppercase">Total Students</span>
            <span className="text-lg font-bold text-white">{totalStudentsCount} Registered</span>
          </div>
          <Users className="h-5 w-5 text-blue-500/50" />
        </div>
        <div className="glass-card rounded-2xl p-4 border border-zinc-800 flex justify-between items-center">
          <div>
            <span className="text-[9px] text-zinc-500 font-semibold block uppercase">Present Today</span>
            <span className="text-lg font-bold text-white">{occupiedSeatsCount - 2} Studying</span>
          </div>
          <CheckCircle className="h-5 w-5 text-green-500/50" />
        </div>
        <div className="glass-card rounded-2xl p-4 border border-zinc-800 flex justify-between items-center">
          <div>
            <span className="text-[9px] text-zinc-500 font-semibold block uppercase">Admission Requests</span>
            <span className="text-lg font-bold text-white">{admissions.filter(a => a.status === 'Pending').length} Pending</span>
          </div>
          <Calendar className="h-5 w-5 text-yellow-500/50 animate-pulse" />
        </div>
        <div className="glass-card rounded-2xl p-4 border border-zinc-800 flex justify-between items-center">
          <div>
            <span className="text-[9px] text-zinc-500 font-semibold block uppercase">Open Complaints</span>
            <span className="text-lg font-bold text-white">{openComplaintsCount} Open Tickets</span>
          </div>
          <MessageSquare className="h-5 w-5 text-red-500/50" />
        </div>
      </div>

      {/* 3. Charts & Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Revenue Analytics (Left - Span 8) */}
        <div className="lg:col-span-8 glass-card rounded-3xl border border-zinc-800 p-6 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-extrabold text-white flex items-center gap-1.5">
              <BarChart2 className="h-4 w-4 text-blue-500" />
              Monthly Revenue Overview
            </h2>
            <span className="text-[10px] text-zinc-500">Values in INR (₹)</span>
          </div>

          {/* SVG Bar Chart */}
          <div className="relative pt-6">
            <div className="flex items-end justify-between h-48 px-2 sm:px-6">
              {revenueChartData.map((data, index) => {
                const heightPercent = (data.amount / maxAmount) * 100;
                return (
                  <div key={index} className="flex flex-col items-center gap-2 group w-full">
                    {/* Tooltip value */}
                    <span className="text-[9px] text-blue-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                      ₹{(data.amount / 1000).toFixed(1)}k
                    </span>
                    {/* Bar */}
                    <div 
                      style={{ height: `${heightPercent}%` }} 
                      className="w-8 sm:w-12 rounded-t-lg bg-gradient-to-t from-blue-600 to-cyan-500 group-hover:from-blue-500 group-hover:to-cyan-400 transition-all shadow-md group-hover:shadow-blue-500/20"
                    />
                    {/* Label */}
                    <span className="text-[10px] text-zinc-500 font-bold">{data.month}</span>
                  </div>
                );
              })}
            </div>
            
            {/* Grid Line */}
            <div className="absolute left-0 right-0 bottom-6 border-b border-zinc-800 z-[-1]" />
          </div>
        </div>

        {/* Recent Admissions & Notification triggers (Right - Span 4) */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Recent Admissions */}
          <div className="glass-card rounded-3xl border border-zinc-800 p-6 space-y-4">
            <h2 className="text-sm font-extrabold text-white flex items-center justify-between">
              Recent Admissions
              <Link href="/dashboard/owner/admissions" className="text-[9px] text-blue-400 hover:underline font-bold uppercase tracking-wider">
                Manage
              </Link>
            </h2>

            <div className="divide-y divide-zinc-900">
              {admissions.slice(0, 3).map((item) => (
                <div key={item.id} className="py-3 flex justify-between items-start text-xs">
                  <div className="space-y-0.5">
                    <strong className="text-white block">{item.name}</strong>
                    <span className="text-[10px] text-zinc-500">{item.preferredShift.split(' - ')[0]}</span>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                    item.status === 'Approved' 
                      ? 'bg-green-950/40 text-green-400' 
                      : item.status === 'Rejected'
                      ? 'bg-red-950/40 text-red-400'
                      : 'bg-yellow-950/40 text-yellow-400'
                  }`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* 4. Add Student Modal */}
      {showAddStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="glass-card max-w-lg w-full rounded-3xl border border-zinc-800 p-6 space-y-6 text-left" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-base font-extrabold text-white">Add New Student Profile</h2>
            <form onSubmit={handleAddStudentSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-wider text-zinc-400 font-bold">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Mishra"
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                    className="w-full rounded-xl border border-zinc-850 bg-zinc-900/50 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-wider text-zinc-400 font-bold">Father's Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Mishra"
                    value={newStudent.fatherName}
                    onChange={(e) => setNewStudent({ ...newStudent, fatherName: e.target.value })}
                    className="w-full rounded-xl border border-zinc-850 bg-zinc-900/50 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-wider text-zinc-400 font-bold">Phone Number</label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="e.g. 9876543210"
                    value={newStudent.phone}
                    onChange={(e) => setNewStudent({ ...newStudent, phone: e.target.value })}
                    className="w-full rounded-xl border border-zinc-850 bg-zinc-900/50 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-wider text-zinc-400 font-bold">Emergency Contact</label>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="e.g. 9876543211"
                    value={newStudent.emergencyContact}
                    onChange={(e) => setNewStudent({ ...newStudent, emergencyContact: e.target.value })}
                    className="w-full rounded-xl border border-zinc-850 bg-zinc-900/50 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-wider text-zinc-400 font-bold">Assigned Seat Code (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. C-12"
                    value={newStudent.seatNumber}
                    onChange={(e) => setNewStudent({ ...newStudent, seatNumber: e.target.value.toUpperCase() })}
                    className="w-full rounded-xl border border-zinc-850 bg-zinc-900/50 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-wider text-zinc-400 font-bold">Membership Plan</label>
                  <select
                    value={newStudent.membershipPlan}
                    onChange={(e) => setNewStudent({ ...newStudent, membershipPlan: e.target.value })}
                    className="w-full rounded-xl border border-zinc-850 bg-zinc-900 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="6 Hours (Daily) - Study Zone">6 Hours (Daily) - Study Zone</option>
                    <option value="12 Hours (Daily) - Study Zone">12 Hours (Daily) - Study Zone</option>
                    <option value="12 Hours (Daily) - AC Cabin">12 Hours (Daily) - AC Cabin</option>
                    <option value="24 Hours (Daily) - AC Cabin">24 Hours (Daily) - AC Cabin</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-zinc-400 font-bold">Payment Method</label>
                <select
                  value={newStudent.paymentMethod}
                  onChange={(e) => setNewStudent({ ...newStudent, paymentMethod: e.target.value as any })}
                  className="w-full rounded-xl border border-zinc-850 bg-zinc-900 px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="UPI">UPI Transfer</option>
                  <option value="Cash">Cash Handover</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddStudent(false)}
                  className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-xs text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-500"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. Notification Broadcast Modal */}
      {showNotificationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="glass-card max-w-md w-full rounded-3xl border border-zinc-800 p-6 space-y-4 text-left" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-base font-extrabold text-white flex items-center gap-1.5">
              <Bell className="h-4 w-4 text-blue-500" />
              Broadcast Notification
            </h2>
            <p className="text-[10px] text-zinc-400">This announcement will display in all active student portals immediately.</p>
            <form onSubmit={handleSendNotification} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Announcement Message</label>
                <textarea
                  rows={4}
                  required
                  placeholder="e.g. The library will remain closed tomorrow afternoon due to maintenance..."
                  value={notificationText}
                  onChange={(e) => setNotificationText(e.target.value)}
                  className="w-full rounded-xl border border-zinc-850 bg-zinc-900/50 p-3 text-xs text-white placeholder-zinc-650 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNotificationModal(false)}
                  className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-500 flex items-center gap-1.5"
                >
                  <Send className="h-3 w-3" />
                  Dispatch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
