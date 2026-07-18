import { Student, Seat, AdmissionRequest, initialStudents, initialSeats, initialAdmissions } from './mockData';
export type { Student, Seat, AdmissionRequest };

const KEYS = {
  STUDENTS: 'adhyayan_students',
  SEATS: 'adhyayan_seats',
  ADMISSIONS: 'adhyayan_admissions',
  COMPLAINTS: 'adhyayan_complaints'
};

export interface Complaint {
  id: string;
  studentName: string;
  subject: string;
  description: string;
  date: string;
  status: 'Open' | 'Resolved';
}

export function initializeStorage() {
  if (typeof window === 'undefined') return;

  if (!localStorage.getItem(KEYS.STUDENTS)) {
    localStorage.setItem(KEYS.STUDENTS, JSON.stringify(initialStudents));
  }
  if (!localStorage.getItem(KEYS.SEATS)) {
    localStorage.setItem(KEYS.SEATS, JSON.stringify(initialSeats));
  }
  if (!localStorage.getItem(KEYS.ADMISSIONS)) {
    localStorage.setItem(KEYS.ADMISSIONS, JSON.stringify(initialAdmissions));
  }
  if (!localStorage.getItem(KEYS.COMPLAINTS)) {
    const dummyComplaints: Complaint[] = [
      {
        id: "COMP-001",
        studentName: "Priya Sharma",
        subject: "Wi-Fi Speed Drop",
        description: "Wi-Fi disconnects frequently in Cabin B during afternoon hours.",
        date: "2026-07-16",
        status: "Open"
      },
      {
        id: "COMP-002",
        studentName: "Abhishek Yadav",
        subject: "A/C cooling is too high",
        description: "A/C temperature in Row A is very low, please adjust to 24°C.",
        date: "2026-07-15",
        status: "Resolved"
      }
    ];
    localStorage.setItem(KEYS.COMPLAINTS, JSON.stringify(dummyComplaints));
  }
}

export function getStudents(): Student[] {
  if (typeof window === 'undefined') return initialStudents;
  initializeStorage();
  const data = localStorage.getItem(KEYS.STUDENTS);
  return data ? JSON.parse(data) : initialStudents;
}

export function saveStudents(students: Student[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.STUDENTS, JSON.stringify(students));
}

export function getSeats(): Seat[] {
  if (typeof window === 'undefined') return initialSeats;
  initializeStorage();
  const data = localStorage.getItem(KEYS.SEATS);
  return data ? JSON.parse(data) : initialSeats;
}

export function saveSeats(seats: Seat[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.SEATS, JSON.stringify(seats));
}

export function getAdmissions(): AdmissionRequest[] {
  if (typeof window === 'undefined') return initialAdmissions;
  initializeStorage();
  const data = localStorage.getItem(KEYS.ADMISSIONS);
  return data ? JSON.parse(data) : initialAdmissions;
}

export function saveAdmissions(admissions: AdmissionRequest[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.ADMISSIONS, JSON.stringify(admissions));
}

export function getComplaints(): Complaint[] {
  if (typeof window === 'undefined') return [];
  initializeStorage();
  const data = localStorage.getItem(KEYS.COMPLAINTS);
  return data ? JSON.parse(data) : [];
}

export function saveComplaints(complaints: Complaint[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.COMPLAINTS, JSON.stringify(complaints));
}

// Helper CRUD actions
export function addStudent(studentData: Omit<Student, 'id' | 'joinDate' | 'status' | 'attendanceSummary'>): Student {
  const students = getStudents();
  const newId = `AD-2026-${String(students.length + 1).padStart(3, '0')}`;
  const newStudent: Student = {
    ...studentData,
    id: newId,
    joinDate: new Date().toISOString().split('T')[0],
    status: 'Active',
    attendanceSummary: { present: 0, total: 0, percentage: 100 }
  };
  
  students.push(newStudent);
  saveStudents(students);

  // If a seat is specified, mark it as occupied
  if (studentData.seatNumber) {
    assignSeatToStudent(studentData.seatNumber, newId);
  }

  return newStudent;
}

export function updateStudent(id: string, updatedFields: Partial<Student>) {
  const students = getStudents();
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    const oldSeat = students[index].seatNumber;
    students[index] = { ...students[index], ...updatedFields };
    saveStudents(students);

    // Sync seat assignments
    if (updatedFields.seatNumber !== undefined && updatedFields.seatNumber !== oldSeat) {
      if (oldSeat) freeSeat(oldSeat);
      if (updatedFields.seatNumber) assignSeatToStudent(updatedFields.seatNumber, id);
    }
  }
}

