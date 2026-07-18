export interface Student {
  id: string;
  name: string;
  fatherName: string;
  phone: string;
  emergencyContact: string;
  address: string;
  seatNumber: string | null;
  membershipPlan: string;
  joinDate: string;
  lastPaidDate: string;
  nextDueDate: string;
  paymentStatus: 'Paid' | 'Pending' | 'Late';
  paymentMethod: 'UPI' | 'Cash';
  receiptStatus: 'Generated' | 'Pending';
  status: 'Active' | 'Suspended';
  attendanceSummary: {
    present: number;
    total: number;
    percentage: number;
  };
}

export interface Seat {
  id: string;
  label: string;
  row: string;
  zone: 'AC Separate Cabin' | 'Self Study Zone' | 'Silent Reading Hall';
  status: 'available' | 'occupied' | 'reserved';
  studentId: string | null;
}

export interface AdmissionRequest {
  id: string;
  name: string;
  phone: string;
  preferredShift: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  requestDate: string;
}

export interface LibraryEvent {
  id: string;
  title: string;
  date: string;
  description: string;
  category: 'Educational' | 'Motivational' | 'Inauguration' | 'Achievement';
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'Admission' | 'Fees' | 'Rules' | 'Timings';
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  reviewText: string;
  date: string;
  location: string;
}

export const initialStudents: Student[] = [
  {
    id: "AD-2026-001",
    name: "Abhishek Yadav",
    fatherName: "Ram Prakash Yadav",
    phone: "9876543210",
    emergencyContact: "9876543211",
    address: "Civil Lines, Harpal, Uttar Pradesh",
    seatNumber: "A-3",
    membershipPlan: "12 Hours (Daily) - AC Cabin",
    joinDate: "2026-02-10",
    lastPaidDate: "2026-07-10",
    nextDueDate: "2026-08-10",
    paymentStatus: "Paid",
    paymentMethod: "UPI",
    receiptStatus: "Generated",
    status: "Active",
    attendanceSummary: { present: 26, total: 30, percentage: 86.6 }
  },
  {
    id: "AD-2026-002",
    name: "Saurabh Mishra",
    fatherName: "Krishna Kant Mishra",
    phone: "9123456789",
    emergencyContact: "9123456780",
    address: "Near Bus Stand, Harpal, Uttar Pradesh",
    seatNumber: "A-5",
    membershipPlan: "24 Hours (Daily) - AC Cabin",
    joinDate: "2026-01-15",
    lastPaidDate: "2026-07-14",
    nextDueDate: "2026-08-14",
    paymentStatus: "Paid",
    paymentMethod: "UPI",
    receiptStatus: "Generated",
    status: "Active",
    attendanceSummary: { present: 28, total: 30, percentage: 93.3 }
  },
  {
    id: "AD-2026-003",
    name: "Priya Sharma",
    fatherName: "Devendra Sharma",
    phone: "9988776655",
    emergencyContact: "9988776654",
    address: "Islamnagar Road, Harpal, Uttar Pradesh",
    seatNumber: "B-2",
    membershipPlan: "6 Hours (Daily) - Study Zone",
    joinDate: "2026-03-01",
    lastPaidDate: "2026-06-01",
    nextDueDate: "2026-07-01",
    paymentStatus: "Late",
    paymentMethod: "Cash",
    receiptStatus: "Pending",
    status: "Active",
    attendanceSummary: { present: 18, total: 30, percentage: 60.0 }
  },
  {
    id: "AD-2026-004",
    name: "Amit Singh",
    fatherName: "Vijay Pratap Singh",
    phone: "9450123456",
    emergencyContact: "9450123457",
    address: "Station Road, Harpal, UP",
    seatNumber: "C-1",
    membershipPlan: "12 Hours (Daily) - Study Zone",
    joinDate: "2025-10-10",
    lastPaidDate: "2026-07-08",
    nextDueDate: "2026-08-08",
    paymentStatus: "Paid",
    paymentMethod: "UPI",
    receiptStatus: "Generated",
    status: "Active",
    attendanceSummary: { present: 25, total: 30, percentage: 83.3 }
  },
  {
    id: "AD-2026-005",
    name: "Vikram Pratap",
    fatherName: "Satya Pal Singh",
    phone: "9876098760",
    emergencyContact: "9876098761",
    address: "Galla Mandi, Harpal, UP",
    seatNumber: "D-4",
    membershipPlan: "12 Hours (Daily) - AC Cabin",
    joinDate: "2026-05-12",
    lastPaidDate: "2026-06-12",
    nextDueDate: "2026-07-12",
    paymentStatus: "Pending",
    paymentMethod: "Cash",
    receiptStatus: "Pending",
    status: "Active",
    attendanceSummary: { present: 22, total: 30, percentage: 73.3 }
  },
  {
    id: "AD-2026-006",
    name: "Neha Gupta",
    fatherName: "Sanjay Gupta",
    phone: "9192939495",
    emergencyContact: "9192939496",
    address: "Islamnagar, Harpal, UP",
    seatNumber: null,
    membershipPlan: "6 Hours (Daily) - Study Zone",
    joinDate: "2026-06-15",
    lastPaidDate: "2026-06-15",
    nextDueDate: "2026-07-15",
    paymentStatus: "Pending",
    paymentMethod: "UPI",
    receiptStatus: "Generated",
    status: "Suspended",
    attendanceSummary: { present: 0, total: 30, percentage: 0.0 }
  },
  {
    id: "AD-2026-007",
    name: "Rishi Raj",
    fatherName: "Bhupendra Raj",
    phone: "9565758595",
    emergencyContact: "9565758596",
    address: "Subhash Nagar, Harpal, UP",
    seatNumber: "B-5",
    membershipPlan: "24 Hours (Daily) - AC Cabin",
    joinDate: "2026-04-01",
    lastPaidDate: "2026-07-01",
    nextDueDate: "2026-08-01",
    paymentStatus: "Paid",
    paymentMethod: "UPI",
    receiptStatus: "Generated",
    status: "Active",
    attendanceSummary: { present: 29, total: 30, percentage: 96.6 }
  }
];

