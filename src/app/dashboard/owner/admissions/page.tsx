'use client';

import React, { useEffect, useState } from 'react';
import { 
  getAdmissions, getSeats, approveAdmissionRequest, rejectAdmissionRequest, 
  AdmissionRequest, Seat, Student 
} from '@/utils/storage';
import { Users, CheckCircle, XCircle, Armchair, Clock, Search } from 'lucide-react';

export default function AdmissionsManagement() {
  const [admissions, setAdmissions] = useState<AdmissionRequest[]>([]);
  const [vacantSeats, setVacantSeats] = useState<Seat[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<AdmissionRequest | null>(null);
  const [assignSeatId, setAssignSeatId] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const loadAdmissionsData = () => {
    setAdmissions(getAdmissions());
    const seatsList = getSeats();
    setVacantSeats(seatsList.filter(s => s.status === 'available'));
  };

  useEffect(() => {
    loadAdmissionsData();
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4500);
  };

  const handleReject = (id: string, name: string) => {
    rejectAdmissionRequest(id);
    loadAdmissionsData();
    triggerToast(`✗ Admission request for ${name} has been rejected.`);
  };

  const handleApproveClick = (req: AdmissionRequest) => {
    setSelectedRequest(req);
    // Select first vacant seat as default if available
    const firstVacant = vacantSeats[0];
    setAssignSeatId(firstVacant ? firstVacant.id : '');
  };

  const handleConfirmApproval = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRequest) return;

    const seat = assignSeatId || null;
    const student = approveAdmissionRequest(selectedRequest.id, seat);

    if (student) {
      triggerToast(`✓ Approved! ${student.name} is now registered under ID ${student.id} and assigned to Seat ${seat || 'None'}.`);
    }

    setSelectedRequest(null);
    loadAdmissionsData();
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-white">Admission Requests</h1>
        <p className="text-xs text-zinc-400">Review pending online admissions submitted by prospective students. Approve them and assign seats.</p>
      </div>

      {toastMessage && (
        <div className="rounded-xl bg-blue-950/40 border border-blue-900/45 p-4 text-center text-xs text-blue-400 font-bold">
          {toastMessage}
        </div>
      )}

      {/* Grid of Requests */}
      <div className="glass-card rounded-3xl border border-zinc-800 p-6 space-y-6">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500">
                <th className="pb-3 font-semibold uppercase tracking-wider">Student Name</th>
                <th className="pb-3 font-semibold uppercase tracking-wider">Phone Number</th>
                <th className="pb-3 font-semibold uppercase tracking-wider">Preferred Shift</th>
                <th className="pb-3 font-semibold uppercase tracking-wider">Request Date</th>
                <th className="pb-3 font-semibold uppercase tracking-wider">Status</th>
                <th className="pb-3 font-semibold uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {admissions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-zinc-500">No admission requests logged.</td>
                </tr>
              ) : (
                admissions.map((req) => (
                  <tr key={req.id} className="text-zinc-300">
                    <td className="py-4 font-bold text-white">{req.name}</td>
                    <td className="py-4">+91 {req.phone}</td>
                    <td className="py-4">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-blue-400" />
                        {req.preferredShift.split(' - ')[0]}
                      </span>
                    </td>
                    <td className="py-4">{req.requestDate}</td>
                    <td className="py-4">
                      <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                        req.status === 'Approved' 
                          ? 'bg-green-950/40 text-green-400 border border-green-900/30' 
                          : req.status === 'Rejected'
                          ? 'bg-red-950/40 text-red-400 border border-red-900/30'
                          : 'bg-yellow-950/40 text-yellow-400 border border-yellow-900/30'
                      } border inline-block`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      {req.status === 'Pending' ? (
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => handleApproveClick(req)}
                            className="flex items-center gap-1 rounded-lg bg-green-950/40 border border-green-900/40 hover:bg-green-950/80 px-2.5 py-1.5 text-[10px] font-bold text-green-400 cursor-pointer"
                          >
                            <CheckCircle className="h-3 w-3" />
                            Approve & Seat
                          </button>
                          <button
                            onClick={() => handleReject(req.id, req.name)}
                            className="flex items-center gap-1 rounded-lg bg-red-950/40 border border-red-900/40 hover:bg-red-950/80 px-2.5 py-1.5 text-[10px] font-bold text-red-400 cursor-pointer"
                          >
                            <XCircle className="h-3 w-3" />
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-zinc-500 font-medium">Processed</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approval Modal (Assign seat code) */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="glass-card max-w-md w-full rounded-3xl border border-zinc-800 p-6 space-y-4 text-left" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-base font-extrabold text-white flex items-center gap-1.5">
              <Armchair className="h-5 w-5 text-blue-500" />
              Approve Admission & Assign Seat
            </h2>
            <p className="text-xs text-zinc-400">
              Select an available self-study cabin slot for <strong>{selectedRequest.name}</strong>. Their monthly billing will start today.
            </p>
            
            <form onSubmit={handleConfirmApproval} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Select Vacant Seat</label>
                <select
                  value={assignSeatId}
                  onChange={(e) => setAssignSeatId(e.target.value)}
                  className="w-full rounded-xl border border-zinc-850 bg-zinc-900 px-3 py-3 text-xs text-white focus:outline-none"
                >
                  <option value="">No Seat Assignment (Add to Waiting List)</option>
                  {vacantSeats.map(seat => (
                    <option key={seat.id} value={seat.id}>
                      {seat.label} - {seat.zone}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedRequest(null)}
                  className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-xs text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-green-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-green-500"
                >
                  Approve Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