export function deleteStudent(id: string) {
  const students = getStudents();
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    const seatNumber = students[index].seatNumber;
    students.splice(index, 1);
    saveStudents(students);
    if (seatNumber) {
      freeSeat(seatNumber);
    }
  }
}

export function assignSeatToStudent(seatId: string, studentId: string) {
  const seats = getSeats();
  const seatIndex = seats.findIndex(s => s.id === seatId);
  if (seatIndex !== -1) {
    seats[seatIndex].status = 'occupied';
    seats[seatIndex].studentId = studentId;
    saveSeats(seats);

    // Update student object as well
    const students = getStudents();
    const studentIndex = students.findIndex(s => s.id === studentId);
    if (studentIndex !== -1) {
      students[studentIndex].seatNumber = seatId;
      saveStudents(students);
    }
  }
}

export function freeSeat(seatId: string) {
  const seats = getSeats();
  const seatIndex = seats.findIndex(s => s.id === seatId);
  if (seatIndex !== -1) {
    const studentId = seats[seatIndex].studentId;
    seats[seatIndex].status = 'available';
    seats[seatIndex].studentId = null;
    saveSeats(seats);

    if (studentId) {
      const students = getStudents();
      const studentIndex = students.findIndex(s => s.id === studentId);
      if (studentIndex !== -1) {
        students[studentIndex].seatNumber = null;
        saveStudents(students);
      }
    }
  }
}

export function transferSeat(oldSeatId: string, newSeatId: string, studentId: string) {
  freeSeat(oldSeatId);
  assignSeatToStudent(newSeatId, studentId);
}

export function addPayment(studentId: string, amount: number, method: 'UPI' | 'Cash') {
  const students = getStudents();
  const studentIndex = students.findIndex(s => s.id === studentId);
  if (studentIndex !== -1) {
    const today = new Date().toISOString().split('T')[0];
    
    // Set next due date 1 month from now
    const nextDue = new Date();
    nextDue.setMonth(nextDue.getMonth() + 1);
    const nextDueDateStr = nextDue.toISOString().split('T')[0];

    students[studentIndex].paymentStatus = 'Paid';
    students[studentIndex].lastPaidDate = today;
    students[studentIndex].nextDueDate = nextDueDateStr;
    students[studentIndex].paymentMethod = method;
    students[studentIndex].receiptStatus = 'Generated';
    
    saveStudents(students);
  }
}

export function approveAdmissionRequest(reqId: string, seatId: string | null): Student | null {
  const admissions = getAdmissions();
  const reqIndex = admissions.findIndex(r => r.id === reqId);
  if (reqIndex === -1) return null;

  const request = admissions[reqIndex];
  request.status = 'Approved';
  saveAdmissions(admissions);

  // Parse preferred shift to membership plan
  // e.g. "12 Hours (Daily) - AC Cabin"
  const plan = request.preferredShift.includes("AC") ? "12 Hours (Daily) - AC Cabin" : "12 Hours (Daily) - Study Zone";

  // Create student
  const today = new Date().toISOString().split('T')[0];
  const nextDue = new Date();
  nextDue.setMonth(nextDue.getMonth() + 1);

  const student = addStudent({
    name: request.name,
    fatherName: "Guardian / Father",
    phone: request.phone,
    emergencyContact: request.phone,
    address: "Harpal, Uttar Pradesh",
    seatNumber: seatId,
    membershipPlan: plan,
    lastPaidDate: today,
    nextDueDate: nextDue.toISOString().split('T')[0],
    paymentStatus: 'Paid',
    paymentMethod: 'UPI',
    receiptStatus: 'Generated'
  });

  return student;
}

export function rejectAdmissionRequest(reqId: string) {
  const admissions = getAdmissions();
  const reqIndex = admissions.findIndex(r => r.id === reqId);
  if (reqIndex !== -1) {
    admissions[reqIndex].status = 'Rejected';
    saveAdmissions(admissions);
  }
}

export function addComplaint(studentName: string, subject: string, description: string) {
  const complaints = getComplaints();
  const id = `COMP-${String(complaints.length + 1).padStart(3, '0')}`;
  const newComplaint: Complaint = {
    id,
    studentName,
    subject,
    description,
    date: new Date().toISOString().split('T')[0],
    status: 'Open'
  };
  complaints.push(newComplaint);
  saveComplaints(complaints);
  return newComplaint;
}

export function resolveComplaint(id: string) {
  const complaints = getComplaints();
  const index = complaints.findIndex(c => c.id === id);
  if (index !== -1) {
    complaints[index].status = 'Resolved';
    saveComplaints(complaints);
  }
}
