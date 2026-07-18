'use client';

import React, { useEffect, useState } from 'react';
import { 
  getStudents, addPayment, Student 
} from '@/utils/storage';
import { 
  DollarSign, Search, Filter, Download, ArrowUpDown, 
  CheckCircle, AlertCircle, FileText, Check 
} from 'lucide-react';

export default function FeeManagement() {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Paid' | 'Pending' | 'Late'>('All');
  const [sortBy, setSortBy] = useState<'name' | 'dueDate' | 'seat'>('name');
  
  // Payment Modal States
  const [paymentStudent, setPaymentStudent] = useState<Student | null>(null);
  const [payAmount, setPayAmount] = useState(1000);
  const [payMethod, setPayMethod] = useState<'UPI' | 'Cash'>('UPI');
  const [toastMessage, setToastMessage] = useState('');

  const loadFeeData = () => {
    setStudents(getStudents());
  };

  useEffect(() => {
    loadFeeData();
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4500);
  };

  const handlePayClick = (student: Student) => {
    setPaymentStudent(student);
    // Estimate price based on plan
    let price = 1000;
    if (student.membershipPlan.includes('6 Hours')) price = 600;
    if (student.membershipPlan.includes('24 Hours') || student.membershipPlan.includes('AC')) price = 1800;
    setPayAmount(price);
    setPayMethod(student.paymentMethod || 'UPI');
  };

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentStudent) return;

    addPayment(paymentStudent.id, payAmount, payMethod);
    triggerToast(`✓ Fee payment of ₹${payAmount} logged successfully for ${paymentStudent.name}! Status is now Paid.`);
    setPaymentStudent(null);
    loadFeeData();
  };

  const handleGenerateReceipt = (student: Student) => {
    triggerToast(`✓ Digital Receipt generated for ${student.name} (Seat ${student.seatNumber || 'N/A'}). PDF sent to download queue.`);
  };

  const handleExport = (format: 'PDF' | 'Excel') => {
    triggerToast(`✓ Simulated exporting student fee ledger as ${format}. The download will begin in background.`);
  };

  // Filter students
  const filteredStudents = students
    .filter(s => {
      const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                          s.phone.includes(search) || 
                          (s.seatNumber && s.seatNumber.toLowerCase().includes(search.toLowerCase()));
      const matchStatus = statusFilter === 'All' ? true : s.paymentStatus === statusFilter;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'dueDate') {
        return a.nextDueDate.localeCompare(b.nextDueDate);
      } else if (sortBy === 'seat') {
        const seatA = a.seatNumber || 'ZZZ';
        const seatB = b.seatNumber || 'ZZZ';
        return seatA.localeCompare(seatB);
      }
      return 0;
    });

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">Fee Management</h1>
          <p className="text-xs text-zinc-400">Track monthly billing schedules, log payments, download invoice receipts, and check late statuses.</p>
        </div>

        {/* Exports */}
        <div className="flex gap-2">
          <button
            onClick={() => handleExport('Excel')}
            className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-bold text-zinc-300 hover:text-white cursor-pointer"
          >
            Export Excel
          </button>
          <button
            onClick={() => handleExport('PDF')}
            className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-bold text-zinc-300 hover:text-white cursor-pointer"
          >
            Export PDF
          </button>
        </div>
      </div>

      {toastMessage && (
        <div className="rounded-xl bg-blue-950/40 border border-blue-900/40 p-4 text-center text-xs text-blue-400 font-bold">
          {toastMessage}
        </div>
      )}

      {/* Controls Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        
        {/* Search */}
        <div className="md:col-span-6 relative">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search by student name, phone, or seat code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          />
        </div>

        {/* Filters */}
        <div className="md:col-span-3 flex items-center gap-2">
          <Filter className="h-4 w-4 text-zinc-500 shrink-0" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-xs text-white focus:outline-none"
          >
            <option value="All">All Payment Statuses</option>
            <option value="Paid">Status: Paid</option>
            <option value="Pending">Status: Pending</option>
            <option value="Late">Status: Late</option>
          </select>
        </div>

        {/* Sorting */}
        <div className="md:col-span-3 flex items-center gap-2">
          <ArrowUpDown className="h-4 w-4 text-zinc-500 shrink-0" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-xs text-white focus:outline-none"
          >
            <option value="name">Sort by Student Name</option>
            <option value="dueDate">Sort by Due Date</option>
            <option value="seat">Sort by Seat Code</option>
          </select>
        </div>

      </div>

      {/* Student Fees Table */}
      <div className="glass-card rounded-3xl border border-zinc-800 p-6 space-y-6 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500">
                <th className="pb-3 font-semibold uppercase tracking-wider">Student & Phone</th>
                <th className="pb-3 font-semibold uppercase tracking-wider">Seat Code</th>
                <th className="pb-3 font-semibold uppercase tracking-wider">Plan Details</th>
                <th className="pb-3 font-semibold uppercase tracking-wider">Last Paid</th>
                <th className="pb-3 font-semibold uppercase tracking-wider">Next Due Date</th>
                <th className="pb-3 font-semibold uppercase tracking-wider">Payment Method</th>
                <th className="pb-3 font-semibold uppercase tracking-wider">Status</th>
                <th className="pb-3 font-semibold uppercase tracking-wider text-right">Invoice Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-zinc-500">No student profiles match the filter.</td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="text-zinc-300">
                    {/* Student Name */}
                    <td className="py-4">
                      <strong className="text-white block">{student.name}</strong>
                      <span className="text-[10px] text-zinc-500 font-medium">{student.id} | +91 {student.phone}</span>
                    </td>
                    
                    {/* Seat code */}
                    <td className="py-4 font-bold text-white">
                      {student.seatNumber || <span className="text-zinc-650 font-normal">Waiting List</span>}
                    </td>

                    {/* Plan */}
                    <td className="py-4 text-zinc-400 font-medium">
                      {student.membershipPlan.split(' - ')[0]}
                    </td>

                    {/* Last Paid */}
                    <td className="py-4 font-medium">{student.lastPaidDate}</td>

                    {/* Due Date */}
                    <td className="py-4 font-bold text-white">{student.nextDueDate}</td>

                    {/* Payment Method */}
                    <td className="py-4 font-semibold">
                      {student.paymentStatus === 'Paid' ? student.paymentMethod : '—'}
                    </td>

                    {/* Status */}
                    <td className="py-4">
                      <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                        student.paymentStatus === 'Paid' 
                          ? 'bg-green-950/40 text-green-400 border border-green-900/30' 
                          : student.paymentStatus === 'Late'
                          ? 'bg-red-950/40 text-red-400 border border-red-900/30 animate-pulse'
                          : 'bg-yellow-950/40 text-yellow-400 border border-yellow-900/30'
                      } border inline-block`}>
                        {student.paymentStatus}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-4 text-right">
                      <div className="flex justify-end gap-1.5">
                        {student.paymentStatus !== 'Paid' && (
                          <button
                            onClick={() => handlePayClick(student)}
                            className="flex items-center gap-1 rounded-lg bg-blue-950/40 border border-blue-900/40 hover:bg-blue-950/80 px-2.5 py-1.5 text-[10px] font-bold text-blue-400 cursor-pointer"
                          >
                            <DollarSign className="h-3.5 w-3.5" />
                            Pay Fee
                          </button>
                        )}
                        <button
                          onClick={() => handleGenerateReceipt(student)}
                          className="flex items-center gap-1 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 px-2.5 py-1.5 text-[10px] font-bold text-zinc-300 cursor-pointer"
                        >
                          <FileText className="h-3.5 w-3.5 text-blue-500" />
                          Receipt
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Collect Fee Modal */}
      {paymentStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="glass-card max-w-md w-full rounded-3xl border border-zinc-800 p-6 space-y-4 text-left" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-base font-extrabold text-white flex items-center gap-1.5">
              <DollarSign className="h-5 w-5 text-blue-500" />
              Log Fee Collection
            </h2>
            <p className="text-xs text-zinc-400">
              Review and record monthly fee collections for <strong>{paymentStudent.name}</strong> (Seat {paymentStudent.seatNumber || 'N/A'}).
            </p>
            
            <form onSubmit={handleConfirmPayment} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Collected Amount (INR)</label>
                <input
                  type="number"
                  required
                  value={payAmount}
                  onChange={(e) => setPayAmount(Number(e.target.value))}
                  className="w-full rounded-xl border border-zinc-850 bg-zinc-900/50 px-3 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Collection Mode</label>
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value as any)}
                  className="w-full rounded-xl border border-zinc-850 bg-zinc-900 px-3 py-2.5 text-xs text-white focus:outline-none"
                >
                  <option value="UPI">UPI (PhonePe / GPay / Paytm)</option>
                  <option value="Cash">Cash Handover</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPaymentStudent(null)}
                  className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-xs text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-500"
                >
                  Confirm Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
