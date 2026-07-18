'use client';

import React, { useEffect, useState } from 'react';
import { 
  getStudents, addComplaint, getComplaints, Student, Complaint 
} from '@/utils/storage';
import { 
  User, Armchair, Calendar, CreditCard, Send, 
  Download, RefreshCw, MessageSquare, Bell, Star, Clock 
} from 'lucide-react';

export default function StudentDashboard() {
  const [student, setStudent] = useState<Student | null>(null);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  
  // Complaint form states
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [complaintSubmitted, setComplaintSubmitted] = useState(false);
  
  // Renew states
  const [renewing, setRenewing] = useState(false);
  const [renewSuccess, setRenewSuccess] = useState(false);

  // Load active student details
  useEffect(() => {
    const studentId = localStorage.getItem('student_id') || 'AD-2026-001';
    const studentsList = getStudents();
    const activeStudent = studentsList.find(s => s.id === studentId);
    if (activeStudent) {
      setStudent(activeStudent);
    }

    // Load complaints for this student
    const allComplaints = getComplaints();
    const studentName = activeStudent ? activeStudent.name : 'Abhishek Yadav';
    setComplaints(allComplaints.filter(c => c.studentName === studentName));
  }, []);

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!student || !subject || !description) return;

    const newComp = addComplaint(student.name, subject, description);
    setComplaints(prev => [newComp, ...prev]);
    setSubject('');
    setDescription('');
    setComplaintSubmitted(true);
    setTimeout(() => setComplaintSubmitted(false), 4000);
  };

  const handleRenew = () => {
    setRenewing(true);
    setTimeout(() => {
      setRenewing(false);
      setRenewSuccess(true);
      // Update due date in UI & Storage
      if (student) {
        const nextDue = new Date(student.nextDueDate);
        nextDue.setMonth(nextDue.getMonth() + 1);
        const nextDueStr = nextDue.toISOString().split('T')[0];
        
        // Save to Storage
        const studentsList = getStudents();
        const studentIndex = studentsList.findIndex(s => s.id === student.id);
        if (studentIndex !== -1) {
          studentsList[studentIndex].nextDueDate = nextDueStr;
          studentsList[studentIndex].paymentStatus = 'Paid';
          localStorage.setItem('adhyayan_students', JSON.stringify(studentsList));
        }

        setStudent(prev => prev ? { ...prev, nextDueDate: nextDueStr, paymentStatus: 'Paid' } : null);
      }
      setTimeout(() => setRenewSuccess(false), 4000);
    }, 1500);
  };

  if (!student) return null;

  // Mock payment history based on student details
  const payments = [
    { id: "TXN-98421", date: student.lastPaidDate, amount: student.membershipPlan.includes("AC") ? "₹1,200" : "₹1,000", method: student.paymentMethod, status: "Success" },
    { id: "TXN-87420", date: "2026-05-10", amount: student.membershipPlan.includes("AC") ? "₹1,200" : "₹1,000", method: student.paymentMethod, status: "Success" },
    { id: "TXN-76419", date: "2026-04-10", amount: student.membershipPlan.includes("AC") ? "₹1,200" : "₹1,000", method: "UPI", status: "Success" }
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto text-left">
      
      {/* 1. Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 rounded-3xl bg-gradient-to-r from-blue-900/20 to-cyan-900/10 border border-blue-950/40 p-6 md:p-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-semibold text-green-400 uppercase tracking-widest">Active Member Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">Welcome back, {student.name}!</h1>
          <p className="text-xs text-zinc-400">Manage your seat, review fee schedules, or report complaints directly to the owner.</p>
        </div>

        <div className="flex gap-2 shrink-0 w-full md:w-auto">
          <button
            onClick={handleRenew}
            disabled={renewing || student.paymentStatus === 'Paid'}
            className={`flex-grow md:flex-grow-0 flex items-center justify-center gap-1.5 rounded-xl px-5 py-3 text-xs font-bold text-white shadow-lg transition-all ${
              student.paymentStatus === 'Paid' 
                ? 'bg-zinc-800 text-zinc-500 border border-zinc-700 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-500 hover:shadow-blue-500/20 cursor-pointer'
            }`}
          >
            <RefreshCw className={`h-4 w-4 ${renewing ? 'animate-spin' : ''}`} />
            {student.paymentStatus === 'Paid' ? 'Membership Renewed' : 'Renew Membership'}
          </button>
        </div>
      </div>

      {renewSuccess && (
        <div className="rounded-xl bg-blue-950/40 border border-blue-900/40 p-4 text-center text-xs text-blue-400 font-bold">
          ✓ Membership extended by 1 month! Payment status updated to Paid.
        </div>
      )}

      {/* 2. KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Seat Card */}
        <div className="glass-card rounded-2xl p-5 border border-zinc-800 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">My Active Seat</span>
            <div className="h-8 w-8 rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20 flex items-center justify-center">
              <Armchair className="h-4.5 w-4.5" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-black text-white block">{student.seatNumber || 'Not Assigned'}</span>
            <span className="text-[10px] text-zinc-500">Row {student.seatNumber ? student.seatNumber.split('-')[0] : 'N/A'} (Silent Study Cabin)</span>
          </div>
        </div>

        {/* Plan Card */}
        <div className="glass-card rounded-2xl p-5 border border-zinc-800 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Current Shift Plan</span>
            <div className="h-8 w-8 rounded-lg bg-cyan-600/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center">
              <Clock className="h-4.5 w-4.5" />
            </div>
          </div>
          <div>
            <span className="text-sm font-extrabold text-white block truncate">{student.membershipPlan}</span>
            <span className="text-[10px] text-zinc-500">Joined: {student.joinDate}</span>
          </div>
        </div>

        {/* Due Date Card */}
        <div className="glass-card rounded-2xl p-5 border border-zinc-800 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Fee Next Due Date</span>
            <div className="h-8 w-8 rounded-lg bg-yellow-600/10 text-yellow-400 border border-yellow-500/20 flex items-center justify-center">
              <Calendar className="h-4.5 w-4.5" />
            </div>
          </div>
          <div>
            <span className="text-lg font-black text-white block">{student.nextDueDate}</span>
            <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
              student.paymentStatus === 'Paid' 
                ? 'bg-green-950/40 text-green-400 border border-green-900/30'
                : student.paymentStatus === 'Late'
                ? 'bg-red-950/40 text-red-400 border border-red-900/30'
                : 'bg-yellow-950/40 text-yellow-400 border border-yellow-900/30'
            } border inline-block mt-1`}>
              {student.paymentStatus}
            </span>
          </div>
        </div>

        {/* Attendance Summary */}
        <div className="glass-card rounded-2xl p-5 border border-zinc-800 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Attendance Percentage</span>
            <div className="h-8 w-8 rounded-lg bg-green-600/10 text-green-400 border border-green-500/20 flex items-center justify-center">
              <User className="h-4.5 w-4.5" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-black text-white block">{student.attendanceSummary.percentage}%</span>
            <span className="text-[10px] text-zinc-500">Present: {student.attendanceSummary.present} / {student.attendanceSummary.total} days</span>
          </div>
        </div>
      </div>

      {/* 3. Main Columns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Profile Details & Payments */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Profile Card */}
          <div className="glass-card rounded-3xl border border-zinc-800 p-6 space-y-6">
            <h2 className="text-base font-extrabold text-white">Student Registration Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5 rounded-xl bg-zinc-900/40 p-4 border border-zinc-850">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 block">Father's Name</span>
                <span className="font-semibold text-white">{student.fatherName}</span>
              </div>
              <div className="space-y-1.5 rounded-xl bg-zinc-900/40 p-4 border border-zinc-850">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 block">Phone Number</span>
                <span className="font-semibold text-white">+91 {student.phone}</span>
              </div>
              <div className="space-y-1.5 rounded-xl bg-zinc-900/40 p-4 border border-zinc-850">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 block">Emergency Contact</span>
                <span className="font-semibold text-white">+91 {student.emergencyContact}</span>
              </div>
              <div className="space-y-1.5 rounded-xl bg-zinc-900/40 p-4 border border-zinc-850">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 block">Residential Address</span>
                <span className="font-semibold text-white">{student.address}</span>
              </div>
            </div>
          </div>

          {/* Payment History List */}
          <div className="glass-card rounded-3xl border border-zinc-800 p-6 space-y-6">
            <h2 className="text-base font-extrabold text-white">Recent Payment Invoices</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-zinc-800 text-zinc-500">
                    <th className="pb-3 font-semibold uppercase tracking-wider">Transaction ID</th>
                    <th className="pb-3 font-semibold uppercase tracking-wider">Payment Date</th>
                    <th className="pb-3 font-semibold uppercase tracking-wider">Amount</th>
                    <th className="pb-3 font-semibold uppercase tracking-wider">Method</th>
                    <th className="pb-3 font-semibold uppercase tracking-wider">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900">
                  {payments.map((tx, index) => (
                    <tr key={index} className="text-zinc-300">
                      <td className="py-4 font-bold text-white">{tx.id}</td>
                      <td className="py-4">{tx.date}</td>
                      <td className="py-4 font-semibold">{tx.amount}</td>
                      <td className="py-4">{tx.method}</td>
                      <td className="py-4">
                        <button
                          onClick={() => alert(`Receipt PDF for ${tx.id} successfully generated and downloaded client-side.`)}
                          className="flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 text-[10px] font-semibold text-white px-2.5 py-1.5 cursor-pointer"
                        >
                          <Download className="h-3 w-3 text-blue-500" />
                          Download
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side: Notification Panel & Complaints */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Notifications Panel */}
          <div className="glass-card rounded-3xl border border-zinc-800 p-6 space-y-4 text-left">
            <h2 className="text-sm font-extrabold text-white flex items-center gap-1.5">
              <Bell className="h-4 w-4 text-blue-500" />
              Portal Alerts & Notifications
            </h2>
            <div className="space-y-3">
              <div className="rounded-xl bg-zinc-900/40 p-3 border border-zinc-850 space-y-1">
                <span className="text-[9px] uppercase tracking-wider text-blue-400 font-bold">Announcement</span>
                <p className="text-[11px] text-zinc-300 leading-normal">
                  Career Counseling Seminar scheduled this Sunday at 11 AM in the central reading area. Open to all active students.
                </p>
                <span className="text-[8px] text-zinc-500 block">July 18, 2026</span>
              </div>
              <div className="rounded-xl bg-zinc-900/40 p-3 border border-zinc-850 space-y-1">
                <span className="text-[9px] uppercase tracking-wider text-yellow-500 font-bold">Maintenance</span>
                <p className="text-[11px] text-zinc-300 leading-normal">
                  Power Generator checkup scheduled for tonight between 2 AM to 3 AM. AC systems might switch off briefly.
                </p>
                <span className="text-[8px] text-zinc-500 block">July 17, 2026</span>
              </div>
            </div>
          </div>

          {/* Complaints Box */}
          <div className="glass-card rounded-3xl border border-zinc-800 p-6 space-y-4 text-left">
            <h2 className="text-sm font-extrabold text-white flex items-center gap-1.5">
              <MessageSquare className="h-4 w-4 text-blue-500" />
              Lodge Complaint / Request
            </h2>
            
            <form onSubmit={handleComplaintSubmit} className="space-y-3">
              {complaintSubmitted && (
                <div className="rounded-xl bg-blue-950/40 border border-blue-900/40 p-3 text-center text-[10px] text-blue-400">
                  ✓ Ticket logged. The owner has been notified.
                </div>
              )}
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Subject / Category</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Wi-Fi Connectivity Issue"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Detailed Description</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe the issue you're facing..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white hover:bg-blue-500 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                Submit Ticket
              </button>
            </form>

            {/* Complaints list */}
            {complaints.length > 0 && (
              <div className="pt-4 border-t border-zinc-900 space-y-2">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold block">Previous Tickets</span>
                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {complaints.map((c) => (
                    <div key={c.id} className="rounded-lg bg-zinc-900/50 p-2 border border-zinc-850/60 flex justify-between items-start text-[10px]">
                      <div>
                        <strong className="text-white block">{c.subject}</strong>
                        <span className="text-[8px] text-zinc-500">{c.date}</span>
                      </div>
                      <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold ${
                        c.status === 'Resolved' ? 'bg-green-950/40 text-green-400' : 'bg-yellow-950/40 text-yellow-400'
                      }`}>
                        {c.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