// 80 Seats layout:
// Rows A, B, C, D, E, F
// Zone assignment:
// Row A, B: AC Separate Cabin (premium seats)
// Row C, D: Self Study Zone (general reading zone)
// Row E, F: Silent Reading Hall (private individual desks)
export const initialSeats: Seat[] = (() => {
  const seats: Seat[] = [];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
  const seatsPerRow = 14; // 14 seats per row = 84 total (we will cap or use 80)
  
  let totalCount = 0;
  rows.forEach((row) => {
    let zone: 'AC Separate Cabin' | 'Self Study Zone' | 'Silent Reading Hall' = 'Self Study Zone';
    if (row === 'A' || row === 'B') {
      zone = 'AC Separate Cabin';
    } else if (row === 'C' || row === 'D') {
      zone = 'Self Study Zone';
    } else {
      zone = 'Silent Reading Hall';
    }

    for (let s = 1; s <= seatsPerRow; s++) {
      totalCount++;
      if (totalCount > 80) break; // cap at exactly 80 seats

      const seatId = `${row}-${s}`;
      
      // Map some mock occupied and reserved seats to align with our student base
      let status: 'available' | 'occupied' | 'reserved' = 'available';
      let studentId: string | null = null;

      if (seatId === 'A-3') {
        status = 'occupied';
        studentId = 'AD-2026-001'; // Abhishek Yadav
      } else if (seatId === 'A-5') {
        status = 'occupied';
        studentId = 'AD-2026-002'; // Saurabh Mishra
      } else if (seatId === 'B-2') {
        status = 'occupied';
        studentId = 'AD-2026-003'; // Priya Sharma
      } else if (seatId === 'C-1') {
        status = 'occupied';
        studentId = 'AD-2026-004'; // Amit Singh
      } else if (seatId === 'D-4') {
        status = 'occupied';
        studentId = 'AD-2026-005'; // Vikram Pratap
      } else if (seatId === 'B-5') {
        status = 'occupied';
        studentId = 'AD-2026-007'; // Rishi Raj
      } else if (seatId === 'A-1' || seatId === 'C-5' || seatId === 'E-2') {
        status = 'reserved'; // reserved seats
      } else if (Math.random() < 0.25) {
        // Randomly set some others as occupied to make the seating look realistic
        status = 'occupied';
      }

      seats.push({
        id: seatId,
        label: `${row}-${s}`,
        row,
        zone,
        status,
        studentId
      });
    }
  });

  return seats;
})();

export const initialAdmissions: AdmissionRequest[] = [
  {
    id: "REQ-001",
    name: "Sandesh Kori",
    phone: "8877665544",
    preferredShift: "6 Hours (Evening) - Study Zone",
    status: "Pending",
    requestDate: "2026-07-17"
  },
  {
    id: "REQ-002",
    name: "Anjali Agrawal",
    phone: "7788990011",
    preferredShift: "12 Hours (Daily) - AC Cabin",
    status: "Pending",
    requestDate: "2026-07-18"
  },
  {
    id: "REQ-003",
    name: "Rahul Verma",
    phone: "9900112233",
    preferredShift: "24 Hours (Daily) - AC Cabin",
    status: "Approved",
    requestDate: "2026-07-15"
  },
  {
    id: "REQ-004",
    name: "Deepak Saini",
    phone: "9675645342",
    preferredShift: "12 Hours (Daily) - Study Zone",
    status: "Rejected",
    requestDate: "2026-07-14"
  }
];

