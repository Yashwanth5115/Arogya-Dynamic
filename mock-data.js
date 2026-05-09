// Mock Data for Arogya-Dynamic

export const patient = {
    id: "ABHA-1234-5678-9012",
    name: "Rajesh Sharma",
    initials: "RS",
    age: 45,
    gender: "Male",
    bloodGroup: "B+",
    phone: "+91 98765 43210",
    allergies: ["Penicillin", "Sulfa drugs"],
    conditions: ["Type 2 Diabetes", "Hypertension"],
    medications: [
        { name: "Metformin", dosage: "500mg", frequency: "Twice daily" },
        { name: "Amlodipine", dosage: "5mg", frequency: "Once daily" }
    ],
    vitals: {
        bp: "142/88",
        heartRate: 82,
        temperature: 99.1,
        spo2: 97,
        weight: 78
    }
};

export const appointment = {
    id: "APT-20260509-001",
    doctor: "Dr. Priya Mehta",
    department: "Cardiology",
    date: "09 May 2026",
    time: "10:30 AM",
    room: "Room 204, Block B",
    type: "Follow-up Consultation",
    token: "C-047",
    status: "Scheduled"
};

export const journeySteps = [
    { id: 1, label: "Check-In", status: "completed", icon: "scan-line" },
    { id: 2, label: "Consultation", status: "active", icon: "stethoscope" },
    { id: 3, label: "Lab Tests", status: "pending", icon: "test-tubes" },
    { id: 4, label: "Pharmacy", status: "pending", icon: "pill" },
    { id: 5, label: "Billing", status: "pending", icon: "credit-card" }
];

export const labReports = [
    { id: "LR-001", test: "Complete Blood Count", date: "08 May 2026", status: "Ready", doctor: "Dr. Mehta" },
    { id: "LR-002", test: "HbA1c", date: "08 May 2026", status: "Ready", doctor: "Dr. Mehta" },
    { id: "LR-003", test: "Lipid Profile", date: "09 May 2026", status: "Processing", doctor: "Dr. Mehta" },
    { id: "LR-004", test: "ECG Report", date: "09 May 2026", status: "Pending", doctor: "Dr. Mehta" }
];

export const prescriptions = [
    { id: "RX-101", date: "01 May 2026", doctor: "Dr. Priya Mehta", items: 3, status: "Active" },
    { id: "RX-098", date: "15 Apr 2026", doctor: "Dr. Anil Kumar", items: 2, status: "Completed" },
    { id: "RX-085", date: "01 Apr 2026", doctor: "Dr. Priya Mehta", items: 4, status: "Completed" }
];

export const visits = [
    { date: "01 May 2026", dept: "Cardiology", doctor: "Dr. Priya Mehta", type: "Follow-up" },
    { date: "15 Apr 2026", dept: "General Medicine", doctor: "Dr. Anil Kumar", type: "Consultation" },
    { date: "01 Apr 2026", dept: "Cardiology", doctor: "Dr. Priya Mehta", type: "Check-up" },
    { date: "10 Mar 2026", dept: "Endocrinology", doctor: "Dr. Sunita Rao", type: "Review" }
];

export const queueData = {
    token: "C-047",
    position: 3,
    estimatedWait: 18,
    doctorStatus: "In Consultation",
    currentToken: "C-044",
    totalInQueue: 12,
    department: "Cardiology"
};

export const departments = {
    clinical: [
        "Emergency (ED/ER)", "Cardiology", "Neurology", "Pediatrics",
        "Obstetrics & Gynecology", "Oncology", "Orthopedics", "General Surgery", "Psychiatry"
    ],
    intensive: [
        "Intensive Care Unit (ICU)", "Neonatal ICU (NICU)", "Operating Theatre (OT)",
        "Coronary Care Unit (CCU)", "Burn Unit"
    ],
    support: [
        "Radiology", "Pathology / Laboratory", "Pharmacy",
        "Medical Records", "Dietary Department", "CSSD"
    ],
    admin: [
        "Administration", "Housekeeping", "Laundry Services", "Security"
    ]
};

export const floorMap = {
    rooms: [
        { id: "er", label: "Emergency", x: 20, y: 20, w: 120, h: 80, type: "clinical" },
        { id: "cardio", label: "Cardiology", x: 160, y: 20, w: 120, h: 80, type: "clinical", active: true },
        { id: "neuro", label: "Neurology", x: 300, y: 20, w: 120, h: 80, type: "clinical" },
        { id: "pedia", label: "Pediatrics", x: 440, y: 20, w: 120, h: 80, type: "clinical" },
        { id: "icu", label: "ICU", x: 20, y: 140, w: 80, h: 80, type: "intensive" },
        { id: "ot", label: "OT", x: 120, y: 140, w: 80, h: 80, type: "intensive" },
        { id: "lab", label: "Lab", x: 220, y: 140, w: 100, h: 80, type: "support" },
        { id: "radiology", label: "Radiology", x: 340, y: 140, w: 100, h: 80, type: "support" },
        { id: "pharmacy", label: "Pharmacy", x: 460, y: 140, w: 100, h: 80, type: "support" },
        { id: "reception", label: "Reception", x: 20, y: 260, w: 140, h: 60, type: "admin" },
        { id: "billing", label: "Billing", x: 180, y: 260, w: 100, h: 60, type: "admin" },
        { id: "records", label: "Records", x: 300, y: 260, w: 100, h: 60, type: "admin" },
        { id: "cafeteria", label: "Cafeteria", x: 420, y: 260, w: 140, h: 60, type: "admin" }
    ],
    pathToCardio: "M 90,290 L 90,180 L 220,180 L 220,60"
};
