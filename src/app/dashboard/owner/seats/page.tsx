'use client';

import React, { useEffect, useState } from 'react';
import { 
  getSeats, getStudents, freeSeat, assignSeatToStudent, transferSeat, 
  Seat, Student 
} from '@/utils/storage';
import { Armchair, Info, UserCheck, Trash2, ArrowLeftRight, Check } from 'lucide-react';

export default function SeatManagement() {
  const [seats, setSeats] = useState<Seat[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  
  // Selection states
  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  
  // Actions states
  const [showTransfer, setShowTransfer] = useState(false);
  const [transferToSeatId, setTransferToSeatId] = useState('');
  const [showAssign, setShowAssign] = useState(false);
  const [assignStudentId, setAssignStudentId] = useState('');
  
  // Notification Toast State
  const [toastMessage, setToastMessage] = useState('');

  const loadSeatsData = () => {
    const seatsList = getSeats();
    const studentsList = getStudents();
    setSeats(seatsList);
    setStudents(studentsList);

    // Keep selected seat in sync with updated states
    if (selectedSeat) {
      const updated = seatsList.find(s => s.id === selectedSeat.id);
      if (updated) {
        setSelectedSeat(updated);
        // Sync student data
        if (updated.studentId) {
          const studentObj = studentsList.find(s => s.id === updated.studentId);
          setSelectedStudent(studentObj || null);
        } else {
          setSelectedStudent(null);
        }
      }
    }
  };

  useEffect(() => {
    loadSeatsData();
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4500);
  };

  // Seat metrics
  const total = seats.length;
  const occupied = seats.filter(s => s.status === 'occupied').length;
  const available = seats.filter(s => s.status === 'available').length;
  const reserved = seats.filter(s => s.status === 'reserved').length;

  const handleSeatClick = (seat: Seat) => {
    setSelectedSeat(seat);
    setShowTransfer(false);
    setShowAssign(false);
    
    if (seat.studentId) {
      const studentObj = students.find(s => s.id === seat.studentId);
      setSelectedStudent(studentObj || null);
    } else {
      setSelectedStudent(null);
    }
  };

  const handleFreeSeat = () => {
    if (!selectedSeat) return;
    const name = selectedStudent ? selectedStudent.name : 'Occupant';
    
    freeSeat(selectedSeat.id);
    triggerToast(`✓ Seat ${selectedSeat.id} successfully released. ${name} is now in waiting list.`);
    loadSeatsData();
  };

  const handleConfirmTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSeat || !selectedSeat.studentId || !transferToSeatId) return;

    const studentId = selectedSeat.studentId;
    const name = selectedStudent ? selectedStudent.name : 'Student';
    
    transferSeat(selectedSeat.id, transferToSeatId, studentId);
    triggerToast(`✓ Successfully transferred ${name} from Seat ${selectedSeat.id} to ${transferToSeatId}.`);
    
    // Sync UI selection to new seat
    const updatedSeats = getSeats();
    const newSeat = updatedSeats.find(s => s.id === transferToSeatId);
    if (newSeat) handleSeatClick(newSeat);
    
    setShowTransfer(false);
    loadSeatsData();
  };

  const handleConfirmAssign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSeat || !assignStudentId) return;

    assignSeatToStudent(selectedSeat.id, assignStudentId);
    
    const studentObj = students.find(s => s.id === assignStudentId);
    const name = studentObj ? studentObj.name : 'Student';
    
    triggerToast(`✓ Assigned Seat ${selectedSeat.id} to ${name}.`);
    
    // Refresh selection
    const updatedSeats = getSeats();
    const current = updatedSeats.find(s => s.id === selectedSeat.id);
    if (current) handleSeatClick(current);

    setShowAssign(false);
    loadSeatsData();
  };

  // Get waiting list students (status Active, seatNumber null)
  const waitingStudents = students.filter(s => !s.seatNumber && s.status === 'Active');
  // Get vacant seats
  const vacantSeats = seats.filter(s => s.status === 'available');

  // Group seats by rows
  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-white">Seat Management</h1>
        <p className="text-xs text-zinc-400">Visual mapping of the reading hall. Assign desks, transfer members, or release cabins.</p>
      </div>

      {toastMessage && (
        <div className="rounded-xl bg-blue-950/40 border border-blue-900/40 p-4 text-center text-xs text-blue-400 font-bold">
          {toastMessage}
        </div>
      )}

      {/* 1. Live Availability Stats Card */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-xl p-4 border border-zinc-800 flex justify-between items-center">
          <div>
            <span className="text-[9px] text-zinc-500 font-semibold block uppercase">Total Cabins</span>
            <span className="text-lg font-bold text-white">{total} Units</span>
          </div>
          <Armchair className="h-5 w-5 text-zinc-650" />
        </div>
        <div className="glass-card rounded-xl p-4 border border-zinc-800 flex justify-between items-center">
          <div>
            <span className="text-[9px] text-zinc-500 font-semibold block uppercase">Occupied Seats</span>
            <span className="text-lg font-bold text-red-400">{occupied} Desks</span>
          </div>
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
        </div>
        <div className="glass-card rounded-xl p-4 border border-zinc-800 flex justify-between items-center">
          <div>
            <span className="text-[9px] text-zinc-500 font-semibold block uppercase">Available Seats</span>
            <span className="text-lg font-bold text-green-400">{available} Desks</span>
          </div>
          <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />
        </div>
        <div className="glass-card rounded-xl p-4 border border-zinc-800 flex justify-between items-center">
          <div>
            <span className="text-[9px] text-zinc-500 font-semibold block uppercase">Reserved Seats</span>
            <span className="text-lg font-bold text-yellow-500">{reserved} Desks</span>
          </div>
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
        </div>
      </div>

      {/* 2. Visual Layout & Detail Panel Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Visual Reading Hall Layout (Left - Span 8) */}
        <div className="lg:col-span-8 glass-card rounded-3xl border border-zinc-800 p-6 space-y-6 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-900 pb-4">
            <div>
              <h2 className="text-sm font-extrabold text-white">Reading Hall Seating Layout</h2>
              <span className="text-[10px] text-zinc-500">Rows A-B: A/C Cabin | C-D: Study Zone | E-F: Silent Hall</span>
            </div>
            {/* Color keys */}
            <div className="flex gap-3 text-[10px] text-zinc-400 font-semibold">
              <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-green-500" /> Available</span>
              <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-red-500" /> Occupied</span>
              <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-yellow-500" /> Reserved</span>
            </div>
          </div>

          {/* Reading Hall Visual Board */}
          <div className="space-y-6 pt-4">
            
            {/* Front Stage / Board Indicator */}
            <div className="w-full py-1.5 rounded-md bg-zinc-900 border border-zinc-850 text-center text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
              📖 Entrance Gate & Reception / Front Desk Side
            </div>

            {/* Scrollable grid container */}
            <div className="overflow-x-auto pb-4">
              <div className="min-w-[640px] space-y-6">
                {rows.map((rowSymbol) => {
                  const rowSeats = seats.filter(s => s.row === rowSymbol);
                  return (
                    <div key={rowSymbol} className="flex items-center gap-3">
                      {/* Row Label */}
                      <span className="w-8 font-black text-blue-500 text-sm text-center shrink-0">{rowSymbol}</span>
                      
                      {/* Row Desks */}
                      <div 
                        className="flex-grow grid gap-2" 
                        style={{ gridTemplateColumns: 'repeat(14, minmax(0, 1fr))' }}
                      >
                        {rowSeats.map((seat) => {
                          const isSelected = selectedSeat?.id === seat.id;
                          return (
                            <button
                              key={seat.id}
                              onClick={() => handleSeatClick(seat)}
                              className={`aspect-square rounded-xl border flex flex-col items-center justify-center p-1 cursor-pointer transition-all ${
                                seat.status === 'occupied'
                                  ? 'bg-red-950/20 border-red-900/60 text-red-400 hover:bg-red-950/40'
                                  : seat.status === 'reserved'
                                  ? 'bg-yellow-950/20 border-yellow-900/60 text-yellow-400 hover:bg-yellow-950/40'
                                  : 'bg-green-950/10 border-green-900/40 text-green-400 hover:bg-green-950/30'
                              } ${isSelected ? 'ring-2 ring-blue-500 scale-105 border-blue-500' : ''}`}
                            >
                              <span className="text-[10px] font-black">{seat.label.split('-')[1]}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Back Side Indicator */}
            <div className="w-full py-1.5 rounded-md bg-zinc-900 border border-zinc-850 text-center text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
              🚪 Washrooms & Parking Exit Side
            </div>

          </div>
        </div>

        {/* Dynamic Detail Panel (Right - Span 4) */}
        <div className="lg:col-span-4 space-y-6">
          {selectedSeat ? (
            <div className="glass-card rounded-3xl border border-zinc-800 p-6 space-y-6 text-left">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-base font-extrabold text-white">Seat {selectedSeat.id}</h3>
                  <span className="text-[9px] uppercase tracking-wider text-blue-400 font-bold block">{selectedSeat.zone}</span>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                  selectedSeat.status === 'occupied' 
                    ? 'bg-red-950/40 text-red-400 border border-red-900/30' 
                    : selectedSeat.status === 'reserved'
                    ? 'bg-yellow-950/40 text-yellow-400 border border-yellow-900/30'
                    : 'bg-green-950/40 text-green-400 border border-green-900/30'
                } border`}>
                  {selectedSeat.status}
                </span>
              </div>

              {/* Status details */}
              {selectedSeat.status === 'occupied' && selectedStudent ? (
                <div className="space-y-4 text-xs">
                  <div className="space-y-3 border-b border-zinc-900 pb-4">
                    <div className="rounded-xl bg-zinc-900/40 p-3 border border-zinc-850">
                      <span className="text-[9px] uppercase tracking-wider text-zinc-500 block">Assigned Student</span>
                      <strong className="text-white text-sm block mt-0.5">{selectedStudent.name}</strong>
                      <span className="text-[10px] text-zinc-500">ID: {selectedStudent.id}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-xl bg-zinc-900/40 p-2.5 border border-zinc-850">
                        <span className="text-[8px] uppercase tracking-wider text-zinc-500 block">Phone Number</span>
                        <span className="font-semibold text-white block truncate">+91 {selectedStudent.phone}</span>
                      </div>
                      <div className="rounded-xl bg-zinc-900/40 p-2.5 border border-zinc-850">
                        <span className="text-[8px] uppercase tracking-wider text-zinc-500 block">Joining Date</span>
                        <span className="font-semibold text-white block">{selectedStudent.joinDate}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-xl bg-zinc-900/40 p-2.5 border border-zinc-850">
                        <span className="text-[8px] uppercase tracking-wider text-zinc-500 block">Shift Plan</span>
                        <span className="font-semibold text-zinc-300 block truncate">{selectedStudent.membershipPlan.split(' - ')[0]}</span>
                      </div>
                      <div className="rounded-xl bg-zinc-900/40 p-2.5 border border-zinc-850">
                        <span className="text-[8px] uppercase tracking-wider text-zinc-500 block">Fee Status</span>
                        <span className={`font-bold block ${
                          selectedStudent.paymentStatus === 'Paid' ? 'text-green-400' : 'text-red-400 animate-pulse'
                        }`}>{selectedStudent.paymentStatus}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions for occupied seat */}
                  <div className="space-y-2 pt-2">
                    <button
                      onClick={() => { setShowTransfer(true); setShowAssign(false); }}
                      className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 hover:bg-zinc-800/80 py-2.5 text-xs font-bold text-white cursor-pointer"
                    >
                      <ArrowLeftRight className="h-3.5 w-3.5 text-blue-500" />
                      Transfer Seat
                    </button>
                    <button
                      onClick={handleFreeSeat}
                      className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-red-950/40 border border-red-900/40 hover:bg-red-950/60 py-2.5 text-xs font-bold text-red-400 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Free / Release Seat
                    </button>
                  </div>
                </div>
              ) : selectedSeat.status === 'available' ? (
                <div className="space-y-4 text-xs">
                  <div className="rounded-xl bg-zinc-900/40 border border-zinc-850 p-4 text-center text-zinc-400 space-y-1">
                    <span className="block font-bold text-white">Desk Empty</span>
                    <span>No student assigned to this study cabin currently.</span>
                  </div>

                  <button
                    onClick={() => { setShowAssign(true); setShowTransfer(false); }}
                    className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-3 text-xs font-bold text-white hover:bg-blue-500 cursor-pointer"
                  >
                    <UserCheck className="h-4 w-4" />
                    Assign Seat to Student
                  </button>
                </div>
              ) : (
                <div className="space-y-4 text-xs">
                  <div className="rounded-xl bg-zinc-900/40 border border-zinc-850 p-4 text-center text-zinc-400 space-y-1">
                    <span className="block font-bold text-white">Reserved Cabin</span>
                    <span>This desk is reserved for administrative tasks or VIP guests.</span>
                  </div>
                  <button
                    onClick={handleFreeSeat}
                    className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 py-3 text-xs font-bold text-zinc-300 cursor-pointer"
                  >
                    Mark as Available
                  </button>
                </div>
              )}

              {/* Sub-form: Transfer Seat */}
              {showTransfer && (
                <form onSubmit={handleConfirmTransfer} className="pt-4 border-t border-zinc-900 space-y-3 text-xs">
                  <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold block">Transfer to Vacant Seat</span>
                  <div className="flex gap-2">
                    <select
                      value={transferToSeatId}
                      onChange={(e) => setTransferToSeatId(e.target.value)}
                      className="flex-grow rounded-xl border border-zinc-850 bg-zinc-900 px-3 py-2 text-xs text-white"
                      required
                    >
                      <option value="">Select vacant...</option>
                      {vacantSeats.map(s => (
                        <option key={s.id} value={s.id}>{s.label} ({s.zone.split(' ')[0]})</option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      className="rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-500 shrink-0 cursor-pointer"
                    >
                      Confirm
                    </button>
                  </div>
                </form>
              )}

              {/* Sub-form: Assign Seat */}
              {showAssign && (
                <form onSubmit={handleConfirmAssign} className="pt-4 border-t border-zinc-900 space-y-3 text-xs">
                  <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold block">Select Active Student (Waiting List)</span>
                  {waitingStudents.length === 0 ? (
                    <p className="text-[10px] text-zinc-500">No active students on the waiting list currently.</p>
                  ) : (
                    <div className="flex gap-2">
                      <select
                        value={assignStudentId}
                        onChange={(e) => setAssignStudentId(e.target.value)}
                        className="flex-grow rounded-xl border border-zinc-850 bg-zinc-900 px-3 py-2 text-xs text-white"
                        required
                      >
                        <option value="">Select student...</option>
                        {waitingStudents.map(s => (
                          <option key={s.id} value={s.id}>{s.name} ({s.id})</option>
                        ))}
                      </select>
                      <button
                        type="submit"
                        className="rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-500 shrink-0 cursor-pointer"
                      >
                        Assign
                      </button>
                    </div>
                  )}
                </form>
              )}

            </div>
          ) : (
            <div className="glass-card rounded-3xl border border-zinc-800 p-6 text-center text-zinc-500 space-y-2">
              <Info className="h-8 w-8 text-zinc-700 mx-auto" />
              <h3 className="text-sm font-bold text-white">Select a Cabin</h3>
              <p className="text-[10px] leading-normal text-zinc-500">Click on any study desk in the reading hall grid layout to inspect student plan allocations and log status transfers.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