export const reviews: ReviewItem[] = [
  {
    id: "1",
    name: "Mayank Bundela",
    rating: 5,
    reviewText: "Best study library in Harpal. Silent environment, high-speed Wi-Fi, and very comfortable seating arrangement. Perfect place for UPSC and SSC preparation.",
    date: "2 months ago",
    location: "Harpal"
  },
  {
    id: "2",
    name: "Shalini Rajput",
    rating: 5,
    reviewText: "The separate cabins and continuous power backup make Adhyayan Library stand out. The pricing is very reasonable, and owner Harpal ji is very cooperative.",
    date: "1 month ago",
    location: "Near Bus Stand, Harpal"
  },
  {
    id: "3",
    name: "Deepak Pathak",
    rating: 4,
    reviewText: "Excellent RO water facility, clean washrooms, and proper ventilation. Highly recommended for students who want a peaceful study atmosphere for long hours.",
    date: "3 weeks ago",
    location: "Harpal"
  },
  {
    id: "4",
    name: "Rajesh Sahu",
    rating: 5,
    reviewText: "I am studying here for 12 hours daily. Very secure with CCTV and parking. The environment is extremely quiet and the cabin lights are eye-friendly.",
    date: "1 week ago",
    location: "Harpal"
  }
];

export const faqItems: FAQItem[] = [
  {
    question: "What are the timings of Adhyayan Library?",
    answer: "The library is open 24 hours a day, 365 days a year, allowing students to select shifts that best suit their schedule.",
    category: "Timings"
  },
  {
    question: "How does the admission process work?",
    answer: "You can submit an online admission request or visit the library near the Bus Stand. Select your shift (6 hours, 12 hours, or 24 hours), check seat availability, submit your government ID proof, and secure your seat.",
    category: "Admission"
  },
  {
    question: "What are the monthly fees for different plans?",
    answer: "Our fees are highly affordable and depend on the plan: 6 Hours (Daily) is ₹600, 12 Hours (Daily) is ₹1,000, and 24 Hours (Daily) is ₹1,800. AC Separate Cabin premium seats have a slight premium.",
    category: "Fees"
  },
  {
    question: "Can I transfer my seat to someone else or change my seat?",
    answer: "Yes, seat transfer requests can be processed by the owner dynamically through the dashboard if another seat is vacant.",
    category: "Rules"
  },
  {
    question: "What is the library's policy on discipline and silence?",
    answer: "We maintain a strict zero-tolerance policy towards noise and group discussions in the study hall. Heavy penalties or membership suspension apply for repeated rules violation.",
    category: "Rules"
  },
  {
    question: "Is there a refund policy?",
    answer: "Fees paid for the monthly subscription are non-refundable, but memberships can be suspended for a few days under emergency circumstances by informing the owner in advance.",
    category: "Fees"
  }
];

export const events: LibraryEvent[] = [
  {
    id: "ev-1",
    title: "Official Grand Inauguration",
    date: "October 15, 2025",
    description: "The grand opening ceremony of Adhyayan Library attended by local dignitaries, students, and well-wishers, celebrating the launch of Harpal's premier study resource.",
    category: "Inauguration",
    image: "/images/inauguration_1.png"
  },
  {
    id: "ev-2",
    title: "Weekly Motivational & Strategy Session",
    date: "Every Sunday",
    description: "Invited lectures by successful government officers, teachers, and seniors sharing strategies for competitive exams like UPSC, SSC, Bank, and Railway.",
    category: "Motivational",
    image: "/images/students.png"
  },
  {
    id: "ev-3",
    title: "Group Career Counseling Seminar",
    date: "December 5, 2025",
    description: "A free counselor-led guidance workshop helping high school and college students map their career goals and choose correct study resources.",
    category: "Educational",
    image: "/images/inauguration_2.png"
  }
];

export const timelineEvents = [
  {
    year: "Oct 2025",
    title: "The Vision & Foundation",
    description: "Owner Harpal established Adhyayan Library with a single reading room and 30 study seats to solve the self-study spacing crisis in Harpal, UP."
  },
  {
    year: "Dec 2025",
    title: "A/C Separate Cabin Launch",
    description: "Upgraded facility with individual partitions, separate lighting, ergonomic chairs, and dedicated high-speed Wi-Fi Routers."
  },
  {
    year: "Mar 2026",
    title: "Digital Platform Rollout",
    description: "Launched the web management console to digitize fee records, admissions, seat allocation, and complaint tracking client-side."
  },
  {
    year: "Jul 2026",
    title: "Exemplary 4.6★ Community",
    description: "Currently serving over 150+ active students with a 24x7 silent ecosystem, strict discipline, and high success rates in local entrance exams."
  }
];
