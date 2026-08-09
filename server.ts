import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // In-memory data store with file persistence option for simplicity
  const DATA_FILE = path.join(process.cwd(), 'database', 'app_data.json');

  let dbData: any = {
    config: {
      appName: 'INNOTECH REPETITION CENTER',
      shortName: 'ITECHS REPCEN',
      slogan: 'Learn Better. Manage Smarter. Grow Together.',
      version: '1.0.0',
      defaultLanguage: 'en',
      supportedLanguages: ['en', 'fr'],
      currency: 'XAF',
      currencySymbol: 'FCFA',
      timezone: 'Africa/Douala',
      contactEmail: 'contact@innotech-repetition.com',
      contactPhone: '+237 670 000 111 / +237 690 000 222',
      address: 'Innotech Building, Tech Quarter, Douala / Yaoundé',
      maintenanceMode: false,
      pwaEnabled: true,
      offlineModeEnabled: true,
    },
    requests: [
      {
        id: 'REQ-2026-001',
        repetitionType: 'Physical',
        service: 'Home Repetition',
        category: 'Secondary',
        type: 'Individual',
        subjects: ['Mathematics', 'Physics-Chemistry'],
        learnerInfo: {
          fullName: 'Marc Dupont',
          academicLevel: 'Form 4 / 3ème',
          schoolName: 'Lycée Bilingual Douala',
          medicalNotes: 'Asthma (Inhaler in backpack)',
          specialNeeds: 'None'
        },
        preferredSchedule: {
          days: ['Monday', 'Wednesday', 'Friday'],
          timeSlot: '16:00 - 18:00',
          frequency: '3 sessions/week',
          duration: '2 hours/session'
        },
        locationMode: {
          mode: 'Physical',
          address: 'Rue des Palmiers, Bonapriso',
          quarter: 'Bonapriso',
          centerBranch: 'Douala Akwa Main Branch'
        },
        parentContact: {
          fullName: 'Jean Dupont',
          phone: '+237 670 112 233',
          whatsapp: '+237 670 112 233',
          email: 'j.dupont@example.com',
          address: 'Rue des Palmiers, Bonapriso, Douala'
        },
        message: 'Needs focused preparation for GCE O-Level / BEPC exam in Math quadratic equations.',
        status: 'Accepted',
        createdAt: '2026-08-05T10:30:00Z',
        reviewNotes: 'Accepted by Pedagogical Director. Matched with Prof. Emmanuel Nsangou.'
      },
      {
        id: 'REQ-2026-002',
        repetitionType: 'Online',
        service: 'Interactive Digital E-Repetition',
        category: 'Secondary',
        type: 'Small Group',
        subjects: ['French Language', 'Mathematics'],
        learnerInfo: {
          fullName: 'Sophie Dupont',
          academicLevel: 'Form 1 / 6ème',
          schoolName: 'College Libermann',
          medicalNotes: 'None',
          specialNeeds: 'None'
        },
        preferredSchedule: {
          days: ['Tuesday', 'Thursday'],
          timeSlot: '17:00 - 19:00',
          frequency: '2 sessions/week',
          duration: '2 hours/session'
        },
        locationMode: {
          mode: 'Online',
          centerBranch: 'Online Virtual Room 1'
        },
        parentContact: {
          fullName: 'Jean Dupont',
          phone: '+237 670 112 233',
          whatsapp: '+237 670 112 233',
          email: 'j.dupont@example.com'
        },
        message: 'Wants to improve French grammar and dictation skills.',
        status: 'Scheduled',
        createdAt: '2026-08-06T14:15:00Z',
        reviewNotes: 'Assigned to Group P-01 with Mme. Beatrice Mbarga.'
      },
      {
        id: 'REQ-2026-003',
        repetitionType: 'Physical',
        service: 'Exam Prep Bootcamp',
        category: 'University',
        type: 'Individual',
        subjects: ['Advanced Calculus', 'Physics Mechanics'],
        learnerInfo: {
          fullName: 'Alain Ndongo',
          academicLevel: 'Polytech Entrance Candidate',
          schoolName: 'University of Douala',
          medicalNotes: 'None'
        },
        preferredSchedule: {
          days: ['Saturday', 'Sunday'],
          timeSlot: '09:00 - 12:00',
          frequency: '2 sessions/week',
          duration: '3 hours/session'
        },
        locationMode: {
          mode: 'Physical',
          address: 'Bastos, Yaoundé',
          centerBranch: 'Yaoundé Bastos Regional Branch'
        },
        parentContact: {
          fullName: 'Paul Ndongo',
          phone: '+237 699 887 766',
          email: 'p.ndongo@example.com'
        },
        message: 'Intensive prep for Polytech competitive entrance exams.',
        status: 'Under Review',
        createdAt: '2026-08-07T09:00:00Z'
      }
    ],
    repetitions: [
      {
        id: 'REP-2026-001',
        repetitionCode: 'REP-2026-001',
        center: 'Douala Akwa Main Branch',
        parent: {
          id: 901,
          name: 'Jean Dupont',
          phone: '+237 670 112 233',
          email: 'j.dupont@example.com'
        },
        learner: {
          id: 1,
          name: 'Marc Dupont',
          classLevel: 'Form 4 / 3ème'
        },
        service: 'Home Repetition',
        subjects: ['Mathematics', 'Physics-Chemistry'],
        tutor: {
          id: 101,
          name: 'Prof. Emmanuel Nsangou'
        },
        mode: 'Physical',
        location: 'Rue des Palmiers, Bonapriso, Douala',
        startDate: '2026-08-01',
        endDate: '2026-11-30',
        status: 'active',
        schedule: {
          days: ['Monday', 'Wednesday', 'Friday'],
          startTime: '16:00',
          endTime: '18:00',
          frequency: '3 sessions per week',
          sessionDuration: '2 Hours',
          recurrence: 'Weekly'
        },
        finance: {
          package: 'Standard Secondary STEM',
          price: 75000,
          discount: 5000,
          amountPaid: 70000,
          amountDue: 0,
          paymentDeadline: '2026-08-05',
          paymentStatus: 'Paid'
        },
        progress: {
          sessionCount: 12,
          completedSessions: 8,
          cancelledSessions: 0,
          attendanceRate: '100%',
          notes: 'Marc is grasping quadratic factoring quickly.',
          observations: 'Excellent focus during 2-hour problem-solving drills.'
        }
      }
    ],
    groups: [
      {
        id: 'GRP-01',
        groupCode: 'P-01',
        name: 'Primary Excellence Group 1',
        category: 'Primary',
        academicLevel: 'Form 1 / 6ème',
        service: 'Small Group Repetition',
        center: 'Douala Akwa Main Branch',
        room: 'Room 101',
        capacity: 6,
        tutorId: 102,
        tutorName: 'Mme. Beatrice Mbarga',
        timetable: {
          days: ['Tuesday', 'Thursday'],
          timeSlot: '17:00 - 19:00'
        },
        deliveryMode: 'Physical',
        learners: [
          {
            learnerCode: 'LRN-2026-002',
            learnerName: 'Sophie Dupont',
            classLevel: 'Form 1 / 6ème',
            parentName: 'Jean Dupont',
            parentPhone: '+237 670 112 233',
            parentId: 901
          }
        ],
        attendanceRate: 98,
        performanceScore: '17.5 / 20',
        status: 'Active'
      },
      {
        id: 'GRP-02',
        groupCode: 'P-02',
        name: 'Primary STEM Drill 2',
        category: 'Primary',
        academicLevel: 'CM2 / Class 6',
        service: 'Small Group Repetition',
        center: 'Yaoundé Bastos Branch',
        room: 'Room 102',
        capacity: 6,
        tutorId: 103,
        tutorName: 'Mr. Pierre Tchinda',
        timetable: {
          days: ['Wednesday', 'Friday'],
          timeSlot: '15:00 - 17:00'
        },
        deliveryMode: 'Physical',
        learners: [],
        attendanceRate: 95,
        performanceScore: '16.0 / 20',
        status: 'Active'
      },
      {
        id: 'GRP-03',
        groupCode: 'S-01',
        name: 'Secondary GCE O-Level / BEPC STEM',
        category: 'Secondary',
        academicLevel: 'Form 4 / 3ème',
        service: 'Exam Prep Bootcamp',
        center: 'Douala Akwa Main Branch',
        room: 'Room 204',
        capacity: 8,
        tutorId: 101,
        tutorName: 'Prof. Emmanuel Nsangou',
        timetable: {
          days: ['Monday', 'Wednesday', 'Friday'],
          timeSlot: '16:00 - 18:00'
        },
        deliveryMode: 'Physical',
        learners: [
          {
            learnerCode: 'LRN-2026-001',
            learnerName: 'Marc Dupont',
            classLevel: 'Form 4 / 3ème',
            parentName: 'Jean Dupont',
            parentPhone: '+237 670 112 233',
            parentId: 901
          }
        ],
        attendanceRate: 96,
        performanceScore: '16.8 / 20',
        status: 'Active'
      },
      {
        id: 'GRP-04',
        groupCode: 'S-02',
        name: 'Secondary Literature & French 3ème',
        category: 'Secondary',
        academicLevel: 'Form 3 / 4ème',
        service: 'Small Group Repetition',
        center: 'Douala Akwa Main Branch',
        room: 'Room 205',
        capacity: 8,
        tutorId: 102,
        tutorName: 'Mme. Clarisse Mfoumou',
        timetable: {
          days: ['Tuesday', 'Thursday'],
          timeSlot: '16:00 - 18:00'
        },
        deliveryMode: 'Physical',
        learners: [],
        attendanceRate: 92,
        performanceScore: '15.2 / 20',
        status: 'Active'
      },
      {
        id: 'GRP-05',
        groupCode: 'U-01',
        name: 'University & Polytech Entrance Group',
        category: 'University',
        academicLevel: 'Polytech / ENAM Prep',
        service: 'Competitive Exam Drill',
        center: 'Online Virtual Branch',
        room: 'Virtual Room 1',
        capacity: 10,
        tutorId: 104,
        tutorName: 'Dr. Martial Kengne',
        timetable: {
          days: ['Saturday', 'Sunday'],
          timeSlot: '09:00 - 12:00'
        },
        deliveryMode: 'Online',
        learners: [],
        attendanceRate: 99,
        performanceScore: '18.1 / 20',
        status: 'Active'
      },
      {
        id: 'GRP-06',
        groupCode: 'W-01',
        name: 'Executive Bilingual Coaching W-01',
        category: 'Workers',
        academicLevel: 'Adult Professional',
        service: 'Executive Coaching',
        center: 'Online Virtual Branch',
        room: 'Virtual Room 2',
        capacity: 5,
        tutorId: 105,
        tutorName: 'Mr. David Smith',
        timetable: {
          days: ['Tuesday', 'Thursday'],
          timeSlot: '18:30 - 20:30'
        },
        deliveryMode: 'Online',
        learners: [],
        attendanceRate: 94,
        performanceScore: '16.9 / 20',
        status: 'Active'
      },
      {
        id: 'GRP-07',
        groupCode: 'Evening',
        name: 'Evening General Repetition Batch',
        category: 'Secondary',
        academicLevel: 'General Secondary',
        service: 'Evening Homework Club',
        center: 'Douala Akwa Main Branch',
        room: 'Room 201',
        capacity: 12,
        tutorId: 101,
        tutorName: 'Prof. Emmanuel Nsangou',
        timetable: {
          days: ['Monday', 'Wednesday', 'Friday'],
          timeSlot: '18:00 - 20:00'
        },
        deliveryMode: 'Physical',
        learners: [],
        attendanceRate: 90,
        performanceScore: '15.0 / 20',
        status: 'Active'
      },
      {
        id: 'GRP-08',
        groupCode: 'Weekend',
        name: 'Weekend Intensive Exam Drill',
        category: 'Secondary',
        academicLevel: 'Terminal / Upper Sixth',
        service: 'Weekend Prep',
        center: 'Douala Akwa Main Branch',
        room: 'Room 202',
        capacity: 15,
        tutorId: 104,
        tutorName: 'Dr. Martial Kengne',
        timetable: {
          days: ['Saturday', 'Sunday'],
          timeSlot: '13:00 - 16:00'
        },
        deliveryMode: 'Physical',
        learners: [],
        attendanceRate: 97,
        performanceScore: '17.2 / 20',
        status: 'Active'
      },
      {
        id: 'GRP-09',
        groupCode: 'Holiday',
        name: 'Holiday Refresher Workshop',
        category: 'Secondary',
        academicLevel: 'All Secondary Levels',
        service: 'Holiday Bootcamp',
        center: 'Yaoundé Bastos Branch',
        room: 'Room 103',
        capacity: 20,
        tutorId: 103,
        tutorName: 'Mr. Pierre Tchinda',
        timetable: {
          days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          timeSlot: '09:00 - 12:00'
        },
        deliveryMode: 'Physical',
        learners: [],
        attendanceRate: 95,
        performanceScore: '16.5 / 20',
        status: 'Active'
      },
      {
        id: 'GRP-10',
        groupCode: 'Online Morning',
        name: 'Online Morning Session',
        category: 'Primary',
        academicLevel: 'Primary 4 - 6',
        service: 'Online Small Group',
        center: 'Online Virtual Branch',
        room: 'Virtual Room 3',
        capacity: 8,
        tutorId: 102,
        tutorName: 'Mme. Beatrice Mbarga',
        timetable: {
          days: ['Monday', 'Wednesday'],
          timeSlot: '10:00 - 12:00'
        },
        deliveryMode: 'Online',
        learners: [],
        attendanceRate: 93,
        performanceScore: '15.9 / 20',
        status: 'Active'
      },
      {
        id: 'GRP-11',
        groupCode: 'Online Night',
        name: 'Online Night Intensive',
        category: 'Secondary',
        academicLevel: 'Form 5 / Terminale',
        service: 'Online Night Tutoring',
        center: 'Online Virtual Branch',
        room: 'Virtual Room 4',
        capacity: 8,
        tutorId: 101,
        tutorName: 'Prof. Emmanuel Nsangou',
        timetable: {
          days: ['Monday', 'Wednesday', 'Friday'],
          timeSlot: '20:00 - 22:00'
        },
        deliveryMode: 'Online',
        learners: [],
        attendanceRate: 96,
        performanceScore: '17.0 / 20',
        status: 'Active'
      }
    ],
    contacts: [],
    sessions: [
      {
        id: 'SES-2026-001',
        date: '2026-08-08',
        startTime: '16:00',
        endTime: '18:00',
        learner: { id: 1, name: 'Marc Dupont', code: 'LRN-2026-001', classLevel: 'Form 4 / 3ème' },
        subject: 'Mathematics',
        tutor: { id: 101, name: 'Prof. Emmanuel Nsangou' },
        mode: 'Physical',
        location: 'Rue des Palmiers, Bonapriso / Room 204',
        attendance: 'Present',
        topic: 'Quadratic Equations & Discriminant Delta Formulas',
        notes: 'Marc solved 5 complex quadratic factorization exercises independently.',
        homework: 'Worksheet #4 Problems 1 to 8 for Monday',
        documents: [
          { id: 'DOC-1', name: 'Quadratic_Formula_Summary.pdf', url: '#', uploadedAt: '2026-08-08' }
        ],
        paymentStatus: 'Paid',
        groupCode: 'S-01',
        repetitionCode: 'REP-2026-001'
      },
      {
        id: 'SES-2026-002',
        date: '2026-08-08',
        startTime: '18:00',
        endTime: '20:00',
        learner: { id: 2, name: 'Sophie Dupont', code: 'LRN-2026-002', classLevel: 'Form 1 / 6ème' },
        subject: 'French Language',
        tutor: { id: 102, name: 'Mme. Beatrice Mbarga' },
        mode: 'Physical',
        location: 'Room 101',
        attendance: 'Present',
        topic: 'Dictée dirigée et Accord du Participe Passé',
        notes: 'Sophie scored 18/20 in dictation with excellent spelling accuracy.',
        homework: 'Revise 10 irregular verbs in Passé Simple',
        documents: [],
        paymentStatus: 'Paid',
        groupCode: 'P-01'
      },
      {
        id: 'SES-2026-003',
        date: '2026-08-09',
        startTime: '16:00',
        endTime: '18:00',
        learner: { id: 1, name: 'Marc Dupont', code: 'LRN-2026-001', classLevel: 'Form 4 / 3ème' },
        subject: 'Physics-Chemistry',
        tutor: { id: 101, name: 'Prof. Emmanuel Nsangou' },
        mode: 'Physical',
        location: 'Room 204',
        attendance: 'Present',
        topic: 'Newton\'s Laws of Motion & Friction Vectors',
        notes: 'Upcoming session on Sunday afternoon.',
        homework: 'Physics Textbook Page 52 Exercises 1 to 5',
        documents: [],
        paymentStatus: 'Paid',
        groupCode: 'S-01',
        repetitionCode: 'REP-2026-001'
      },
      {
        id: 'SES-2026-004',
        date: '2026-08-05',
        startTime: '16:00',
        endTime: '18:00',
        learner: { id: 1, name: 'Marc Dupont', code: 'LRN-2026-001', classLevel: 'Form 4 / 3ème' },
        subject: 'Mathematics',
        tutor: { id: 101, name: 'Prof. Emmanuel Nsangou' },
        mode: 'Physical',
        location: 'Room 204',
        attendance: 'Present',
        topic: 'Polynomial Expressions & Root Calculations',
        notes: 'Completed session.',
        homework: 'Review Chapter 1 summary',
        documents: [],
        paymentStatus: 'Paid',
        groupCode: 'S-01'
      },
      {
        id: 'SES-2026-005',
        date: '2026-08-01',
        startTime: '16:00',
        endTime: '18:00',
        learner: { id: 3, name: 'Alain Ndongo', code: 'LRN-2026-003', classLevel: 'Polytech Entrance' },
        subject: 'Advanced Calculus',
        tutor: { id: 104, name: 'Dr. Martial Kengne' },
        mode: 'Online',
        location: 'Virtual Room 1',
        attendance: 'Cancelled',
        topic: 'Triple Integrals & Polar Coordinates',
        notes: 'Cancelled due to national holiday schedule adjustment.',
        homework: 'None',
        documents: [],
        paymentStatus: 'Pending',
        groupCode: 'U-01'
      }
    ],
    schedules: [
      {
        id: 'SCH-2026-001',
        title: 'Secondary GCE O-Level STEM Drill',
        tutorId: 101,
        tutorName: 'Prof. Emmanuel Nsangou',
        room: 'Room 204',
        onlineLink: 'https://meet.google.com/innotech-stem-s01',
        days: ['Monday', 'Wednesday', 'Friday'],
        startTime: '16:00',
        endTime: '18:00',
        frequency: 'Weekly',
        recurrence: 'Every week on Monday, Wednesday, Friday',
        duration: '2 Hours',
        startDate: '2026-08-01',
        endDate: '2026-11-30',
        groupCode: 'S-01',
        capacityLimit: 8,
        assignedLearnerCodes: ['LRN-2026-001'],
        assignedLearnerNames: ['Marc Dupont']
      },
      {
        id: 'SCH-2026-002',
        title: 'Primary Excellence Group 1 Drill',
        tutorId: 102,
        tutorName: 'Mme. Beatrice Mbarga',
        room: 'Room 101',
        onlineLink: 'https://meet.google.com/innotech-p01',
        days: ['Tuesday', 'Thursday'],
        startTime: '17:00',
        endTime: '19:00',
        frequency: 'Weekly',
        recurrence: 'Every week on Tuesday, Thursday',
        duration: '2 Hours',
        startDate: '2026-08-01',
        endDate: '2026-11-30',
        groupCode: 'P-01',
        capacityLimit: 6,
        assignedLearnerCodes: ['LRN-2026-002'],
        assignedLearnerNames: ['Sophie Dupont']
      },
      {
        id: 'SCH-2026-003',
        title: 'Evening General Homework Club',
        tutorId: 101,
        tutorName: 'Prof. Emmanuel Nsangou',
        room: 'Room 201',
        days: ['Monday', 'Wednesday', 'Friday'],
        startTime: '18:00',
        endTime: '20:00',
        frequency: 'Weekly',
        recurrence: 'Every week on Mon, Wed, Fri',
        duration: '2 Hours',
        startDate: '2026-08-01',
        endDate: '2026-11-30',
        groupCode: 'Evening',
        capacityLimit: 12,
        assignedLearnerCodes: [],
        assignedLearnerNames: []
      }
    ],
    assignments: [
      {
        id: 'ASG-2026-001',
        tutorId: 101,
        tutorName: 'Prof. Emmanuel Nsangou',
        title: 'Quadratic Equations & Discriminant Worksheet #4',
        groupCode: 'S-01',
        subject: 'Mathematics',
        dueDate: '2026-08-12',
        maxScore: 20,
        instructions: 'Solve all 8 problems on quadratic factoring and show complete delta discriminant steps.',
        createdAt: '2026-08-08'
      }
    ],
    marks: [
      {
        id: 'MRK-2026-001',
        assignmentId: 'ASG-2026-001',
        assignmentTitle: 'Quadratic Equations & Discriminant Worksheet #4',
        learnerCode: 'LRN-2026-001',
        learnerName: 'Marc Dupont',
        score: 18,
        maxScore: 20,
        feedback: 'Excellent work! Pay slight attention to sign changes when factoring negative roots.',
        date: '2026-08-08'
      }
    ],
    reports: [
      {
        id: 'RPT-2026-08-01',
        tutorId: 101,
        tutorName: 'Prof. Emmanuel Nsangou',
        learnerCode: 'LRN-2026-001',
        learnerName: 'Marc Dupont',
        month: 'August 2026',
        overallProgress: 'Excellent',
        attendanceRate: '100%',
        strengths: 'Strong analytical skills in quadratic algebra and physics mechanics.',
        areasForImprovement: 'Needs more practice with multi-step word problems under exam time constraints.',
        pedagogicalPlan: 'Introduce timed past GCE O-Level examination paper drills starting next week.',
        createdAt: '2026-08-08'
      }
    ],
    tutorMessages: [
      {
        id: 1,
        tutorId: 101,
        tutorName: 'Prof. Emmanuel Nsangou',
        recipient: 'Jean Dupont (Parent)',
        time: '2026-08-08 10:15',
        text: 'Hello Mr. Dupont, Marc is making steady progress in Physics vector diagrams. Please ensure he completes Worksheet #4.'
      }
    ],
    payments: [
      {
        id: 'PAY-2026-001',
        parentName: 'Jean Dupont',
        parentId: 1,
        learnerName: 'Marc Dupont',
        repetitionCode: 'REP-2026-001',
        amount: 85000,
        currency: 'XAF',
        method: 'Mobile Money',
        transactionRef: 'MTN-REF-884920',
        date: '2026-08-01',
        status: 'Confirmed',
        receiptNumber: 'RCT-2026-001',
        notes: 'Monthly repetition fee August 2026'
      },
      {
        id: 'PAY-2026-002',
        parentName: 'Jean Dupont',
        parentId: 1,
        learnerName: 'Sophie Dupont',
        repetitionCode: 'REP-2026-002',
        amount: 60000,
        currency: 'XAF',
        method: 'Bank transfer',
        transactionRef: 'UBA-TRF-00192',
        date: '2026-08-02',
        status: 'Confirmed',
        receiptNumber: 'RCT-2026-002',
        notes: 'Primary French repetition package'
      },
      {
        id: 'PAY-2026-003',
        parentName: 'Marie Claire Ndongo',
        parentId: 2,
        learnerName: 'Alain Ndongo',
        repetitionCode: 'REP-2026-003',
        amount: 45000,
        currency: 'XAF',
        method: 'Cash',
        transactionRef: 'CASH-REC-003',
        date: '2026-08-05',
        status: 'Pending',
        notes: 'Awaiting cash deposit verification at Akwa Branch'
      }
    ],
    invoices: [
      {
        id: 'INV-2026-001',
        invoiceNumber: 'INV-2026-001',
        parentName: 'Jean Dupont',
        parentId: 1,
        learnerName: 'Marc Dupont',
        repetitionCode: 'REP-2026-001',
        service: 'Secondary GCE O-Level STEM Drill',
        packageName: 'Intensive STEM Package (24 hrs/mo)',
        amount: 90000,
        discount: 5000,
        amountPaid: 85000,
        amountDue: 0,
        paymentStatus: 'Paid',
        issueDate: '2026-08-01',
        dueDate: '2026-08-10',
        paymentInfo: 'MTN MoMo: +237 677 889 900 / Orange Money: +237 699 000 111 / UBA Bank: 01002349012',
        branding: {
          centerName: 'INNOTECH REPETITION CENTER (ITECHS REPCEN)',
          address: 'Rue des Palmiers, Akwa / Bonapriso, Douala, Cameroon',
          phone: '+237 677 889 900 / +237 699 112 233',
          email: 'finance@innotech-repetition.com'
        }
      },
      {
        id: 'INV-2026-002',
        invoiceNumber: 'INV-2026-002',
        parentName: 'Marie Claire Ndongo',
        parentId: 2,
        learnerName: 'Alain Ndongo',
        repetitionCode: 'REP-2026-003',
        service: 'University Entrance Prep',
        packageName: 'Polytech Engineering Prep Package',
        amount: 110000,
        discount: 10000,
        amountPaid: 0,
        amountDue: 100000,
        paymentStatus: 'Unpaid',
        issueDate: '2026-08-01',
        dueDate: '2026-08-15',
        paymentInfo: 'MTN MoMo: +237 677 889 900 / Orange Money: +237 699 000 111',
        branding: {
          centerName: 'INNOTECH REPETITION CENTER (ITECHS REPCEN)',
          address: 'Rue des Palmiers, Akwa / Bonapriso, Douala, Cameroon',
          phone: '+237 677 889 900 / +237 699 112 233',
          email: 'finance@innotech-repetition.com'
        }
      }
    ],
    receipts: [
      {
        id: 'RCT-2026-001',
        receiptNumber: 'RCT-2026-001',
        paymentId: 'PAY-2026-001',
        invoiceNumber: 'INV-2026-001',
        parentName: 'Jean Dupont',
        learnerName: 'Marc Dupont',
        amount: 85000,
        currency: 'XAF',
        method: 'Mobile Money',
        date: '2026-08-01',
        transactionRef: 'MTN-REF-884920',
        centerName: 'INNOTECH REPETITION CENTER - Douala Akwa Branch',
        branding: {
          centerName: 'INNOTECH REPETITION CENTER (ITECHS REPCEN)',
          address: 'Rue des Palmiers, Douala, Cameroon',
          phone: '+237 677 889 900',
          email: 'finance@innotech-repetition.com'
        }
      },
      {
        id: 'RCT-2026-002',
        receiptNumber: 'RCT-2026-002',
        paymentId: 'PAY-2026-002',
        invoiceNumber: 'INV-2026-002',
        parentName: 'Jean Dupont',
        learnerName: 'Sophie Dupont',
        amount: 60000,
        currency: 'XAF',
        method: 'Bank transfer',
        date: '2026-08-02',
        transactionRef: 'UBA-TRF-00192',
        centerName: 'INNOTECH REPETITION CENTER - Douala Bonapriso Branch',
        branding: {
          centerName: 'INNOTECH REPETITION CENTER (ITECHS REPCEN)',
          address: 'Bonapriso, Douala, Cameroon',
          phone: '+237 677 889 900',
          email: 'finance@innotech-repetition.com'
        }
      }
    ],
    expenses: [
      {
        id: 'EXP-2026-001',
        category: 'Staff/tutor payments',
        description: 'Tutor Payout for July 2026 Repetition Hours',
        amount: 45000,
        currency: 'XAF',
        date: '2026-08-03',
        paidTo: 'Prof. Emmanuel Nsangou',
        reference: 'PAYOUT-AUG-01',
        recordedBy: 'Admin Superuser'
      },
      {
        id: 'EXP-2026-002',
        category: 'Teaching materials',
        description: 'GCE O-Level Mathematics Past Paper Worksheets Printing',
        amount: 12000,
        currency: 'XAF',
        date: '2026-08-04',
        paidTo: 'Akwa Digital Print Shop',
        reference: 'PRINT-2026-88',
        recordedBy: 'Admin Superuser'
      },
      {
        id: 'EXP-2026-003',
        category: 'Internet',
        description: 'High-speed Fiber Broadband for Online Repetition Rooms',
        amount: 25000,
        currency: 'XAF',
        date: '2026-08-05',
        paidTo: 'Camtel Business',
        reference: 'CAM-88910',
        recordedBy: 'Admin Superuser'
      }
    ],
    auditLogs: [
      {
        id: 'AUD-2026-001',
        action: 'PAYMENT_CONFIRMED',
        performedBy: 'Admin Superuser',
        role: 'admin',
        timestamp: '2026-08-01 14:30:00',
        details: 'Confirmed Mobile Money payment PAY-2026-001 (85,000 XAF) for parent Jean Dupont.'
      }
    ],
    chatThreads: [
      {
        id: 'TH-001',
        title: 'Jean Dupont ↔ Center Support',
        participants: [
          { role: 'Parent', name: 'Jean Dupont' },
          { role: 'Center', name: 'Innotech Support Center' }
        ],
        channelType: 'Parent_Center',
        lastMessage: 'Thank you for updating the schedule for Marc!',
        lastUpdated: '2026-08-08 14:20:00',
        unreadCount: 1
      },
      {
        id: 'TH-002',
        title: 'Jean Dupont ↔ Pedagogical Admin',
        participants: [
          { role: 'Parent', name: 'Jean Dupont' },
          { role: 'Admin', name: 'Center Director' }
        ],
        channelType: 'Parent_Admin',
        lastMessage: 'Regarding the upcoming GCE mock exam fees.',
        lastUpdated: '2026-08-07 11:15:00',
        unreadCount: 0
      },
      {
        id: 'TH-003',
        title: 'Center Admin ↔ Prof. Emmanuel Nsangou',
        participants: [
          { role: 'Admin', name: 'Center Director' },
          { role: 'Tutor', name: 'Prof. Emmanuel Nsangou' }
        ],
        channelType: 'Admin_Tutor',
        lastMessage: 'Worksheet #4 answer key has been verified for Group S-01.',
        lastUpdated: '2026-08-08 16:45:00',
        unreadCount: 0
      },
      {
        id: 'TH-004',
        title: 'Executive SuperAdmin ↔ Regional Admin',
        participants: [
          { role: 'SuperAdmin', name: 'Executive SuperAdmin' },
          { role: 'Admin', name: 'Douala Akwa Branch Director' }
        ],
        channelType: 'SuperAdmin_Admin',
        lastMessage: 'August 2026 financial disbursement log approved.',
        lastUpdated: '2026-08-08 18:00:00',
        unreadCount: 0
      }
    ],
    chatMessages: [
      {
        id: 'MSG-001',
        threadId: 'TH-001',
        senderRole: 'Parent',
        senderName: 'Jean Dupont',
        receiverRole: 'Center',
        receiverName: 'Innotech Support Center',
        type: 'text',
        text: 'Hello Innotech team! I wanted to check if Marc\'s Physics session tomorrow is at Room 204.',
        timestamp: '2026-08-08 14:00:00',
        isRead: true
      },
      {
        id: 'MSG-002',
        threadId: 'TH-001',
        senderRole: 'Center',
        senderName: 'Innotech Support Center',
        receiverRole: 'Parent',
        receiverName: 'Jean Dupont',
        type: 'session_related',
        text: 'Yes Mr. Dupont! Marc\'s session is confirmed.',
        sessionInfo: {
          sessionCode: 'SES-2026-003',
          subject: 'Physics-Chemistry',
          date: '2026-08-09',
          timeSlot: '16:00 - 18:00'
        },
        timestamp: '2026-08-08 14:05:00',
        isRead: true
      },
      {
        id: 'MSG-003',
        threadId: 'TH-001',
        senderRole: 'Center',
        senderName: 'Innotech Support Center',
        receiverRole: 'Parent',
        receiverName: 'Jean Dupont',
        type: 'document',
        text: 'Here is the summary formula sheet for Marc:',
        fileName: 'Quadratic_Formula_Summary.pdf',
        fileSize: '1.2 MB',
        mediaUrl: '#',
        timestamp: '2026-08-08 14:10:00',
        isRead: true
      },
      {
        id: 'MSG-004',
        threadId: 'TH-001',
        senderRole: 'Center',
        senderName: 'Innotech Support Center',
        receiverRole: 'Parent',
        receiverName: 'Jean Dupont',
        type: 'payment_related',
        text: 'Receipt RCT-2026-001 for 85,000 XAF confirmed.',
        paymentInfo: {
          invoiceOrReceiptCode: 'RCT-2026-001',
          amount: 85000,
          status: 'Confirmed'
        },
        timestamp: '2026-08-08 14:15:00',
        isRead: true
      },
      {
        id: 'MSG-005',
        threadId: 'TH-001',
        senderRole: 'Parent',
        senderName: 'Jean Dupont',
        receiverRole: 'Center',
        receiverName: 'Innotech Support Center',
        type: 'text',
        text: 'Thank you for updating the schedule for Marc!',
        timestamp: '2026-08-08 14:20:00',
        isRead: false
      },
      {
        id: 'MSG-006',
        threadId: 'TH-003',
        senderRole: 'Tutor',
        senderName: 'Prof. Emmanuel Nsangou',
        receiverRole: 'Admin',
        receiverName: 'Center Director',
        type: 'voice',
        text: 'Audio voice note from Prof. Emmanuel Nsangou',
        voiceDurationSec: 32,
        timestamp: '2026-08-08 16:30:00',
        isRead: true
      },
      {
        id: 'MSG-007',
        threadId: 'TH-003',
        senderRole: 'Tutor',
        senderName: 'Prof. Emmanuel Nsangou',
        receiverRole: 'Admin',
        receiverName: 'Center Director',
        type: 'text',
        text: 'Worksheet #4 answer key has been verified for Group S-01.',
        timestamp: '2026-08-08 16:45:00',
        isRead: true
      }
    ],
    externalChannels: [
      {
        id: 'EXT-001',
        channel: 'WhatsApp',
        enabled: true,
        provider: 'WhatsApp Business Cloud API',
        senderAddress: '+237 670 000 111',
        webhookUrl: 'https://api.innotech-repetition.com/whatsapp/webhook',
        autoSyncNotifications: true,
        lastUpdated: '2026-08-01'
      },
      {
        id: 'EXT-002',
        channel: 'Phone',
        enabled: true,
        provider: 'Cameroon Local Telecom Gateways',
        senderAddress: '+237 670 000 111',
        autoSyncNotifications: true,
        lastUpdated: '2026-08-01'
      },
      {
        id: 'EXT-003',
        channel: 'Email',
        enabled: true,
        provider: 'SMTP / SendGrid Innotech Mailer',
        senderAddress: 'notifications@innotech-repetition.com',
        autoSyncNotifications: true,
        lastUpdated: '2026-08-01'
      },
      {
        id: 'EXT-004',
        channel: 'SMS',
        enabled: true,
        provider: 'Twilio / Africa SMS Gateway',
        senderAddress: 'INNOTECH',
        autoSyncNotifications: true,
        lastUpdated: '2026-08-01'
      },
      {
        id: 'EXT-005',
        channel: 'Telegram',
        enabled: true,
        provider: 'Telegram Bot API (@InnotechCenterBot)',
        senderAddress: '@InnotechCenterBot',
        autoSyncNotifications: true,
        lastUpdated: '2026-08-01'
      },
      {
        id: 'EXT-006',
        channel: 'Other',
        enabled: false,
        provider: 'Custom External Webhook Relay',
        senderAddress: 'https://api.innotech-repetition.com/webhook',
        autoSyncNotifications: false,
        lastUpdated: '2026-08-01'
      }
    ],
    notifications: [
      {
        id: 'NTF-001',
        recipientRole: 'Parent',
        recipientName: 'Jean Dupont',
        trigger: 'payment_received',
        title: 'Payment Confirmed',
        message: 'Your Mobile Money payment PAY-2026-001 of 85,000 XAF has been confirmed. Official Receipt RCT-2026-001 issued.',
        category: 'Payment',
        isRead: false,
        isImportant: true,
        timestamp: '2026-08-08 14:15:00',
        deliveryChannels: ['in_app', 'sms', 'whatsapp'],
        actionLink: '/parent/finance'
      },
      {
        id: 'NTF-002',
        recipientRole: 'Parent',
        recipientName: 'Jean Dupont',
        trigger: 'session_scheduled',
        title: 'Upcoming Session Scheduled',
        message: 'Marc Dupont has a Physics-Chemistry session on Sunday, Aug 9 at 16:00 (Room 204).',
        category: 'Session',
        isRead: false,
        isImportant: false,
        timestamp: '2026-08-08 12:00:00',
        deliveryChannels: ['in_app', 'email'],
        actionLink: '/parent/schedule'
      },
      {
        id: 'NTF-003',
        recipientRole: 'Admin',
        recipientName: 'Center Director',
        trigger: 'new_repetition_request',
        title: 'New Repetition Request Submitted',
        message: 'New request REQ-2026-001 submitted by Jean Dupont for Marc Dupont (Form 4 Secondary).',
        category: 'General',
        isRead: true,
        isImportant: true,
        timestamp: '2026-08-05 10:30:00',
        deliveryChannels: ['in_app', 'email', 'whatsapp'],
        actionLink: '/admin/requests'
      },
      {
        id: 'NTF-004',
        recipientRole: 'Tutor',
        recipientName: 'Prof. Emmanuel Nsangou',
        trigger: 'session_scheduled',
        title: 'New Session Assigned',
        message: 'You are scheduled to tutor Group S-01 on Mon, Wed, Fri (16:00 - 18:00) at Room 204.',
        category: 'Session',
        isRead: false,
        isImportant: false,
        timestamp: '2026-08-01 09:00:00',
        deliveryChannels: ['in_app', 'sms'],
        actionLink: '/tutor/schedule'
      },
      {
        id: 'NTF-005',
        recipientRole: 'SuperAdmin',
        recipientName: 'Executive SuperAdmin',
        trigger: 'backup_completed',
        title: 'Database Backup Completed',
        message: 'System database backup completed successfully. Audit log integrity verified.',
        category: 'System',
        isRead: true,
        isImportant: false,
        timestamp: '2026-08-08 02:00:00',
        deliveryChannels: ['in_app', 'email'],
        actionLink: '/superadmin/backups'
      }
    ],
    news: [
      {
        id: 'NEWS-001',
        title: 'Innotech Center Launches 2026 GCE & Baccalauréat Exam Preparation Intensive',
        subtitle: 'Customized STEM & Humanities revision groups with certified pedagogical tutors.',
        image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop',
        content: 'We are excited to announce our 2026 Academic Intensive Preparation Program. Covering Physics, Mathematics, Chemistry, Biology, and French/English Literature, students benefit from small repetition groups, diagnostic assessments, and past-paper mock simulations.',
        category: 'Center Announcement',
        author: 'Pedagogical Direction',
        date: '2026-08-01',
        status: 'Published',
        featured: true,
        language: 'all',
        createdAt: '2026-08-01 08:00:00',
        updatedAt: '2026-08-01 08:00:00'
      },
      {
        id: 'NEWS-002',
        title: '5 Study Tips for Effective Home & Center Repetition Sessions',
        subtitle: 'Boost memory retention and active recall techniques before exam season.',
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop',
        content: 'Consistency is key to mastering complex scientific formulas. Use spaced repetition, practice active recall, summarize key theorems, maintain organized study binders, and collaborate with your designated tutor during weekly review sessions.',
        category: 'Tip',
        author: 'Dr. Marie Ebode',
        date: '2026-08-03',
        status: 'Published',
        featured: false,
        language: 'en',
        createdAt: '2026-08-03 10:00:00',
        updatedAt: '2026-08-03 10:00:00'
      },
      {
        id: 'NEWS-003',
        title: 'Nouveaux Groupes de Répétition en Mathématiques et Physique à Douala Akwa',
        subtitle: 'Sessions du soir et du week-end pour élèves de Seconde, Première et Terminale.',
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop',
        content: 'Innotech Repetition Center ouvre de nouveaux créneaux horaires pour accompagner vos enfants dans la réussite de leurs examens officiels. Groupes réduits à 6 élèves maximum avec suivi personnalisé.',
        category: 'Educational',
        author: 'Direction Pédagogique',
        date: '2026-08-05',
        status: 'Published',
        featured: true,
        language: 'fr',
        createdAt: '2026-08-05 09:30:00',
        updatedAt: '2026-08-05 09:30:00'
      }
    ],
    cmsAnnouncements: [
      {
        id: 'ANC-001',
        title: 'Assumption Day Public Holiday Schedule',
        content: 'All Innotech Center physical facilities will be closed on Assumption Day (August 15). Online repetition resources remain accessible via the Parent Portal.',
        type: 'Holiday schedule',
        priority: 'Important',
        status: 'Published',
        language: 'all',
        author: 'Center Administration',
        startDate: '2026-08-14',
        endDate: '2026-08-16',
        createdAt: '2026-08-07 12:00:00'
      },
      {
        id: 'ANC-002',
        title: 'Scheduled Portal Maintenance Notice',
        content: 'The IRC Connect messaging hub and payment processing portal will undergo brief maintenance on Sunday, Aug 16 between 02:00 AM and 04:00 AM.',
        type: 'Maintenance',
        priority: 'Normal',
        status: 'Published',
        language: 'en',
        author: 'IT Support Team',
        startDate: '2026-08-16',
        endDate: '2026-08-16',
        createdAt: '2026-08-08 09:00:00'
      },
      {
        id: 'ANC-003',
        title: 'Urgent: Mobile Money Payment Gateway Update',
        content: 'Please use official Center USSD code *126*1# or the in-app Mobile Money button for all August tuition renewals. Do not send funds to unverified personal numbers.',
        type: 'Payment reminder',
        priority: 'Urgent',
        status: 'Published',
        language: 'all',
        author: 'Finance Department',
        createdAt: '2026-08-08 14:00:00'
      }
    ],
    faqs: [
      {
        id: 'FAQ-001',
        question: 'How do I request a repetition session or private tutor for my child?',
        answer: 'Log into the Parent Portal, navigate to the Repetition Requests tab, select your child, pick the required subject and schedule preferences, then submit. Our pedagogical admin will review and assign an expert tutor within 24 hours.',
        category: 'Enrollment',
        language: 'all',
        status: 'Published',
        displayOrder: 1,
        createdAt: '2026-08-01 00:00:00'
      },
      {
        id: 'FAQ-002',
        question: 'What payment methods are accepted for repetition fees?',
        answer: 'We accept MTN Mobile Money, Orange Money, Cash at Center desk, and direct bank wire transfers. Official receipts (RCT) are generated instantly upon payment confirmation.',
        category: 'Payments & Pricing',
        language: 'all',
        status: 'Published',
        displayOrder: 2,
        createdAt: '2026-08-01 00:00:00'
      },
      {
        id: 'FAQ-003',
        question: 'What is the maximum group size in Innotech repetition sessions?',
        answer: 'To ensure maximum individualized attention, group sessions are strictly capped at 6 students. One-on-one home sessions are also available upon request.',
        category: 'Tutors & Classes',
        language: 'all',
        status: 'Published',
        displayOrder: 3,
        createdAt: '2026-08-01 00:00:00'
      },
      {
        id: 'FAQ-004',
        question: 'Comment consulter les relevés de présence et fiches de progression?',
        answer: 'Connectez-vous au Portail Parents pour consulter en temps réel l assiduité, les notes obtenues lors des contrôles continus et les appréciations des répétiteurs.',
        category: 'Tutors & Classes',
        language: 'fr',
        status: 'Published',
        displayOrder: 4,
        createdAt: '2026-08-01 00:00:00'
      }
    ],
    publicPages: [
      {
        id: 'PUB-001',
        sectionKey: 'hero_banner',
        title: 'Innotech Repetition Center — Excellence in Academic Coaching',
        subtitle: 'Empowering Secondary & Primary Students with Structured Academic Support, Certified Tutors, and Real-time Parent Oversight.',
        content: 'Welcome to Cameroon premier structured academic repetition platform. We combine rigorous pedagogical methodologies with modern digital tracking.',
        bannerImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&auto=format&fit=crop',
        language: 'all',
        updatedBy: 'SuperAdmin',
        updatedAt: '2026-08-01 00:00:00'
      },
      {
        id: 'PUB-002',
        sectionKey: 'about_center',
        title: 'About Innotech Center',
        subtitle: 'Dedicated to student success through small-group repetitions and tailored learning plans.',
        content: 'Founded with a mission to bridge learning gaps, Innotech Repetition Center provides high-quality tutoring across STEM and humanities subjects. Our certified tutors guide learners step-by-step through official curriculum requirements.',
        language: 'all',
        updatedBy: 'SuperAdmin',
        updatedAt: '2026-08-01 00:00:00'
      },
      {
        id: 'PUB-003',
        sectionKey: 'contact_info',
        title: 'Center Locations & Contact Information',
        subtitle: 'Visit our branches or contact our central support desk.',
        content: 'Main Campus: Douala Akwa, Commercial Street • Phone: +237 670 000 111 / +237 690 000 222 • Email: support@innotech-repetition.com • Working Hours: Mon-Sat 08:00 - 18:00.',
        metaData: { phone: '+237 670 000 111', email: 'support@innotech-repetition.com', address: 'Douala Akwa, Cameroon', hours: 'Mon - Sat: 08:00 - 18:00' },
        language: 'all',
        updatedBy: 'SuperAdmin',
        updatedAt: '2026-08-01 00:00:00'
      }
    ],
    plans: [
      {
        id: 'PLAN-FREE',
        code: 'FREE',
        name: 'Free Starter',
        description: 'Essential repetition tracking for small family setups and single learning centers.',
        price: 0,
        currency: 'XAF',
        billingCycle: 'Monthly',
        features: {
          chat: true,
          reports: true,
          financeFeatures: false,
          advertisements: true, // contains ads
          offlineStorage: true,
          backup: false,
          advancedAnalytics: false
        },
        limits: {
          maxCenters: 1,
          maxAdmins: 2,
          maxParents: 5,
          maxLearners: 5,
          maxRepetitions: 10,
          maxStorageMB: 50
        },
        status: 'Published',
        isPopular: false,
        createdAt: '2026-08-01 00:00:00',
        updatedAt: '2026-08-01 00:00:00'
      },
      {
        id: 'PLAN-PRO',
        code: 'PRO',
        name: 'Pro Center',
        description: 'Ideal for growing repetition centers requiring financial management, auto backups, and ad-free experience.',
        price: 25000,
        currency: 'XAF',
        billingCycle: 'Monthly',
        features: {
          chat: true,
          reports: true,
          financeFeatures: true,
          advertisements: false, // ad-free
          offlineStorage: true,
          backup: true,
          advancedAnalytics: false
        },
        limits: {
          maxCenters: 3,
          maxAdmins: 5,
          maxParents: 50,
          maxLearners: 50,
          maxRepetitions: 100,
          maxStorageMB: 2000
        },
        status: 'Published',
        isPopular: true,
        createdAt: '2026-08-01 00:00:00',
        updatedAt: '2026-08-01 00:00:00'
      },
      {
        id: 'PLAN-PREMIUM',
        code: 'PREMIUM',
        name: 'Premium Multi-Branch',
        description: 'Full administrative power for multi-branch learning institutes with advanced analytics and high capacity.',
        price: 65000,
        currency: 'XAF',
        billingCycle: 'Monthly',
        features: {
          chat: true,
          reports: true,
          financeFeatures: true,
          advertisements: false,
          offlineStorage: true,
          backup: true,
          advancedAnalytics: true
        },
        limits: {
          maxCenters: 10,
          maxAdmins: 20,
          maxParents: 250,
          maxLearners: 250,
          maxRepetitions: 500,
          maxStorageMB: 10000
        },
        status: 'Published',
        isPopular: false,
        createdAt: '2026-08-01 00:00:00',
        updatedAt: '2026-08-01 00:00:00'
      },
      {
        id: 'PLAN-UNLIMITED',
        code: 'UNLIMITED',
        name: 'Enterprise Unlimited',
        description: 'Uncapped scale for national repetition networks, unlimited centers, learners, repetitions, and dedicated support.',
        price: 150000,
        currency: 'XAF',
        billingCycle: 'Yearly',
        features: {
          chat: true,
          reports: true,
          financeFeatures: true,
          advertisements: false,
          offlineStorage: true,
          backup: true,
          advancedAnalytics: true
        },
        limits: {
          maxCenters: -1,
          maxAdmins: -1,
          maxParents: -1,
          maxLearners: -1,
          maxRepetitions: -1,
          maxStorageMB: -1
        },
        status: 'Published',
        isPopular: false,
        createdAt: '2026-08-01 00:00:00',
        updatedAt: '2026-08-01 00:00:00'
      }
    ],
    subscriptions: [
      {
        id: 'SUB-2026-001',
        centerId: 'CTR-001',
        centerName: 'INNOTECH REPETITION CENTER (ITECHS REPCEN)',
        planId: 'PLAN-PRO',
        planCode: 'PRO',
        planName: 'Pro Center',
        price: 25000,
        currency: 'XAF',
        billingCycle: 'Monthly',
        status: 'Active',
        startDate: '2026-08-01',
        endDate: '2026-09-01',
        autoRenew: true,
        paymentMethod: 'MTN Mobile Money',
        notes: 'Initial activation for Douala main center.',
        createdAt: '2026-08-01 00:00:00',
        updatedAt: '2026-08-01 00:00:00'
      }
    ]
  };


  // Load persistent file if exists
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, 'utf-8');
      dbData = JSON.parse(content);

      // Ensure fallback properties exist
      if (!dbData.chatThreads) dbData.chatThreads = [];
      if (!dbData.chatMessages) dbData.chatMessages = [];
      if (!dbData.externalChannels) dbData.externalChannels = [];
      if (!dbData.notifications) dbData.notifications = [];
      if (!dbData.news) dbData.news = [];
      if (!dbData.cmsAnnouncements) dbData.cmsAnnouncements = [];
      if (!dbData.faqs) dbData.faqs = [];
      if (!dbData.publicPages) dbData.publicPages = [];
      if (!dbData.processedSyncNonces) dbData.processedSyncNonces = [];
      if (!dbData.syncConflicts) dbData.syncConflicts = [];
      if (!dbData.syncAuditLogs) dbData.syncAuditLogs = [];
      if (!dbData.notes) dbData.notes = [];
      if (!dbData.payments) dbData.payments = [];
      if (!dbData.expenses) dbData.expenses = [];
      if (!dbData.attendance) dbData.attendance = [];
      if (!dbData.sessions) dbData.sessions = [];
      if (!dbData.schedules) dbData.schedules = [];
      if (!dbData.learners) dbData.learners = [];
      if (!dbData.parents) dbData.parents = [];
      if (!dbData.repetitions) dbData.repetitions = [];
      if (!dbData.plans || dbData.plans.length === 0) {
        dbData.plans = [
          {
            id: 'PLAN-FREE',
            code: 'FREE',
            name: 'Free Starter',
            description: 'Essential repetition tracking for small family setups and single learning centers.',
            price: 0,
            currency: 'XAF',
            billingCycle: 'Monthly',
            features: { chat: true, reports: true, financeFeatures: false, advertisements: true, offlineStorage: true, backup: false, advancedAnalytics: false },
            limits: { maxCenters: 1, maxAdmins: 2, maxParents: 5, maxLearners: 5, maxRepetitions: 10, maxStorageMB: 50 },
            status: 'Published',
            isPopular: false,
            createdAt: '2026-08-01 00:00:00',
            updatedAt: '2026-08-01 00:00:00'
          },
          {
            id: 'PLAN-PRO',
            code: 'PRO',
            name: 'Pro Center',
            description: 'Ideal for growing repetition centers requiring financial management, auto backups, and ad-free experience.',
            price: 25000,
            currency: 'XAF',
            billingCycle: 'Monthly',
            features: { chat: true, reports: true, financeFeatures: true, advertisements: false, offlineStorage: true, backup: true, advancedAnalytics: false },
            limits: { maxCenters: 3, maxAdmins: 5, maxParents: 50, maxLearners: 50, maxRepetitions: 100, maxStorageMB: 2000 },
            status: 'Published',
            isPopular: true,
            createdAt: '2026-08-01 00:00:00',
            updatedAt: '2026-08-01 00:00:00'
          },
          {
            id: 'PLAN-PREMIUM',
            code: 'PREMIUM',
            name: 'Premium Multi-Branch',
            description: 'Full administrative power for multi-branch learning institutes with advanced analytics and high capacity.',
            price: 65000,
            currency: 'XAF',
            billingCycle: 'Monthly',
            features: { chat: true, reports: true, financeFeatures: true, advertisements: false, offlineStorage: true, backup: true, advancedAnalytics: true },
            limits: { maxCenters: 10, maxAdmins: 20, maxParents: 250, maxLearners: 250, maxRepetitions: 500, maxStorageMB: 10000 },
            status: 'Published',
            isPopular: false,
            createdAt: '2026-08-01 00:00:00',
            updatedAt: '2026-08-01 00:00:00'
          },
          {
            id: 'PLAN-UNLIMITED',
            code: 'UNLIMITED',
            name: 'Enterprise Unlimited',
            description: 'Uncapped scale for national repetition networks, unlimited centers, learners, repetitions, and dedicated support.',
            price: 150000,
            currency: 'XAF',
            billingCycle: 'Yearly',
            features: { chat: true, reports: true, financeFeatures: true, advertisements: false, offlineStorage: true, backup: true, advancedAnalytics: true },
            limits: { maxCenters: -1, maxAdmins: -1, maxParents: -1, maxLearners: -1, maxRepetitions: -1, maxStorageMB: -1 },
            status: 'Published',
            isPopular: false,
            createdAt: '2026-08-01 00:00:00',
            updatedAt: '2026-08-01 00:00:00'
          }
        ];
      }
      if (!dbData.subscriptions || dbData.subscriptions.length === 0) {
        dbData.subscriptions = [
          {
            id: 'SUB-2026-001',
            centerId: 'CTR-001',
            centerName: 'INNOTECH REPETITION CENTER (ITECHS REPCEN)',
            planId: 'PLAN-PRO',
            planCode: 'PRO',
            planName: 'Pro Center',
            price: 25000,
            currency: 'XAF',
            billingCycle: 'Monthly',
            status: 'Active',
            startDate: '2026-08-01',
            endDate: '2026-09-01',
            autoRenew: true,
            paymentMethod: 'MTN Mobile Money',
            notes: 'Initial activation for Douala main center.',
            createdAt: '2026-08-01 00:00:00',
            updatedAt: '2026-08-01 00:00:00'
          }
        ];
      }
      if (!dbData.advertisements || dbData.advertisements.length === 0) {
        dbData.advertisements = [
          {
            id: 'AD-2026-001',
            title: 'Intensive BACC & BEPC Prep Bootcamps 2026',
            category: 'Exam Preparation',
            type: 'Flyer',
            placement: 'HeaderBanner',
            targetAudience: 'Parents',
            status: 'Active',
            flyerUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
            aspectRatio: '16:9',
            headline: 'Crack BACC C, D, A & BEPC with Top Tutors',
            subheadline: 'Specialized weekend mock exams & revision masterclasses in Douala & Yaoundé',
            bodyText: 'Enroll your child in INNOTECH Intensive Repetition Program. Over 94% pass rate recorded in 2025 examinations.',
            bulletPoints: [
              'Includes past GCE/BACC question papers & answers',
              'Small group sizes (max 12 learners per session)',
              'Weekly progress report sent directly via SMS and Portal'
            ],
            actionUrl: '/online-repetition',
            actionText: 'Register Now',
            isExternalLink: false,
            buttonIcon: 'Sparkles',
            themeColor: '#2563eb',
            bgGradient: 'from-blue-600 to-indigo-800',
            badgeTag: 'Popular Choice',
            startDate: '2026-08-01',
            endDate: '2026-10-30',
            priority: 'Featured',
            language: 'all',
            targetCities: ['Douala', 'Yaoundé', 'Bafoussam'],
            impressionsCount: 1420,
            clicksCount: 215,
            createdBy: 'Admin',
            createdAt: '2026-08-01 10:00:00',
            updatedAt: '2026-08-01 10:00:00'
          },
          {
            id: 'AD-2026-002',
            title: '1-on-1 Home & Online Mathematics Mastery',
            category: 'Academic Repetition',
            type: 'Text',
            placement: 'SidebarWidget',
            targetAudience: 'All',
            status: 'Active',
            headline: 'Struggling with Math, Physics, or Chemistry?',
            subheadline: 'Certified STEM tutors assigned to your location within 24 hours.',
            bodyText: 'Get matched with seasoned STEM tutors tailored to your child academic curriculum (Subsystem Anglophone & Francophone).',
            bulletPoints: [
              'Customized pace & flexible study hours',
              'Recorded video lessons & interactive worksheets',
              'Parent dashboard tracking & attendance proof'
            ],
            actionUrl: '/request-repetition',
            actionText: 'Request Tutor',
            isExternalLink: false,
            buttonIcon: 'Arrow',
            themeColor: '#059669',
            bgGradient: 'from-emerald-600 to-teal-800',
            badgeTag: 'Guaranteed Results',
            startDate: '2026-08-05',
            endDate: '2026-12-31',
            priority: 'High',
            language: 'all',
            targetCities: ['Douala', 'Yaoundé', 'Buea', 'Bamenda'],
            impressionsCount: 890,
            clicksCount: 112,
            createdBy: 'SuperAdmin',
            createdAt: '2026-08-05 08:30:00',
            updatedAt: '2026-08-05 08:30:00'
          },
          {
            id: 'AD-2026-003',
            title: 'Python & Robotics Summer Coding Workshop',
            category: 'Special Skills',
            type: 'Link',
            placement: 'InFeedCard',
            targetAudience: 'Students',
            status: 'Active',
            headline: 'Empower Young Minds with Digital Skills',
            subheadline: 'Hands-on Coding, Artificial Intelligence & Electronics for ages 8 to 18.',
            bodyText: 'Build real apps, games, and web solutions in 4 weeks. No prior programming background required.',
            actionUrl: 'https://innotech.cm/stem-camp',
            actionText: 'View Syllabus',
            isExternalLink: true,
            buttonIcon: 'ExternalLink',
            themeColor: '#7c3aed',
            bgGradient: 'from-purple-600 to-pink-700',
            badgeTag: 'STEM 2026',
            startDate: '2026-08-10',
            endDate: '2026-09-15',
            priority: 'Medium',
            language: 'en',
            targetCities: ['Douala', 'Yaoundé'],
            impressionsCount: 630,
            clicksCount: 78,
            createdBy: 'Partner STEM',
            createdAt: '2026-08-06 14:15:00',
            updatedAt: '2026-08-06 14:15:00'
          }
        ];
      }

      if (!dbData.placementConfigs || dbData.placementConfigs.length === 0) {
        dbData.placementConfigs = [
          {
            id: 'PLC-HEADER-01',
            placement: 'HeaderBanner',
            name: 'Main Page Top Hero Banner',
            description: 'Prominent full-width banner displayed directly below the main navigation header.',
            isEnabled: true,
            targetPages: ['Home', 'News', 'Announcements', 'Services'],
            routePathPatterns: ['/', '/news*', '/announcements*', '/services*'],
            excludedRoutePatterns: ['/checkout', '/admin/*'],
            allowedUserRoles: ['Guest', 'Student', 'Parent', 'Tutor'],
            allowedPlanTiers: ['Free', 'Pro'],
            allowedLanguages: ['all', 'en', 'fr'],
            allowedCities: ['Douala', 'Yaoundé', 'Bamenda', 'Bafoussam', 'Garoua', 'Maroua'],
            allowedEngagementSegments: ['NewVisitor', 'ActiveLearner', 'HighIntent'],
            maxAdsPerPage: 1,
            autoRotateIntervalSeconds: 8,
            frequencyCap: 'EveryPage',
            priorityStrategy: 'PriorityFirst',
            fallbackBehavior: 'ShowDefaultPromo',
            customFallbackText: 'Partner with INNOTECH Repetition Center today!',
            containerClassName: 'mb-6 shadow-lg border border-blue-500/20 rounded-2xl overflow-hidden',
            maxHeightPx: 220,
            stickyOnScroll: false,
            dismissibleByUser: true,
            updatedAt: '2026-08-08 12:00:00'
          },
          {
            id: 'PLC-SIDEBAR-01',
            placement: 'SidebarWidget',
            name: 'Right Column Sidebar Promo Box',
            description: 'Compact card displayed in the right column sidebar across content feeds.',
            isEnabled: true,
            targetPages: ['News', 'Announcements', 'FAQs', 'Services', 'IRC', 'PublicPage'],
            routePathPatterns: ['/news/*', '/announcements/*', '/faqs/*', '/services/*'],
            excludedRoutePatterns: ['/checkout'],
            allowedUserRoles: ['Guest', 'Student', 'Parent', 'Tutor', 'CenterAdmin'],
            allowedPlanTiers: ['Free', 'Pro'],
            allowedLanguages: ['all', 'en', 'fr'],
            allowedCities: ['Douala', 'Yaoundé', 'Bamenda', 'Bafoussam'],
            allowedEngagementSegments: ['NewVisitor', 'ActiveLearner', 'Inactive', 'HighIntent'],
            maxAdsPerPage: 2,
            autoRotateIntervalSeconds: 10,
            frequencyCap: 'EveryPage',
            priorityStrategy: 'HighestCTR',
            fallbackBehavior: 'ShowDefaultPromo',
            customFallbackText: 'Need personalized tutoring? Contact INNOTECH advisors.',
            containerClassName: 'p-4 rounded-2xl border border-slate-700/60 bg-slate-900/80',
            maxHeightPx: 400,
            stickyOnScroll: true,
            dismissibleByUser: false,
            updatedAt: '2026-08-08 12:00:00'
          },
          {
            id: 'PLC-FEED-01',
            placement: 'InFeedCard',
            name: 'In-Feed Native Content Cards',
            description: 'Blended promotional card inserted directly into news feed and course grids.',
            isEnabled: true,
            targetPages: ['News', 'Announcements', 'Services', 'PublicPage'],
            routePathPatterns: ['/news*', '/services*'],
            excludedRoutePatterns: [],
            allowedUserRoles: ['Guest', 'Student', 'Parent', 'Tutor'],
            allowedPlanTiers: ['Free', 'Pro'],
            allowedLanguages: ['all', 'en', 'fr'],
            allowedCities: ['Douala', 'Yaoundé', 'Bamenda'],
            allowedEngagementSegments: ['NewVisitor', 'ActiveLearner'],
            maxAdsPerPage: 2,
            autoRotateIntervalSeconds: 0,
            frequencyCap: 'EveryPage',
            priorityStrategy: 'Random',
            fallbackBehavior: 'CollapseSlot',
            containerClassName: 'my-4 rounded-2xl overflow-hidden border border-amber-500/30',
            maxHeightPx: 280,
            stickyOnScroll: false,
            dismissibleByUser: true,
            updatedAt: '2026-08-08 12:00:00'
          },
          {
            id: 'PLC-MODAL-01',
            placement: 'ModalPopup',
            name: 'High-Impact Session Entry Modal',
            description: 'Full overlay modal displayed once per session for major announcements & special offers.',
            isEnabled: true,
            targetPages: ['Home', 'News', 'Services'],
            routePathPatterns: ['/'],
            excludedRoutePatterns: ['/admin/*', '/plans/*'],
            allowedUserRoles: ['Guest', 'Student', 'Parent'],
            allowedPlanTiers: ['Free'],
            allowedLanguages: ['all', 'en', 'fr'],
            allowedCities: ['Douala', 'Yaoundé'],
            allowedEngagementSegments: ['NewVisitor', 'HighIntent'],
            maxAdsPerPage: 1,
            autoRotateIntervalSeconds: 0,
            frequencyCap: 'OncePerSession',
            priorityStrategy: 'PriorityFirst',
            fallbackBehavior: 'CollapseSlot',
            containerClassName: 'max-w-lg rounded-3xl p-6 shadow-2xl border border-purple-500/40 bg-slate-900',
            maxHeightPx: 520,
            stickyOnScroll: false,
            dismissibleByUser: true,
            updatedAt: '2026-08-08 12:00:00'
          },
          {
            id: 'PLC-TOPBAR-01',
            placement: 'TopBarStrip',
            name: 'Sticky Header Announcement Strip',
            description: 'Slim urgency bar rendered at the ultra top of the website canvas.',
            isEnabled: true,
            targetPages: ['Home', 'News', 'Announcements', 'Services', 'Plans', 'PublicPage'],
            routePathPatterns: ['*'],
            excludedRoutePatterns: [],
            allowedUserRoles: ['Guest', 'Student', 'Parent', 'Tutor', 'CenterAdmin'],
            allowedPlanTiers: ['Free', 'Pro', 'Premium'],
            allowedLanguages: ['all', 'en', 'fr'],
            allowedCities: ['Douala', 'Yaoundé', 'Bamenda', 'Bafoussam', 'Garoua', 'Maroua'],
            allowedEngagementSegments: ['NewVisitor', 'ActiveLearner', 'HighIntent'],
            maxAdsPerPage: 1,
            autoRotateIntervalSeconds: 6,
            frequencyCap: 'EveryPage',
            priorityStrategy: 'PriorityFirst',
            fallbackBehavior: 'CollapseSlot',
            containerClassName: 'bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white font-medium py-1.5 px-4 text-xs shadow-md',
            maxHeightPx: 48,
            stickyOnScroll: true,
            dismissibleByUser: true,
            updatedAt: '2026-08-08 12:00:00'
          },
          {
            id: 'PLC-FOOTER-01',
            placement: 'FooterBanner',
            name: 'Bottom Footer Sponsorship Strip',
            description: 'Horizontal sponsorship strip resting right above the footer credits.',
            isEnabled: true,
            targetPages: ['Home', 'News', 'Announcements', 'FAQs', 'Services', 'PublicPage'],
            routePathPatterns: ['*'],
            excludedRoutePatterns: [],
            allowedUserRoles: ['Guest', 'Student', 'Parent', 'Tutor', 'CenterAdmin'],
            allowedPlanTiers: ['Free', 'Pro'],
            allowedLanguages: ['all', 'en', 'fr'],
            allowedCities: ['Douala', 'Yaoundé', 'Bamenda'],
            allowedEngagementSegments: ['NewVisitor', 'ActiveLearner', 'Inactive'],
            maxAdsPerPage: 1,
            autoRotateIntervalSeconds: 12,
            frequencyCap: 'EveryPage',
            priorityStrategy: 'RoundRobin',
            fallbackBehavior: 'ShowDefaultPromo',
            customFallbackText: 'Sponsor INNOTECH educational initiatives across Cameroon.',
            containerClassName: 'mt-12 p-4 bg-slate-900/90 border-t border-slate-800 rounded-xl',
            maxHeightPx: 160,
            stickyOnScroll: false,
            dismissibleByUser: false,
            updatedAt: '2026-08-08 12:00:00'
          }
        ];
      }

      const dir = path.dirname(DATA_FILE);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(DATA_FILE, JSON.stringify(dbData, null, 2));
    }
  } catch (err) {
    console.error('Data store initialization warning:', err);
  }

  const saveDbData = () => {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(dbData, null, 2));
    } catch (err) {
      console.error('Failed to save data file:', err);
    }
  };

  // REST API Routes
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      app: dbData.config.appName,
      version: dbData.config.version,
      timestamp: new Date().toISOString()
    });
  });

  app.get('/api/config', (req, res) => {
    res.json(dbData.config);
  });

  app.get('/api/announcements', (req, res) => {
    res.json(dbData.cmsAnnouncements);
  });

  app.get('/api/news', (req, res) => {
    res.json(dbData.news);
  });

  app.get('/api/requests', (req, res) => {
    res.json(dbData.requests);
  });

  app.post('/api/requests', (req, res) => {
    try {
      // Enforce Plan Repetition Requests Limit
      const repCheck = checkResourceLimit('repetitions', 1);
      if (!repCheck.allowed) {
        return res.status(403).json({
          success: false,
          limitReached: true,
          limitCheck: repCheck,
          message: repCheck.message
        });
      }

      const year = new Date().getFullYear();
      const count = (dbData.requests?.length || 0) + 1;
      const uniqueId = `REQ-${year}-${String(count).padStart(3, '0')}`;
      
      const newReq = {
        id: uniqueId,
        repetitionType: req.body.repetitionType || 'Physical',
        service: req.body.service || req.body.servicePackage || 'Standard Home Repetition',
        category: req.body.category || 'Secondary',
        type: req.body.type || 'Individual',
        subjects: req.body.subjects || ['General Academic Support'],
        learnerInfo: req.body.learnerInfo || {
          fullName: req.body.learnerName || 'New Student',
          academicLevel: req.body.learnerClass || 'Form 4'
        },
        preferredSchedule: req.body.preferredSchedule || {
          days: req.body.preferredDays || ['Monday', 'Wednesday'],
          timeSlot: req.body.preferredTime || '16:00 - 18:00'
        },
        locationMode: req.body.locationMode || {
          mode: req.body.repetitionType || 'Physical',
          address: req.body.address || 'Douala'
        },
        parentContact: req.body.parentContact || {
          fullName: req.body.parentName || 'Parent',
          phone: req.body.phone || '',
          email: req.body.email || ''
        },
        message: req.body.message || '',
        status: 'New',
        createdAt: new Date().toISOString()
      };
      
      if (!dbData.requests) dbData.requests = [];
      dbData.requests.unshift(newReq);
      saveDbData();
      res.status(201).json({ success: true, message: 'Repetition request created successfully!', request: newReq });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Something went wrong while saving this request.' });
    }
  });

  app.patch('/api/requests/:id', (req, res) => {
    try {
      const { id } = req.params;
      const { status, reviewNotes } = req.body;
      const requestIndex = (dbData.requests || []).findIndex((r: any) => r.id === id);
      if (requestIndex === -1) {
        return res.status(404).json({ success: false, message: 'Request not found' });
      }
      if (status) dbData.requests[requestIndex].status = status;
      if (reviewNotes) dbData.requests[requestIndex].reviewNotes = reviewNotes;
      saveDbData();
      res.json({ success: true, message: 'Request updated', request: dbData.requests[requestIndex] });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update request' });
    }
  });

  // Repetition Records API
  app.get('/api/repetitions', (req, res) => {
    res.json(dbData.repetitions || []);
  });

  app.post('/api/repetitions', (req, res) => {
    try {
      const year = new Date().getFullYear();
      const count = (dbData.repetitions?.length || 0) + 1;
      const uniqueCode = `REP-${year}-${String(count).padStart(3, '0')}`;
      const newRepetition = {
        id: uniqueCode,
        repetitionCode: uniqueCode,
        center: req.body.center || 'Douala Akwa Main Branch',
        parent: req.body.parent || { name: 'Parent', phone: '', email: '' },
        learner: req.body.learner || { name: 'Learner', classLevel: '' },
        service: req.body.service || 'Repetition Service',
        subjects: req.body.subjects || ['General'],
        tutor: req.body.tutor || { name: 'Unassigned Tutor' },
        mode: req.body.mode || 'Physical',
        location: req.body.location || 'Douala',
        startDate: req.body.startDate || new Date().toISOString().split('T')[0],
        endDate: req.body.endDate || '2026-12-31',
        status: req.body.status || 'active',
        schedule: req.body.schedule || {
          days: ['Monday', 'Wednesday'],
          startTime: '16:00',
          endTime: '18:00',
          frequency: '2 sessions/week',
          sessionDuration: '2 Hours',
          recurrence: 'Weekly'
        },
        finance: req.body.finance || {
          package: 'Standard Package',
          price: 60000,
          discount: 0,
          amountPaid: 60000,
          amountDue: 0,
          paymentDeadline: new Date().toISOString().split('T')[0],
          paymentStatus: 'Paid'
        },
        progress: req.body.progress || {
          sessionCount: 0,
          completedSessions: 0,
          cancelledSessions: 0,
          attendanceRate: '100%',
          notes: 'Repetition record activated.',
          observations: 'Ready for initial diagnostic session.'
        }
      };
      if (!dbData.repetitions) dbData.repetitions = [];
      dbData.repetitions.unshift(newRepetition);
      saveDbData();
      res.status(201).json({ success: true, message: 'Repetition record created successfully!', repetition: newRepetition });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to create repetition record' });
    }
  });

  // Groups API
  app.get('/api/groups', (req, res) => {
    res.json(dbData.groups || []);
  });

  app.post('/api/groups', (req, res) => {
    try {
      const count = (dbData.groups?.length || 0) + 1;
      const newGroup = {
        id: `GRP-${String(count).padStart(2, '0')}`,
        groupCode: req.body.groupCode || `G-${count}`,
        name: req.body.name || `Group ${count}`,
        category: req.body.category || 'Secondary',
        academicLevel: req.body.academicLevel || 'Form 4',
        service: req.body.service || 'Small Group Repetition',
        center: req.body.center || 'Douala Akwa Main Branch',
        room: req.body.room || 'Room 101',
        capacity: req.body.capacity || 8,
        tutorId: req.body.tutorId || 101,
        tutorName: req.body.tutorName || 'Prof. Emmanuel Nsangou',
        timetable: req.body.timetable || { days: ['Monday', 'Wednesday'], timeSlot: '16:00 - 18:00' },
        deliveryMode: req.body.deliveryMode || 'Physical',
        learners: req.body.learners || [],
        attendanceRate: 100,
        performanceScore: '15.0 / 20',
        status: 'Active'
      };
      if (!dbData.groups) dbData.groups = [];
      dbData.groups.push(newGroup);
      saveDbData();
      res.status(201).json({ success: true, message: 'Group created successfully!', group: newGroup });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to create group' });
    }
  });

  app.post('/api/groups/merge', (req, res) => {
    try {
      const { sourceGroupId, targetGroupId } = req.body;
      const sourceGroup = (dbData.groups || []).find((g: any) => g.id === sourceGroupId || g.groupCode === sourceGroupId);
      const targetGroup = (dbData.groups || []).find((g: any) => g.id === targetGroupId || g.groupCode === targetGroupId);

      if (!sourceGroup || !targetGroup) {
        return res.status(400).json({ success: false, message: 'Source or target group not found.' });
      }

      // Merge learners into target group
      targetGroup.learners = [...(targetGroup.learners || []), ...(sourceGroup.learners || [])];
      sourceGroup.learners = [];
      sourceGroup.status = 'Archived';

      saveDbData();
      res.json({ success: true, message: `Merged group ${sourceGroup.groupCode} into ${targetGroup.groupCode}`, targetGroup, sourceGroup });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to merge groups' });
    }
  });

  app.post('/api/groups/split', (req, res) => {
    try {
      const { sourceGroupId, newGroupCode, newGroupName, selectedLearnerCodes } = req.body;
      const sourceGroup = (dbData.groups || []).find((g: any) => g.id === sourceGroupId || g.groupCode === sourceGroupId);

      if (!sourceGroup) {
        return res.status(400).json({ success: false, message: 'Source group not found.' });
      }

      const learnersToMove = (sourceGroup.learners || []).filter((l: any) => (selectedLearnerCodes || []).includes(l.learnerCode));
      sourceGroup.learners = (sourceGroup.learners || []).filter((l: any) => !(selectedLearnerCodes || []).includes(l.learnerCode));

      const count = (dbData.groups?.length || 0) + 1;
      const newGroup = {
        id: `GRP-${String(count).padStart(2, '0')}`,
        groupCode: newGroupCode || `${sourceGroup.groupCode}-B`,
        name: newGroupName || `${sourceGroup.name} (Split Section)`,
        category: sourceGroup.category,
        academicLevel: sourceGroup.academicLevel,
        service: sourceGroup.service,
        center: sourceGroup.center,
        room: `Room ${200 + count}`,
        capacity: sourceGroup.capacity,
        tutorId: sourceGroup.tutorId,
        tutorName: sourceGroup.tutorName,
        timetable: sourceGroup.timetable,
        deliveryMode: sourceGroup.deliveryMode,
        learners: learnersToMove,
        attendanceRate: sourceGroup.attendanceRate,
        performanceScore: sourceGroup.performanceScore,
        status: 'Active'
      };

      dbData.groups.push(newGroup);
      saveDbData();
      res.json({ success: true, message: `Split group ${sourceGroup.groupCode} into new group ${newGroup.groupCode}`, newGroup, sourceGroup });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to split group' });
    }
  });

  app.post('/api/groups/transfer', (req, res) => {
    try {
      const { learnerCode, sourceGroupId, targetGroupId } = req.body;
      const sourceGroup = (dbData.groups || []).find((g: any) => g.id === sourceGroupId || g.groupCode === sourceGroupId);
      const targetGroup = (dbData.groups || []).find((g: any) => g.id === targetGroupId || g.groupCode === targetGroupId);

      if (!sourceGroup || !targetGroup) {
        return res.status(400).json({ success: false, message: 'Source or target group not found.' });
      }

      const learnerObj = (sourceGroup.learners || []).find((l: any) => l.learnerCode === learnerCode);
      if (!learnerObj) {
        return res.status(404).json({ success: false, message: 'Learner not found in source group.' });
      }

      if ((targetGroup.learners || []).length >= targetGroup.capacity) {
        return res.status(400).json({ success: false, message: `Target group ${targetGroup.groupCode} has reached maximum capacity (${targetGroup.capacity}).` });
      }

      sourceGroup.learners = sourceGroup.learners.filter((l: any) => l.learnerCode !== learnerCode);
      targetGroup.learners.push(learnerObj);

      saveDbData();
      res.json({ success: true, message: `Transferred learner ${learnerObj.learnerName} to ${targetGroup.groupCode}`, sourceGroup, targetGroup });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to transfer learner' });
    }
  });

  app.post('/api/groups/auto-assign', (req, res) => {
    try {
      // Enforce Learner Limit
      const learnerCheck = checkResourceLimit('learners', 1);
      if (!learnerCheck.allowed) {
        return res.status(403).json({
          success: false,
          limitReached: true,
          limitCheck: learnerCheck,
          message: learnerCheck.message
        });
      }

      const { learnerCode, learnerName, classLevel, parentName, parentPhone, category, deliveryMode } = req.body;
      
      // Find matching group with capacity
      const matchingGroup = (dbData.groups || []).find((g: any) => 
        g.status === 'Active' &&
        g.category === (category || 'Secondary') &&
        g.deliveryMode === (deliveryMode || 'Physical') &&
        (g.learners || []).length < g.capacity
      ) || (dbData.groups || []).find((g: any) => g.status === 'Active' && (g.learners || []).length < g.capacity);

      if (!matchingGroup) {
        return res.status(400).json({ success: false, message: 'No available group matches category & delivery mode with capacity.' });
      }

      const learnerRecord = {
        learnerCode: learnerCode || `LRN-2026-${Math.floor(100 + Math.random() * 900)}`,
        learnerName: learnerName || 'New Learner',
        classLevel: classLevel || 'Form 4',
        parentName: parentName || 'Parent',
        parentPhone: parentPhone || '',
        parentId: 901
      };

      matchingGroup.learners.push(learnerRecord);
      if (matchingGroup.learners.length >= matchingGroup.capacity) {
        matchingGroup.status = 'Full';
      }

      saveDbData();
      res.json({ success: true, message: `Automatically assigned ${learnerRecord.learnerName} to group ${matchingGroup.groupCode}`, group: matchingGroup });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to auto-assign group' });
    }
  });

  app.post('/api/contact', (req, res) => {
    try {
      const msg = {
        id: Date.now(),
        ...req.body,
        createdAt: new Date().toISOString()
      };
      dbData.contacts.unshift(msg);
      saveDbData();
      res.status(201).json({ success: true, message: 'Message received! We will contact you shortly.' });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Something went wrong while saving your message. Please try again.' });
    }
  });

  // Sessions API
  app.get('/api/sessions', (req, res) => {
    let sessions = dbData.sessions || [];
    const { tutorId, learnerName, date, category } = req.query;

    if (tutorId) {
      sessions = sessions.filter((s: any) => String(s.tutor?.id) === String(tutorId));
    }
    if (learnerName) {
      sessions = sessions.filter((s: any) => s.learner?.name?.toLowerCase().includes(String(learnerName).toLowerCase()));
    }
    if (date) {
      sessions = sessions.filter((s: any) => s.date === date);
    }
    if (category) {
      const todayStr = '2026-08-08';
      if (category === 'today') {
        sessions = sessions.filter((s: any) => s.date === todayStr);
      } else if (category === 'upcoming') {
        sessions = sessions.filter((s: any) => s.date > todayStr && s.attendance !== 'Cancelled');
      } else if (category === 'completed') {
        sessions = sessions.filter((s: any) => s.date < todayStr || s.attendance === 'Present');
      } else if (category === 'cancelled') {
        sessions = sessions.filter((s: any) => s.attendance === 'Cancelled');
      }
    }

    res.json(sessions);
  });

  app.post('/api/sessions', (req, res) => {
    try {
      const count = (dbData.sessions?.length || 0) + 1;
      const newSession = {
        id: `SES-${new Date().getFullYear()}-${String(count).padStart(3, '0')}`,
        date: req.body.date || new Date().toISOString().split('T')[0],
        startTime: req.body.startTime || '16:00',
        endTime: req.body.endTime || '18:00',
        learner: req.body.learner || { name: 'Learner' },
        subject: req.body.subject || 'General',
        tutor: req.body.tutor || { id: 101, name: 'Prof. Emmanuel Nsangou' },
        mode: req.body.mode || 'Physical',
        location: req.body.location || 'Room 101',
        attendance: req.body.attendance || 'Present',
        topic: req.body.topic || 'General Topic',
        notes: req.body.notes || '',
        homework: req.body.homework || '',
        documents: req.body.documents || [],
        paymentStatus: req.body.paymentStatus || 'Paid',
        groupCode: req.body.groupCode || '',
        repetitionCode: req.body.repetitionCode || ''
      };
      if (!dbData.sessions) dbData.sessions = [];
      dbData.sessions.unshift(newSession);
      saveDbData();
      res.status(201).json({ success: true, message: 'Session created successfully', session: newSession });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to create session' });
    }
  });

  app.patch('/api/sessions/:id', (req, res) => {
    try {
      const { id } = req.params;
      const sessionIndex = (dbData.sessions || []).findIndex((s: any) => s.id === id);
      if (sessionIndex === -1) {
        return res.status(404).json({ success: false, message: 'Session not found' });
      }
      dbData.sessions[sessionIndex] = {
        ...dbData.sessions[sessionIndex],
        ...req.body
      };
      saveDbData();
      res.json({ success: true, message: 'Session updated successfully', session: dbData.sessions[sessionIndex] });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update session' });
    }
  });

  // Master Schedules API
  app.get('/api/schedules', (req, res) => {
    res.json(dbData.schedules || []);
  });

  app.post('/api/schedules', (req, res) => {
    try {
      const count = (dbData.schedules?.length || 0) + 1;
      const newSchedule = {
        id: `SCH-2026-${String(count).padStart(3, '0')}`,
        title: req.body.title || 'New Repetition Schedule',
        tutorId: req.body.tutorId || 101,
        tutorName: req.body.tutorName || 'Prof. Emmanuel Nsangou',
        room: req.body.room || 'Room 101',
        onlineLink: req.body.onlineLink || '',
        days: req.body.days || ['Monday', 'Wednesday'],
        startTime: req.body.startTime || '16:00',
        endTime: req.body.endTime || '18:00',
        frequency: req.body.frequency || 'Weekly',
        recurrence: req.body.recurrence || 'Every week',
        duration: req.body.duration || '2 Hours',
        startDate: req.body.startDate || new Date().toISOString().split('T')[0],
        endDate: req.body.endDate || '2026-11-30',
        groupCode: req.body.groupCode || '',
        capacityLimit: req.body.capacityLimit || 8,
        assignedLearnerCodes: req.body.assignedLearnerCodes || [],
        assignedLearnerNames: req.body.assignedLearnerNames || []
      };

      if (!dbData.schedules) dbData.schedules = [];
      dbData.schedules.push(newSchedule);
      saveDbData();
      res.status(201).json({ success: true, message: 'Master Schedule created successfully', schedule: newSchedule });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to create schedule' });
    }
  });

  // Conflict Check API
  app.post('/api/schedules/check-conflict', (req, res) => {
    try {
      const { tutorId, room, days, startTime, endTime, groupCode, learnerCodes } = req.body;
      const conflicts: string[] = [];

      const schedules = dbData.schedules || [];
      const groups = dbData.groups || [];

      // Helper to check day overlap
      const hasDayOverlap = (days1: string[], days2: string[]) => {
        if (!days1 || !days2) return false;
        return days1.some((d: string) => days2.includes(d));
      };

      // Helper to check time overlap (assuming HH:MM format)
      const hasTimeOverlap = (s1: string, e1: string, s2: string, e2: string) => {
        if (!s1 || !e1 || !s2 || !e2) return false;
        return (s1 < e2 && e1 > s2);
      };

      schedules.forEach((sch: any) => {
        if (hasDayOverlap(days, sch.days) && hasTimeOverlap(startTime, endTime, sch.startTime, sch.endTime)) {
          // Check tutor conflict
          if (tutorId && String(sch.tutorId) === String(tutorId)) {
            conflicts.push(`TUTOR CONFLICT: Tutor is already scheduled for "${sch.title}" (${sch.groupCode || 'Individual'}) on ${sch.days.join(', ')} at ${sch.startTime}-${sch.endTime}.`);
          }
          // Check room conflict
          if (room && room !== 'Online' && sch.room?.toLowerCase() === room.toLowerCase()) {
            conflicts.push(`ROOM CONFLICT: ${room} is already booked for "${sch.title}" on ${sch.days.join(', ')} at ${sch.startTime}-${sch.endTime}.`);
          }
          // Check learner conflict
          if (learnerCodes && Array.isArray(learnerCodes) && sch.assignedLearnerCodes) {
            const overlappingLearners = learnerCodes.filter((lc: string) => sch.assignedLearnerCodes.includes(lc));
            if (overlappingLearners.length > 0) {
              conflicts.push(`LEARNER CONFLICT: Learner(s) ${overlappingLearners.join(', ')} already enrolled in session at ${sch.startTime}-${sch.endTime}.`);
            }
          }
        }
      });

      // Check group capacity conflict
      if (groupCode) {
        const targetGroup = groups.find((g: any) => g.groupCode === groupCode || g.id === groupCode);
        if (targetGroup) {
          const currentCount = (targetGroup.learners || []).length;
          const addingCount = learnerCodes ? learnerCodes.length : 1;
          if (currentCount + addingCount > targetGroup.capacity) {
            conflicts.push(`CAPACITY CONFLICT: Group ${targetGroup.groupCode} capacity exceeded! (${currentCount}/${targetGroup.capacity} enrolled, attempting to add ${addingCount}).`);
          }
        }
      }

      res.json({
        hasConflict: conflicts.length > 0,
        conflicts
      });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to run conflict check' });
    }
  });

  // Tutor Specific APIs (Authorization Enforcement)
  app.get('/api/tutor/data', (req, res) => {
    try {
      const tutorId = req.query.tutorId ? Number(req.query.tutorId) : 101;
      
      // Filter authorized groups
      const authorizedGroups = (dbData.groups || []).filter((g: any) => Number(g.tutorId) === tutorId);
      
      // Filter authorized sessions
      const authorizedSessions = (dbData.sessions || []).filter((s: any) => Number(s.tutor?.id) === tutorId);

      // Extract unique authorized learners
      const learnerMap = new Map();
      authorizedGroups.forEach((g: any) => {
        (g.learners || []).forEach((l: any) => {
          if (!learnerMap.has(l.learnerCode)) {
            learnerMap.set(l.learnerCode, { ...l, groupCode: g.groupCode, room: g.room, center: g.center });
          }
        });
      });
      authorizedSessions.forEach((s: any) => {
        if (s.learner && s.learner.code && !learnerMap.has(s.learner.code)) {
          learnerMap.set(s.learner.code, {
            learnerCode: s.learner.code,
            learnerName: s.learner.name,
            classLevel: s.learner.classLevel || 'Form 4',
            parentName: 'Jean Dupont',
            parentPhone: '+237 670 112 233',
            groupCode: s.groupCode || 'S-01'
          });
        }
      });

      const authorizedLearners = Array.from(learnerMap.values());
      const authorizedAssignments = (dbData.assignments || []).filter((a: any) => Number(a.tutorId) === tutorId);
      const authorizedMarks = dbData.marks || [];
      const authorizedReports = (dbData.reports || []).filter((r: any) => Number(r.tutorId) === tutorId);
      const authorizedMessages = (dbData.tutorMessages || []).filter((m: any) => Number(m.tutorId) === tutorId);

      res.json({
        tutor: { id: tutorId, name: 'Prof. Emmanuel Nsangou', phone: '+237 677 889 900', email: 'e.nsangou@innotech-repetition.com', subject: 'Mathematics & Physics-Chemistry' },
        groups: authorizedGroups,
        sessions: authorizedSessions,
        learners: authorizedLearners,
        assignments: authorizedAssignments,
        marks: authorizedMarks,
        reports: authorizedReports,
        messages: authorizedMessages
      });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch tutor data' });
    }
  });

  // FINANCE & PAYMENTS CORE APIs
  // 1. Payments
  app.get('/api/finance/payments', (req, res) => {
    let list = dbData.payments || [];
    const { parentId, status, method, repetitionCode } = req.query;
    if (parentId) list = list.filter((p: any) => String(p.parentId) === String(parentId));
    if (status) list = list.filter((p: any) => p.status === status);
    if (method) list = list.filter((p: any) => p.method === method);
    if (repetitionCode) list = list.filter((p: any) => p.repetitionCode === repetitionCode);
    res.json(list);
  });

  app.post('/api/finance/payments', (req, res) => {
    try {
      const { parentName, parentId, learnerName, repetitionCode, amount, currency, method, transactionRef, notes, status } = req.body;
      if (!parentName || !amount || !method) {
        return res.status(400).json({ success: false, message: 'Parent name, amount, and payment method are required.' });
      }

      const count = (dbData.payments?.length || 0) + 1;
      const payId = `PAY-2026-${String(count).padStart(3, '0')}`;
      const payStatus = status || 'Confirmed';
      const receiptNo = payStatus === 'Confirmed' ? `RCT-2026-${String(count).padStart(3, '0')}` : undefined;

      const newPayment = {
        id: payId,
        parentName,
        parentId: parentId || 1,
        learnerName: learnerName || 'Learner',
        repetitionCode: repetitionCode || 'REP-2026-001',
        amount: Number(amount),
        currency: currency || 'XAF',
        method,
        transactionRef: transactionRef || `REF-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toISOString().split('T')[0],
        status: payStatus,
        receiptNumber: receiptNo,
        notes: notes || ''
      };

      if (!dbData.payments) dbData.payments = [];
      dbData.payments.unshift(newPayment);

      // Auto-generate receipt if confirmed
      if (payStatus === 'Confirmed') {
        const newReceipt = {
          id: receiptNo,
          receiptNumber: receiptNo,
          paymentId: payId,
          invoiceNumber: `INV-2026-${String(count).padStart(3, '0')}`,
          parentName,
          learnerName: learnerName || 'Learner',
          amount: Number(amount),
          currency: currency || 'XAF',
          method,
          date: new Date().toISOString().split('T')[0],
          transactionRef: newPayment.transactionRef,
          centerName: 'INNOTECH REPETITION CENTER (ITECHS REPCEN)',
          branding: {
            centerName: 'INNOTECH REPETITION CENTER (ITECHS REPCEN)',
            address: 'Rue des Palmiers, Akwa / Bonapriso, Douala, Cameroon',
            phone: '+237 677 889 900 / +237 699 112 233',
            email: 'finance@innotech-repetition.com'
          }
        };
        if (!dbData.receipts) dbData.receipts = [];
        dbData.receipts.unshift(newReceipt);
      }

      // Audit Log
      const auditEntry = {
        id: `AUD-${Date.now()}`,
        action: 'PAYMENT_RECORDED',
        performedBy: 'Finance Manager / Parent',
        role: 'user',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        details: `Recorded payment ${payId} of ${amount} ${currency || 'XAF'} via ${method} (${payStatus}).`
      };
      if (!dbData.auditLogs) dbData.auditLogs = [];
      dbData.auditLogs.unshift(auditEntry);

      saveDbData();
      res.status(201).json({ success: true, message: 'Payment recorded successfully', payment: newPayment });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to record payment' });
    }
  });

  app.patch('/api/finance/payments/:id', (req, res) => {
    try {
      const { id } = req.params;
      const { status, notes } = req.body;
      const payIdx = (dbData.payments || []).findIndex((p: any) => p.id === id);
      if (payIdx === -1) return res.status(404).json({ success: false, message: 'Payment not found' });

      dbData.payments[payIdx].status = status || dbData.payments[payIdx].status;
      if (notes) dbData.payments[payIdx].notes = notes;

      // Audit Log
      const auditEntry = {
        id: `AUD-${Date.now()}`,
        action: 'PAYMENT_STATUS_UPDATED',
        performedBy: 'Admin Superuser',
        role: 'admin',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        details: `Updated payment ${id} status to ${status}.`
      };
      if (!dbData.auditLogs) dbData.auditLogs = [];
      dbData.auditLogs.unshift(auditEntry);

      saveDbData();
      res.json({ success: true, message: 'Payment status updated', payment: dbData.payments[payIdx] });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update payment' });
    }
  });

  // 2. Invoices
  app.get('/api/finance/invoices', (req, res) => {
    let list = dbData.invoices || [];
    const { parentId } = req.query;
    if (parentId) list = list.filter((i: any) => String(i.parentId) === String(parentId));
    res.json(list);
  });

  app.post('/api/finance/invoices', (req, res) => {
    try {
      const count = (dbData.invoices?.length || 0) + 1;
      const invNum = `INV-2026-${String(count).padStart(3, '0')}`;
      const amount = Number(req.body.amount || 90000);
      const discount = Number(req.body.discount || 0);
      const amountPaid = Number(req.body.amountPaid || 0);
      const amountDue = Math.max(0, amount - discount - amountPaid);

      let payStatus: 'Unpaid' | 'Partially_Paid' | 'Paid' | 'Overdue' = 'Unpaid';
      if (amountDue === 0) payStatus = 'Paid';
      else if (amountPaid > 0) payStatus = 'Partially_Paid';

      const newInvoice = {
        id: invNum,
        invoiceNumber: invNum,
        parentName: req.body.parentName || 'Parent Name',
        parentId: req.body.parentId || 1,
        learnerName: req.body.learnerName || 'Learner Name',
        repetitionCode: req.body.repetitionCode || 'REP-2026-001',
        service: req.body.service || 'Standard Repetition',
        packageName: req.body.packageName || 'Monthly Service Package',
        amount,
        discount,
        amountPaid,
        amountDue,
        paymentStatus: payStatus,
        issueDate: req.body.issueDate || new Date().toISOString().split('T')[0],
        dueDate: req.body.dueDate || '2026-08-20',
        paymentInfo: 'MTN MoMo: +237 677 889 900 / Orange Money: +237 699 000 111 / UBA Bank: 01002349012',
        branding: {
          centerName: 'INNOTECH REPETITION CENTER (ITECHS REPCEN)',
          address: 'Rue des Palmiers, Akwa / Bonapriso, Douala, Cameroon',
          phone: '+237 677 889 900 / +237 699 112 233',
          email: 'finance@innotech-repetition.com'
        }
      };

      if (!dbData.invoices) dbData.invoices = [];
      dbData.invoices.unshift(newInvoice);

      // Audit Log
      const auditEntry = {
        id: `AUD-${Date.now()}`,
        action: 'INVOICE_GENERATED',
        performedBy: 'Billing Officer',
        role: 'admin',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        details: `Generated Invoice ${invNum} for ${newInvoice.parentName} (${newInvoice.amountDue} XAF due).`
      };
      if (!dbData.auditLogs) dbData.auditLogs = [];
      dbData.auditLogs.unshift(auditEntry);

      saveDbData();
      res.status(201).json({ success: true, message: 'Invoice generated successfully', invoice: newInvoice });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to create invoice' });
    }
  });

  // 3. Receipts
  app.get('/api/finance/receipts', (req, res) => {
    res.json(dbData.receipts || []);
  });

  // 4. Expenses
  app.get('/api/finance/expenses', (req, res) => {
    res.json(dbData.expenses || []);
  });

  app.post('/api/finance/expenses', (req, res) => {
    try {
      const { category, description, amount, currency, date, paidTo, reference, recordedBy } = req.body;
      if (!category || !description || !amount) {
        return res.status(400).json({ success: false, message: 'Category, description, and amount are required.' });
      }

      const count = (dbData.expenses?.length || 0) + 1;
      const expId = `EXP-2026-${String(count).padStart(3, '0')}`;

      const newExpense = {
        id: expId,
        category,
        description,
        amount: Number(amount),
        currency: currency || 'XAF',
        date: date || new Date().toISOString().split('T')[0],
        paidTo: paidTo || 'N/A',
        reference: reference || `REF-${Math.floor(1000 + Math.random() * 9000)}`,
        recordedBy: recordedBy || 'Admin Superuser'
      };

      if (!dbData.expenses) dbData.expenses = [];
      dbData.expenses.unshift(newExpense);

      // Audit Log
      const auditEntry = {
        id: `AUD-${Date.now()}`,
        action: 'EXPENSE_RECORDED',
        performedBy: newExpense.recordedBy,
        role: 'admin',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        details: `Recorded expense ${expId} [${category}] of ${amount} XAF: ${description}`
      };
      if (!dbData.auditLogs) dbData.auditLogs = [];
      dbData.auditLogs.unshift(auditEntry);

      saveDbData();
      res.status(201).json({ success: true, message: 'Expense recorded successfully', expense: newExpense });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to record expense' });
    }
  });

  app.delete('/api/finance/expenses/:id', (req, res) => {
    try {
      const { id } = req.params;
      const expIdx = (dbData.expenses || []).findIndex((e: any) => e.id === id);
      if (expIdx === -1) return res.status(404).json({ success: false, message: 'Expense not found' });

      const deleted = dbData.expenses.splice(expIdx, 1)[0];

      // Audit Log
      const auditEntry = {
        id: `AUD-${Date.now()}`,
        action: 'EXPENSE_DELETED',
        performedBy: 'Admin Superuser',
        role: 'admin',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        details: `Deleted expense record ${id} (${deleted.amount} XAF - ${deleted.description})`
      };
      if (!dbData.auditLogs) dbData.auditLogs = [];
      dbData.auditLogs.unshift(auditEntry);

      saveDbData();
      res.json({ success: true, message: 'Expense deleted successfully' });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to delete expense' });
    }
  });

  // 5. Earnings & Summary Calculation
  app.get('/api/finance/summary', (req, res) => {
    try {
      const { period } = req.query; // 'Daily' | 'Weekly' | 'Monthly' | 'Yearly'
      const invoices = dbData.invoices || [];
      const payments = dbData.payments || [];
      const expenses = dbData.expenses || [];

      // Calculate totals
      const expectedRevenue = invoices.reduce((acc: number, inv: any) => acc + (inv.amount - (inv.discount || 0)), 0);
      const receivedRevenue = payments.filter((p: any) => p.status === 'Confirmed').reduce((acc: number, p: any) => acc + Number(p.amount), 0);
      const outstandingRevenue = invoices.reduce((acc: number, inv: any) => acc + Number(inv.amountDue || 0), 0);
      const totalExpenses = expenses.reduce((acc: number, exp: any) => acc + Number(exp.amount), 0);
      const netEarnings = receivedRevenue - totalExpenses;

      res.json({
        period: period || 'Monthly',
        expectedRevenue,
        receivedRevenue,
        outstandingRevenue,
        totalExpenses,
        netEarnings
      });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to calculate financial summary' });
    }
  });

  // 6. Audit Logs
  app.get('/api/finance/audit-logs', (req, res) => {
    res.json(dbData.auditLogs || []);
  });


  app.post('/api/tutor/assignments', (req, res) => {
    try {
      const count = (dbData.assignments?.length || 0) + 1;
      const newAsg = {
        id: `ASG-2026-${String(count).padStart(3, '0')}`,
        tutorId: req.body.tutorId || 101,
        tutorName: req.body.tutorName || 'Prof. Emmanuel Nsangou',
        title: req.body.title || 'Homework Drill',
        groupCode: req.body.groupCode || 'S-01',
        subject: req.body.subject || 'Mathematics',
        dueDate: req.body.dueDate || '2026-08-15',
        maxScore: req.body.maxScore || 20,
        instructions: req.body.instructions || '',
        createdAt: new Date().toISOString().split('T')[0]
      };
      if (!dbData.assignments) dbData.assignments = [];
      dbData.assignments.unshift(newAsg);
      saveDbData();
      res.status(201).json({ success: true, message: 'Assignment created successfully', assignment: newAsg });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to create assignment' });
    }
  });

  app.post('/api/tutor/marks', (req, res) => {
    try {
      const count = (dbData.marks?.length || 0) + 1;
      const newMark = {
        id: `MRK-2026-${String(count).padStart(3, '0')}`,
        assignmentId: req.body.assignmentId || 'ASG-2026-001',
        assignmentTitle: req.body.assignmentTitle || 'Assignment',
        learnerCode: req.body.learnerCode || 'LRN-2026-001',
        learnerName: req.body.learnerName || 'Marc Dupont',
        score: req.body.score || 15,
        maxScore: req.body.maxScore || 20,
        feedback: req.body.feedback || '',
        date: new Date().toISOString().split('T')[0]
      };
      if (!dbData.marks) dbData.marks = [];
      dbData.marks.unshift(newMark);
      saveDbData();
      res.status(201).json({ success: true, message: 'Grade saved successfully', mark: newMark });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to record grade' });
    }
  });

  app.post('/api/tutor/reports', (req, res) => {
    try {
      const count = (dbData.reports?.length || 0) + 1;
      const newRpt = {
        id: `RPT-2026-${String(count).padStart(3, '0')}`,
        tutorId: req.body.tutorId || 101,
        tutorName: req.body.tutorName || 'Prof. Emmanuel Nsangou',
        learnerCode: req.body.learnerCode || 'LRN-2026-001',
        learnerName: req.body.learnerName || 'Marc Dupont',
        month: req.body.month || 'August 2026',
        overallProgress: req.body.overallProgress || 'Good',
        attendanceRate: req.body.attendanceRate || '100%',
        strengths: req.body.strengths || '',
        areasForImprovement: req.body.areasForImprovement || '',
        pedagogicalPlan: req.body.pedagogicalPlan || '',
        createdAt: new Date().toISOString().split('T')[0]
      };
      if (!dbData.reports) dbData.reports = [];
      dbData.reports.unshift(newRpt);
      saveDbData();
      res.status(201).json({ success: true, message: 'Progress report generated', report: newRpt });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to generate report' });
    }
  });

  // ========================================================
  // IRC CONNECT & NOTIFICATION SYSTEM API ROUTES (PROMPT 08)
  // ========================================================

  // 1. Get Chat Threads filtered by Role & Permission
  app.get('/api/communication/threads', (req, res) => {
    try {
      const { role } = req.query; // 'Parent' | 'Center' | 'Admin' | 'Tutor' | 'SuperAdmin'
      let threads = dbData.chatThreads || [];

      if (role) {
        // Enforce channel permissions matrix
        threads = threads.filter((t: any) => {
          if (role === 'Parent') {
            return t.channelType === 'Parent_Center' || t.channelType === 'Parent_Admin';
          }
          if (role === 'Tutor') {
            return t.channelType === 'Admin_Tutor';
          }
          if (role === 'Admin') {
            return t.channelType === 'Parent_Admin' || t.channelType === 'Admin_Tutor' || t.channelType === 'SuperAdmin_Admin';
          }
          if (role === 'SuperAdmin') {
            return t.channelType === 'SuperAdmin_Admin' || t.channelType === 'Parent_Admin' || t.channelType === 'Admin_Tutor';
          }
          if (role === 'Center') {
            return t.channelType === 'Parent_Center';
          }
          return true;
        });
      }

      res.json(threads);
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch chat threads' });
    }
  });

  // 2. Get Messages for Thread
  app.get('/api/communication/messages/:threadId', (req, res) => {
    try {
      const { threadId } = req.params;
      const messages = (dbData.chatMessages || []).filter((m: any) => m.threadId === threadId);
      
      // Automatically mark messages as read
      let updated = false;
      dbData.chatMessages.forEach((m: any) => {
        if (m.threadId === threadId && !m.isRead) {
          m.isRead = true;
          updated = true;
        }
      });
      if (updated) {
        // Reset unread count for thread
        const th = (dbData.chatThreads || []).find((t: any) => t.id === threadId);
        if (th) th.unreadCount = 0;
        saveDbData();
      }

      res.json(messages);
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch messages' });
    }
  });

  // 3. Send Message
  app.post('/api/communication/messages', (req, res) => {
    try {
      const { threadId, senderRole, senderName, receiverRole, receiverName, type, text, mediaUrl, fileName, fileSize, voiceDurationSec, linkUrl, sessionInfo, paymentInfo } = req.body;
      
      const msgCount = (dbData.chatMessages?.length || 0) + 1;
      const newMsg = {
        id: `MSG-${String(msgCount).padStart(3, '0')}`,
        threadId: threadId || 'TH-001',
        senderRole: senderRole || 'Parent',
        senderName: senderName || 'User',
        receiverRole: receiverRole || 'Center',
        receiverName: receiverName || 'Center Admin',
        type: type || 'text',
        text: text || '',
        mediaUrl,
        fileName,
        fileSize,
        voiceDurationSec,
        linkUrl,
        sessionInfo,
        paymentInfo,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        isRead: false
      };

      if (!dbData.chatMessages) dbData.chatMessages = [];
      dbData.chatMessages.push(newMsg);

      // Update Thread
      const thread = (dbData.chatThreads || []).find((t: any) => t.id === threadId);
      if (thread) {
        thread.lastMessage = text || `[${type.toUpperCase()} Attachment]`;
        thread.lastUpdated = newMsg.timestamp;
        thread.unreadCount = (thread.unreadCount || 0) + 1;
      }

      // Automatically create a Notification for receiver
      const ntfCount = (dbData.notifications?.length || 0) + 1;
      const newNotification = {
        id: `NTF-${String(ntfCount).padStart(3, '0')}`,
        recipientRole: receiverRole || 'Center',
        recipientName: receiverName || 'Center Admin',
        trigger: 'new_message',
        title: `New Message from ${senderName}`,
        message: text.length > 80 ? text.substring(0, 77) + '...' : text,
        category: 'Message',
        isRead: false,
        isImportant: false,
        timestamp: newMsg.timestamp,
        deliveryChannels: ['in_app', 'push'],
        actionLink: `/chat/${threadId}`
      };
      if (!dbData.notifications) dbData.notifications = [];
      dbData.notifications.unshift(newNotification);

      saveDbData();
      res.status(201).json({ success: true, message: newMsg, notification: newNotification });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to send message' });
    }
  });

  // 4. External Channel Configuration API
  app.get('/api/communication/external-channels', (req, res) => {
    res.json(dbData.externalChannels || []);
  });

  app.patch('/api/communication/external-channels/:id', (req, res) => {
    try {
      const { id } = req.params;
      const channel = (dbData.externalChannels || []).find((c: any) => c.id === id);
      if (!channel) return res.status(404).json({ success: false, message: 'Channel not found' });

      Object.assign(channel, req.body, { lastUpdated: new Date().toISOString().split('T')[0] });

      // Audit Log
      if (!dbData.auditLogs) dbData.auditLogs = [];
      dbData.auditLogs.unshift({
        id: `AUD-${Date.now()}`,
        action: 'EXTERNAL_CHANNEL_UPDATED',
        performedBy: 'Super Admin',
        role: 'SuperAdmin',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        details: `Updated external channel ${channel.channel} (Enabled: ${channel.enabled}, Provider: ${channel.provider})`
      });

      saveDbData();
      res.json({ success: true, channel });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update channel' });
    }
  });

  // 5. Notifications API
  app.get('/api/notifications', (req, res) => {
    try {
      const { role, user } = req.query;
      let ntfs = dbData.notifications || [];

      if (role) {
        ntfs = ntfs.filter((n: any) => n.recipientRole === role || n.recipientRole === 'Center');
      }

      res.json(ntfs);
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch notifications' });
    }
  });

  app.patch('/api/notifications/:id/read', (req, res) => {
    try {
      const { id } = req.params;
      const ntf = (dbData.notifications || []).find((n: any) => n.id === id);
      if (!ntf) return res.status(404).json({ success: false, message: 'Notification not found' });

      ntf.isRead = req.body.isRead !== undefined ? req.body.isRead : true;
      saveDbData();
      res.json({ success: true, notification: ntf });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to mark notification as read' });
    }
  });

  app.post('/api/notifications/read-all', (req, res) => {
    try {
      const { role } = req.body;
      (dbData.notifications || []).forEach((n: any) => {
        if (!role || n.recipientRole === role || n.recipientRole === 'Center') {
          n.isRead = true;
        }
      });
      saveDbData();
      res.json({ success: true, message: 'All notifications marked as read' });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to mark all as read' });
    }
  });

  app.delete('/api/notifications/:id', (req, res) => {
    try {
      const { id } = req.params;
      const index = (dbData.notifications || []).findIndex((n: any) => n.id === id);
      if (index === -1) return res.status(404).json({ success: false, message: 'Notification not found' });

      dbData.notifications.splice(index, 1);
      saveDbData();
      res.json({ success: true, message: 'Notification deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to delete notification' });
    }
  });

  app.post('/api/notifications/trigger', (req, res) => {
    try {
      const { recipientRole, recipientName, trigger, title, message, category, isImportant, deliveryChannels, actionLink } = req.body;

      const ntfCount = (dbData.notifications?.length || 0) + 1;
      const newNtf = {
        id: `NTF-${String(ntfCount).padStart(3, '0')}`,
        recipientRole: recipientRole || 'Parent',
        recipientName: recipientName || 'All Users',
        trigger: trigger || 'new_announcement',
        title: title || 'System Announcement',
        message: message || '',
        category: category || 'General',
        isRead: false,
        isImportant: !!isImportant,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        deliveryChannels: deliveryChannels || ['in_app'],
        actionLink
      };

      if (!dbData.notifications) dbData.notifications = [];
      dbData.notifications.unshift(newNtf);
      saveDbData();

      res.status(201).json({ success: true, notification: newNtf });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to trigger notification' });
    }
  });

  // ========================================================
  // CONTENT MANAGEMENT SYSTEM (CMS) API ROUTES (PROMPT 09)
  // ========================================================

  // 1. NEWS & ARTICLES API
  app.get('/api/cms/news', (req, res) => {
    try {
      const { status, category, language, featured } = req.query;
      let items = dbData.news || [];

      if (status) {
        items = items.filter((i: any) => i.status === status);
      }
      if (category) {
        items = items.filter((i: any) => i.category === category);
      }
      if (language && language !== 'all') {
        items = items.filter((i: any) => i.language === 'all' || i.language === language);
      }
      if (featured === 'true') {
        items = items.filter((i: any) => i.featured === true);
      }

      res.json(items);
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch news items' });
    }
  });

  app.post('/api/cms/news', (req, res) => {
    try {
      const { title, subtitle, image, content, category, author, date, status, scheduledAt, featured, language } = req.body;
      
      const newsCount = (dbData.news?.length || 0) + 1;
      const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
      const newItem = {
        id: `NEWS-${String(newsCount).padStart(3, '0')}`,
        title: title || 'Untitled News Article',
        subtitle: subtitle || '',
        image: image || 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop',
        content: content || '',
        category: category || 'News',
        author: author || 'Center Admin',
        date: date || new Date().toISOString().split('T')[0],
        status: status || 'Published',
        scheduledAt: scheduledAt || undefined,
        featured: !!featured,
        language: language || 'all',
        createdAt: now,
        updatedAt: now
      };

      if (!dbData.news) dbData.news = [];
      dbData.news.unshift(newItem);

      // Audit Log
      if (!dbData.auditLogs) dbData.auditLogs = [];
      dbData.auditLogs.unshift({
        id: `AUD-${Date.now()}`,
        action: 'NEWS_CREATED',
        performedBy: author || 'Super Admin',
        role: 'SuperAdmin',
        timestamp: now,
        details: `Published/Created CMS News: "${newItem.title}" (${newItem.category})`
      });

      saveDbData();
      res.status(201).json({ success: true, item: newItem });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to create news item' });
    }
  });

  app.put('/api/cms/news/:id', (req, res) => {
    try {
      const { id } = req.params;
      const index = (dbData.news || []).findIndex((n: any) => n.id === id);
      if (index === -1) return res.status(404).json({ success: false, message: 'News item not found' });

      const updated = {
        ...dbData.news[index],
        ...req.body,
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };

      dbData.news[index] = updated;

      // Audit Log
      if (!dbData.auditLogs) dbData.auditLogs = [];
      dbData.auditLogs.unshift({
        id: `AUD-${Date.now()}`,
        action: 'NEWS_UPDATED',
        performedBy: req.body.author || 'Super Admin',
        role: 'SuperAdmin',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        details: `Updated CMS News ID ${id}: "${updated.title}"`
      });

      saveDbData();
      res.json({ success: true, item: updated });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update news item' });
    }
  });

  app.delete('/api/cms/news/:id', (req, res) => {
    try {
      const { id } = req.params;
      const index = (dbData.news || []).findIndex((n: any) => n.id === id);
      if (index === -1) return res.status(404).json({ success: false, message: 'News item not found' });

      const deletedTitle = dbData.news[index].title;
      dbData.news.splice(index, 1);

      // Audit Log
      if (!dbData.auditLogs) dbData.auditLogs = [];
      dbData.auditLogs.unshift({
        id: `AUD-${Date.now()}`,
        action: 'NEWS_DELETED',
        performedBy: 'Super Admin',
        role: 'SuperAdmin',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        details: `Deleted CMS News ID ${id}: "${deletedTitle}"`
      });

      saveDbData();
      res.json({ success: true, message: 'News item deleted successfully' });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to delete news item' });
    }
  });

  // 2. CENTER ANNOUNCEMENTS API
  app.get('/api/cms/announcements', (req, res) => {
    try {
      const { status, priority, language } = req.query;
      let items = dbData.cmsAnnouncements || [];

      if (status) {
        items = items.filter((a: any) => a.status === status);
      }
      if (priority) {
        items = items.filter((a: any) => a.priority === priority);
      }
      if (language && language !== 'all') {
        items = items.filter((a: any) => a.language === 'all' || a.language === language);
      }

      res.json(items);
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch CMS announcements' });
    }
  });

  app.post('/api/cms/announcements', (req, res) => {
    try {
      const { title, content, type, priority, status, scheduledAt, language, author, startDate, endDate } = req.body;

      const ancCount = (dbData.cmsAnnouncements?.length || 0) + 1;
      const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
      const newAnc = {
        id: `ANC-${String(ancCount).padStart(3, '0')}`,
        title: title || 'Center Announcement',
        content: content || '',
        type: type || 'Important center message',
        priority: priority || 'Normal',
        status: status || 'Published',
        scheduledAt,
        language: language || 'all',
        author: author || 'Center Administration',
        startDate,
        endDate,
        createdAt: now,
        updatedAt: now
      };

      if (!dbData.cmsAnnouncements) dbData.cmsAnnouncements = [];
      dbData.cmsAnnouncements.unshift(newAnc);

      // Audit Log
      if (!dbData.auditLogs) dbData.auditLogs = [];
      dbData.auditLogs.unshift({
        id: `AUD-${Date.now()}`,
        action: 'ANNOUNCEMENT_CREATED',
        performedBy: author || 'Super Admin',
        role: 'SuperAdmin',
        timestamp: now,
        details: `Created Announcement: "${newAnc.title}" [Priority: ${newAnc.priority}]`
      });

      saveDbData();
      res.status(201).json({ success: true, announcement: newAnc });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to create announcement' });
    }
  });

  app.put('/api/cms/announcements/:id', (req, res) => {
    try {
      const { id } = req.params;
      const index = (dbData.cmsAnnouncements || []).findIndex((a: any) => a.id === id);
      if (index === -1) return res.status(404).json({ success: false, message: 'Announcement not found' });

      const updated = {
        ...dbData.cmsAnnouncements[index],
        ...req.body,
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };

      dbData.cmsAnnouncements[index] = updated;
      saveDbData();
      res.json({ success: true, announcement: updated });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update announcement' });
    }
  });

  app.delete('/api/cms/announcements/:id', (req, res) => {
    try {
      const { id } = req.params;
      const index = (dbData.cmsAnnouncements || []).findIndex((a: any) => a.id === id);
      if (index === -1) return res.status(404).json({ success: false, message: 'Announcement not found' });

      dbData.cmsAnnouncements.splice(index, 1);
      saveDbData();
      res.json({ success: true, message: 'Announcement deleted successfully' });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to delete announcement' });
    }
  });

  // 3. FAQ API
  app.get('/api/cms/faqs', (req, res) => {
    try {
      const { status, category, language } = req.query;
      let items = dbData.faqs || [];

      if (status) {
        items = items.filter((f: any) => f.status === status);
      }
      if (category) {
        items = items.filter((f: any) => f.category === category);
      }
      if (language && language !== 'all') {
        items = items.filter((f: any) => f.language === 'all' || f.language === language);
      }

      // Sort by display order
      items.sort((a: any, b: any) => (a.displayOrder || 0) - (b.displayOrder || 0));

      res.json(items);
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch FAQs' });
    }
  });

  app.post('/api/cms/faqs', (req, res) => {
    try {
      const { question, answer, category, language, status, displayOrder } = req.body;

      const faqCount = (dbData.faqs?.length || 0) + 1;
      const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
      const newFaq = {
        id: `FAQ-${String(faqCount).padStart(3, '0')}`,
        question: question || 'Sample Question',
        answer: answer || 'Sample Answer',
        category: category || 'General',
        language: language || 'all',
        status: status || 'Published',
        displayOrder: displayOrder !== undefined ? Number(displayOrder) : faqCount,
        createdAt: now,
        updatedAt: now
      };

      if (!dbData.faqs) dbData.faqs = [];
      dbData.faqs.push(newFaq);

      saveDbData();
      res.status(201).json({ success: true, faq: newFaq });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to create FAQ' });
    }
  });

  app.put('/api/cms/faqs/:id', (req, res) => {
    try {
      const { id } = req.params;
      const index = (dbData.faqs || []).findIndex((f: any) => f.id === id);
      if (index === -1) return res.status(404).json({ success: false, message: 'FAQ not found' });

      const updated = {
        ...dbData.faqs[index],
        ...req.body,
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };

      dbData.faqs[index] = updated;
      saveDbData();
      res.json({ success: true, faq: updated });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update FAQ' });
    }
  });

  app.delete('/api/cms/faqs/:id', (req, res) => {
    try {
      const { id } = req.params;
      const index = (dbData.faqs || []).findIndex((f: any) => f.id === id);
      if (index === -1) return res.status(404).json({ success: false, message: 'FAQ not found' });

      dbData.faqs.splice(index, 1);
      saveDbData();
      res.json({ success: true, message: 'FAQ deleted successfully' });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to delete FAQ' });
    }
  });

  // 4. PUBLIC PAGES CMS API
  app.get('/api/cms/public-pages', (req, res) => {
    try {
      res.json(dbData.publicPages || []);
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch public pages info' });
    }
  });

  app.post('/api/cms/public-pages', (req, res) => {
    try {
      const { sectionKey, title, subtitle, content, bannerImage, metaData, language, updatedBy } = req.body;
      const now = new Date().toISOString().replace('T', ' ').substring(0, 19);

      let existing = (dbData.publicPages || []).find((p: any) => p.sectionKey === sectionKey);
      if (existing) {
        Object.assign(existing, {
          title: title !== undefined ? title : existing.title,
          subtitle: subtitle !== undefined ? subtitle : existing.subtitle,
          content: content !== undefined ? content : existing.content,
          bannerImage: bannerImage !== undefined ? bannerImage : existing.bannerImage,
          metaData: metaData !== undefined ? metaData : existing.metaData,
          language: language !== undefined ? language : existing.language,
          updatedBy: updatedBy || 'SuperAdmin',
          updatedAt: now
        });
      } else {
        const pageCount = (dbData.publicPages?.length || 0) + 1;
        existing = {
          id: `PUB-${String(pageCount).padStart(3, '0')}`,
          sectionKey: sectionKey || 'custom_section',
          title: title || 'Public Section',
          subtitle: subtitle || '',
          content: content || '',
          bannerImage,
          metaData,
          language: language || 'all',
          updatedBy: updatedBy || 'SuperAdmin',
          updatedAt: now
        };
        if (!dbData.publicPages) dbData.publicPages = [];
        dbData.publicPages.push(existing);
      }

      saveDbData();
      res.json({ success: true, page: existing });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to save public page info' });
    }
  });

  app.put('/api/cms/public-pages/:id', (req, res) => {
    try {
      const { id } = req.params;
      const index = (dbData.publicPages || []).findIndex((p: any) => p.id === id);
      if (index === -1) return res.status(404).json({ success: false, message: 'Section not found' });

      const updated = {
        ...dbData.publicPages[index],
        ...req.body,
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };

      dbData.publicPages[index] = updated;
      saveDbData();
      res.json({ success: true, page: updated });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update public page section' });
    }
  });

  // ==========================================
  // PLANS, SUBSCRIPTIONS & LIMIT ENFORCEMENT APIs (PROMPT 10)
  // ==========================================

  // Usage stats calculator helper
  function calculateCurrentUsage() {
    const centersCount = dbData.centers ? dbData.centers.length : 1;
    const adminsCount = dbData.users ? dbData.users.filter((u: any) => u.role === 'admin' || u.role === 'SuperAdmin').length : 1;
    const parentsCount = dbData.parents ? dbData.parents.length : 1;
    const learnersCount = dbData.learners ? dbData.learners.length : 2;
    const repetitionsCount = dbData.requests ? dbData.requests.length : 1;
    const storageMBUsed = 42; // Simulated storage usage in MB

    return {
      centersCount,
      adminsCount,
      parentsCount,
      learnersCount,
      repetitionsCount,
      storageMBUsed
    };
  }

  // Get current active center subscription & plan
  function getActivePlanInfo() {
    const subscriptions = dbData.subscriptions || [];
    const activeSub = subscriptions.find((s: any) => s.status === 'Active' || s.status === 'Trial') || subscriptions[0];
    const plans = dbData.plans || [];
    
    let plan = null;
    if (activeSub) {
      plan = plans.find((p: any) => p.id === activeSub.planId || p.code === activeSub.planCode);
    }
    if (!plan) {
      plan = plans.find((p: any) => p.code === 'PRO') || plans[0];
    }

    return {
      subscription: activeSub || {
        id: 'SUB-2026-DEFAULT',
        centerId: 'CTR-001',
        centerName: 'INNOTECH REPETITION CENTER (ITECHS REPCEN)',
        planId: plan?.id || 'PLAN-PRO',
        planCode: plan?.code || 'PRO',
        planName: plan?.name || 'Pro Center',
        price: plan?.price || 25000,
        currency: 'XAF',
        billingCycle: 'Monthly',
        status: 'Active',
        startDate: '2026-08-01',
        endDate: '2026-09-01',
        autoRenew: true
      },
      plan
    };
  }

  // Helper function to check limit for a resource
  function checkResourceLimit(resource: 'learners' | 'parents' | 'admins' | 'centers' | 'repetitions' | 'storage', increment: number = 1) {
    const { plan } = getActivePlanInfo();
    const usage = calculateCurrentUsage();

    if (!plan || !plan.limits) {
      return { allowed: true, resource, currentUsage: 0, limit: -1 };
    }

    let currentUsage = 0;
    let limit = -1;

    if (resource === 'learners') {
      currentUsage = usage.learnersCount;
      limit = plan.limits.maxLearners;
    } else if (resource === 'parents') {
      currentUsage = usage.parentsCount;
      limit = plan.limits.maxParents;
    } else if (resource === 'admins') {
      currentUsage = usage.adminsCount;
      limit = plan.limits.maxAdmins;
    } else if (resource === 'centers') {
      currentUsage = usage.centersCount;
      limit = plan.limits.maxCenters;
    } else if (resource === 'repetitions') {
      currentUsage = usage.repetitionsCount;
      limit = plan.limits.maxRepetitions;
    } else if (resource === 'storage') {
      currentUsage = usage.storageMBUsed;
      limit = plan.limits.maxStorageMB;
    }

    // -1 means unlimited
    if (limit !== -1 && limit !== undefined && (currentUsage + increment) > limit) {
      return {
        allowed: false,
        resource,
        currentUsage,
        limit,
        planName: plan.name,
        planCode: plan.code,
        message: `Plan Limit Enforced! Your current active plan "${plan.name}" permits a maximum of ${limit} ${resource}. You currently have ${currentUsage}. Please upgrade your subscription plan to add more ${resource}.`
      };
    }

    return {
      allowed: true,
      resource,
      currentUsage,
      limit,
      planName: plan.name,
      planCode: plan.code
    };
  }

  // 1. PLANS API
  app.get('/api/plans', (req, res) => {
    try {
      let plans = dbData.plans || [];
      const { status } = req.query;
      if (status) {
        plans = plans.filter((p: any) => p.status === status);
      }
      res.json(plans);
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch plans' });
    }
  });

  app.post('/api/plans', (req, res) => {
    try {
      const { name, code, description, price, currency, billingCycle, features, limits, status, isPopular } = req.body;
      if (!name) {
        return res.status(400).json({ success: false, message: 'Plan name is required.' });
      }

      const planCode = code ? code.trim().toUpperCase() : name.toUpperCase().replace(/[^A-Z0-9]/g, '');
      const planId = `PLAN-${planCode}`;
      const now = new Date().toISOString().replace('T', ' ').substring(0, 19);

      const newPlan = {
        id: planId,
        code: planCode,
        name,
        description: description || '',
        price: Number(price) || 0,
        currency: currency || 'XAF',
        billingCycle: billingCycle || 'Monthly',
        features: features || {
          chat: true,
          reports: true,
          financeFeatures: true,
          advertisements: false,
          offlineStorage: true,
          backup: true,
          advancedAnalytics: false
        },
        limits: limits || {
          maxCenters: 1,
          maxAdmins: 3,
          maxParents: 20,
          maxLearners: 20,
          maxRepetitions: 50,
          maxStorageMB: 1000
        },
        status: status || 'Published',
        isPopular: !!isPopular,
        createdAt: now,
        updatedAt: now
      };

      if (!dbData.plans) dbData.plans = [];
      dbData.plans.push(newPlan);
      saveDbData();

      res.status(201).json({ success: true, message: 'Plan created successfully', plan: newPlan });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to create plan' });
    }
  });

  app.put('/api/plans/:id', (req, res) => {
    try {
      const { id } = req.params;
      const index = (dbData.plans || []).findIndex((p: any) => p.id === id || p.code === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Plan not found' });
      }

      const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
      const existing = dbData.plans[index];

      const updated = {
        ...existing,
        ...req.body,
        features: req.body.features ? { ...existing.features, ...req.body.features } : existing.features,
        limits: req.body.limits ? { ...existing.limits, ...req.body.limits } : existing.limits,
        updatedAt: now
      };

      dbData.plans[index] = updated;
      saveDbData();
      res.json({ success: true, message: 'Plan updated successfully', plan: updated });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update plan' });
    }
  });

  app.post('/api/plans/:id/status', (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const index = (dbData.plans || []).findIndex((p: any) => p.id === id || p.code === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Plan not found' });
      }

      dbData.plans[index].status = status || 'Published';
      dbData.plans[index].updatedAt = new Date().toISOString().replace('T', ' ').substring(0, 19);
      saveDbData();
      res.json({ success: true, message: `Plan status changed to ${status}`, plan: dbData.plans[index] });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update plan status' });
    }
  });

  app.delete('/api/plans/:id', (req, res) => {
    try {
      const { id } = req.params;
      const index = (dbData.plans || []).findIndex((p: any) => p.id === id || p.code === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Plan not found' });
      }

      dbData.plans.splice(index, 1);
      saveDbData();
      res.json({ success: true, message: 'Plan deleted successfully' });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to delete plan' });
    }
  });

  // 2. SUBSCRIPTIONS API
  app.get('/api/subscriptions', (req, res) => {
    try {
      res.json(dbData.subscriptions || []);
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch subscriptions' });
    }
  });

  app.post('/api/subscriptions', (req, res) => {
    try {
      const { planId, planCode, centerId, centerName, paymentMethod, notes, billingCycle } = req.body;
      const plans = dbData.plans || [];
      const targetPlan = plans.find((p: any) => p.id === planId || p.code === planCode) || plans.find((p: any) => p.code === 'PRO');

      if (!targetPlan) {
        return res.status(404).json({ success: false, message: 'Target plan not found.' });
      }

      const now = new Date();
      const startDateStr = now.toISOString().split('T')[0];
      
      const nextMonth = new Date(now);
      if ((billingCycle || targetPlan.billingCycle) === 'Yearly') {
        nextMonth.setFullYear(nextMonth.getFullYear() + 1);
      } else {
        nextMonth.setMonth(nextMonth.getMonth() + 1);
      }
      const endDateStr = nextMonth.toISOString().split('T')[0];

      // Deactivate existing subscriptions for this center
      if (dbData.subscriptions) {
        dbData.subscriptions.forEach((s: any) => {
          if (s.status === 'Active') s.status = 'Expired';
        });
      } else {
        dbData.subscriptions = [];
      }

      const subCount = dbData.subscriptions.length + 1;
      const newSub = {
        id: `SUB-2026-${String(subCount).padStart(3, '0')}`,
        centerId: centerId || 'CTR-001',
        centerName: centerName || 'INNOTECH REPETITION CENTER (ITECHS REPCEN)',
        planId: targetPlan.id,
        planCode: targetPlan.code,
        planName: targetPlan.name,
        price: targetPlan.price,
        currency: targetPlan.currency,
        billingCycle: billingCycle || targetPlan.billingCycle,
        status: 'Active',
        startDate: startDateStr,
        endDate: endDateStr,
        autoRenew: true,
        paymentMethod: paymentMethod || 'MTN Mobile Money',
        notes: notes || `Subscribed to ${targetPlan.name} plan.`,
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };

      dbData.subscriptions.unshift(newSub);

      // Audit Log
      const auditEntry = {
        id: `AUD-${Date.now()}`,
        action: 'SUBSCRIPTION_UPDATED',
        performedBy: 'SuperAdmin / Center Director',
        role: 'admin',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        details: `Subscribed center to plan "${targetPlan.name}" (${targetPlan.price} ${targetPlan.currency}/${targetPlan.billingCycle}).`
      };
      if (!dbData.auditLogs) dbData.auditLogs = [];
      dbData.auditLogs.unshift(auditEntry);

      saveDbData();
      res.status(201).json({
        success: true,
        message: `Successfully subscribed to plan "${targetPlan.name}"! Limits and features are now active.`,
        subscription: newSub,
        plan: targetPlan
      });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to process subscription' });
    }
  });

  app.post('/api/subscriptions/:id/renew', (req, res) => {
    try {
      const { id } = req.params;
      const subIndex = (dbData.subscriptions || []).findIndex((s: any) => s.id === id);
      if (subIndex === -1) {
        return res.status(404).json({ success: false, message: 'Subscription not found' });
      }

      const sub = dbData.subscriptions[subIndex];
      const now = new Date();
      const currentEnd = sub.endDate ? new Date(sub.endDate) : now;
      const startFrom = currentEnd > now ? currentEnd : now;

      const nextEnd = new Date(startFrom);
      if (sub.billingCycle === 'Yearly') {
        nextEnd.setFullYear(nextEnd.getFullYear() + 1);
      } else {
        nextEnd.setMonth(nextEnd.getMonth() + 1);
      }

      sub.status = 'Active';
      sub.startDate = startFrom.toISOString().split('T')[0];
      sub.endDate = nextEnd.toISOString().split('T')[0];
      sub.updatedAt = new Date().toISOString().replace('T', ' ').substring(0, 19);

      saveDbData();
      res.json({ success: true, message: `Subscription ${id} renewed until ${sub.endDate}`, subscription: sub });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to renew subscription' });
    }
  });

  app.post('/api/subscriptions/:id/status', (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const subIndex = (dbData.subscriptions || []).findIndex((s: any) => s.id === id);
      if (subIndex === -1) {
        return res.status(404).json({ success: false, message: 'Subscription not found' });
      }

      dbData.subscriptions[subIndex].status = status || 'Active';
      dbData.subscriptions[subIndex].updatedAt = new Date().toISOString().replace('T', ' ').substring(0, 19);
      saveDbData();
      res.json({ success: true, message: `Subscription status updated to ${status}`, subscription: dbData.subscriptions[subIndex] });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update subscription status' });
    }
  });

  // 3. USAGE & LIMIT CHECK APIs
  app.get('/api/usage/stats', (req, res) => {
    try {
      const usage = calculateCurrentUsage();
      const { subscription, plan } = getActivePlanInfo();

      const checks = {
        centers: checkResourceLimit('centers', 0),
        admins: checkResourceLimit('admins', 0),
        parents: checkResourceLimit('parents', 0),
        learners: checkResourceLimit('learners', 0),
        repetitions: checkResourceLimit('repetitions', 0),
        storage: checkResourceLimit('storage', 0)
      };

      res.json({
        usage,
        activeSubscription: subscription,
        activePlan: plan,
        limitChecks: checks
      });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch usage stats' });
    }
  });

  app.post('/api/usage/check-limit', (req, res) => {
    try {
      const resource = req.body.resource || req.body.resourceType;
      const increment = req.body.increment !== undefined ? req.body.increment : (req.body.requestedIncrement !== undefined ? req.body.requestedIncrement : 1);
      if (!resource) {
        return res.status(400).json({ success: false, message: 'Resource name is required.' });
      }

      const result = checkResourceLimit(resource, Number(increment));
      res.json({
        ...result,
        limitReached: !result.allowed
      });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to perform limit check' });
    }
  });

  // --- ADVERTISEMENTS API ENDPOINTS ---
  app.get('/api/advertisements', (req, res) => {
    try {
      let ads = dbData.advertisements || [];
      const { status, category, type, audience, placement } = req.query;

      if (status && status !== 'All') {
        ads = ads.filter((a: any) => a.status === status);
      }
      if (category && category !== 'All') {
        ads = ads.filter((a: any) => a.category === category);
      }
      if (type && type !== 'All') {
        ads = ads.filter((a: any) => a.type === type);
      }
      if (audience && audience !== 'All') {
        ads = ads.filter((a: any) => a.targetAudience === 'All' || a.targetAudience === audience);
      }
      if (placement && placement !== 'All') {
        ads = ads.filter((a: any) => a.placement === placement);
      }

      res.json(ads);
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch advertisements' });
    }
  });

  app.get('/api/advertisements/:id', (req, res) => {
    try {
      const ad = (dbData.advertisements || []).find((a: any) => a.id === req.params.id);
      if (!ad) {
        return res.status(404).json({ success: false, message: 'Advertisement not found' });
      }
      res.json(ad);
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch advertisement' });
    }
  });

  app.post('/api/advertisements', (req, res) => {
    try {
      const adData = req.body;
      if (!adData.title || !adData.category || !adData.type) {
        return res.status(400).json({ success: false, message: 'Title, category, and type are required fields.' });
      }

      if (!dbData.advertisements) dbData.advertisements = [];

      const count = dbData.advertisements.length + 1;
      const newAd = {
        id: `AD-2026-${String(count).padStart(3, '0')}`,
        status: adData.status || 'Active',
        impressionsCount: 0,
        clicksCount: 0,
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
        ...adData
      };

      dbData.advertisements.unshift(newAd);
      saveDbData();

      res.status(201).json({ success: true, advertisement: newAd });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to create advertisement' });
    }
  });

  app.put('/api/advertisements/:id', (req, res) => {
    try {
      const { id } = req.params;
      const index = (dbData.advertisements || []).findIndex((a: any) => a.id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Advertisement not found' });
      }

      const updatedAd = {
        ...dbData.advertisements[index],
        ...req.body,
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };

      dbData.advertisements[index] = updatedAd;
      saveDbData();

      res.json({ success: true, advertisement: updatedAd });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update advertisement' });
    }
  });

  app.patch('/api/advertisements/:id/status', (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const index = (dbData.advertisements || []).findIndex((a: any) => a.id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Advertisement not found' });
      }

      dbData.advertisements[index].status = status;
      dbData.advertisements[index].updatedAt = new Date().toISOString().replace('T', ' ').substring(0, 19);
      saveDbData();

      res.json({ success: true, advertisement: dbData.advertisements[index] });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update status' });
    }
  });

  app.delete('/api/advertisements/:id', (req, res) => {
    try {
      const { id } = req.params;
      const initialLength = (dbData.advertisements || []).length;
      dbData.advertisements = (dbData.advertisements || []).filter((a: any) => a.id !== id);

      if (dbData.advertisements.length === initialLength) {
        return res.status(404).json({ success: false, message: 'Advertisement not found' });
      }

      saveDbData();
      res.json({ success: true, message: 'Advertisement deleted successfully' });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to delete advertisement' });
    }
  });

  app.post('/api/advertisements/:id/click', (req, res) => {
    try {
      const { id } = req.params;
      const ad = (dbData.advertisements || []).find((a: any) => a.id === id);
      if (ad) {
        ad.clicksCount = (ad.clicksCount || 0) + 1;
        saveDbData();
      }
      res.json({ success: true, clicksCount: ad ? ad.clicksCount : 0 });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to record click' });
    }
  });

  app.post('/api/advertisements/:id/impression', (req, res) => {
    try {
      const { id } = req.params;
      const ad = (dbData.advertisements || []).find((a: any) => a.id === id);
      if (ad) {
        ad.impressionsCount = (ad.impressionsCount || 0) + 1;
        saveDbData();
      }
      res.json({ success: true, impressionsCount: ad ? ad.impressionsCount : 0 });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to record impression' });
    }
  });

  // --- PLACEMENT CONFIGURATION ENDPOINTS ---
  app.get('/api/placement-configs', (req, res) => {
    try {
      res.json({ success: true, placementConfigs: dbData.placementConfigs || [] });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch placement configurations' });
    }
  });

  app.get('/api/placement-configs/:id', (req, res) => {
    try {
      const config = (dbData.placementConfigs || []).find((c: any) => c.id === req.params.id);
      if (!config) {
        return res.status(404).json({ success: false, message: 'Placement config not found' });
      }
      res.json({ success: true, placementConfig: config });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to fetch placement config' });
    }
  });

  app.put('/api/placement-configs/:id', (req, res) => {
    try {
      const { id } = req.params;
      const index = (dbData.placementConfigs || []).findIndex((c: any) => c.id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Placement config not found' });
      }

      const updated = {
        ...dbData.placementConfigs[index],
        ...req.body,
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };

      dbData.placementConfigs[index] = updated;
      saveDbData();
      res.json({ success: true, placementConfig: updated });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to update placement config' });
    }
  });

  app.post('/api/placement-configs', (req, res) => {
    try {
      const newConfig = {
        id: `PLC-${Date.now().toString().slice(-6)}`,
        name: 'New Placement Rule',
        description: 'Custom placement rule configuration',
        placement: 'HeaderBanner',
        isEnabled: true,
        targetPages: ['Home', 'News'],
        allowedUserRoles: ['Guest', 'Student', 'Parent', 'Tutor'],
        allowedPlanTiers: ['Free', 'Pro'],
        allowedLanguages: ['all'],
        maxAdsPerPage: 1,
        autoRotateIntervalSeconds: 8,
        frequencyCap: 'EveryPage',
        priorityStrategy: 'PriorityFirst',
        fallbackBehavior: 'ShowDefaultPromo',
        ...req.body,
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
      };

      if (!dbData.placementConfigs) dbData.placementConfigs = [];
      dbData.placementConfigs.push(newConfig);
      saveDbData();
      res.status(201).json({ success: true, placementConfig: newConfig });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to create placement config' });
    }
  });

  app.post('/api/placement-configs/reset', (req, res) => {
    try {
      dbData.placementConfigs = [
        {
          id: 'PLC-HEADER-01',
          placement: 'HeaderBanner',
          name: 'Main Page Top Hero Banner',
          description: 'Prominent full-width banner displayed directly below the main navigation header.',
          isEnabled: true,
          targetPages: ['Home', 'News', 'Announcements', 'Services'],
          routePathPatterns: ['/', '/news*', '/announcements*', '/services*'],
          excludedRoutePatterns: ['/checkout', '/admin/*'],
          allowedUserRoles: ['Guest', 'Student', 'Parent', 'Tutor'],
          allowedPlanTiers: ['Free', 'Pro'],
          allowedLanguages: ['all', 'en', 'fr'],
          allowedCities: ['Douala', 'Yaoundé', 'Bamenda', 'Bafoussam', 'Garoua', 'Maroua'],
          allowedEngagementSegments: ['NewVisitor', 'ActiveLearner', 'HighIntent'],
          maxAdsPerPage: 1,
          autoRotateIntervalSeconds: 8,
          frequencyCap: 'EveryPage',
          priorityStrategy: 'PriorityFirst',
          fallbackBehavior: 'ShowDefaultPromo',
          customFallbackText: 'Partner with INNOTECH Repetition Center today!',
          containerClassName: 'mb-6 shadow-lg border border-blue-500/20 rounded-2xl overflow-hidden',
          maxHeightPx: 220,
          stickyOnScroll: false,
          dismissibleByUser: true,
          updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
        },
        {
          id: 'PLC-SIDEBAR-01',
          placement: 'SidebarWidget',
          name: 'Right Column Sidebar Promo Box',
          description: 'Compact card displayed in the right column sidebar across content feeds.',
          isEnabled: true,
          targetPages: ['News', 'Announcements', 'FAQs', 'Services', 'IRC', 'PublicPage'],
          routePathPatterns: ['/news/*', '/announcements/*', '/faqs/*', '/services/*'],
          excludedRoutePatterns: ['/checkout'],
          allowedUserRoles: ['Guest', 'Student', 'Parent', 'Tutor', 'CenterAdmin'],
          allowedPlanTiers: ['Free', 'Pro'],
          allowedLanguages: ['all', 'en', 'fr'],
          allowedCities: ['Douala', 'Yaoundé', 'Bamenda', 'Bafoussam'],
          allowedEngagementSegments: ['NewVisitor', 'ActiveLearner', 'Inactive', 'HighIntent'],
          maxAdsPerPage: 2,
          autoRotateIntervalSeconds: 10,
          frequencyCap: 'EveryPage',
          priorityStrategy: 'HighestCTR',
          fallbackBehavior: 'ShowDefaultPromo',
          customFallbackText: 'Need personalized tutoring? Contact INNOTECH advisors.',
          containerClassName: 'p-4 rounded-2xl border border-slate-700/60 bg-slate-900/80',
          maxHeightPx: 400,
          stickyOnScroll: true,
          dismissibleByUser: false,
          updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
        },
        {
          id: 'PLC-FEED-01',
          placement: 'InFeedCard',
          name: 'In-Feed Native Content Cards',
          description: 'Blended promotional card inserted directly into news feed and course grids.',
          isEnabled: true,
          targetPages: ['News', 'Announcements', 'Services', 'PublicPage'],
          routePathPatterns: ['/news*', '/services*'],
          excludedRoutePatterns: [],
          allowedUserRoles: ['Guest', 'Student', 'Parent', 'Tutor'],
          allowedPlanTiers: ['Free', 'Pro'],
          allowedLanguages: ['all', 'en', 'fr'],
          allowedCities: ['Douala', 'Yaoundé', 'Bamenda'],
          allowedEngagementSegments: ['NewVisitor', 'ActiveLearner'],
          maxAdsPerPage: 2,
          autoRotateIntervalSeconds: 0,
          frequencyCap: 'EveryPage',
          priorityStrategy: 'Random',
          fallbackBehavior: 'CollapseSlot',
          containerClassName: 'my-4 rounded-2xl overflow-hidden border border-amber-500/30',
          maxHeightPx: 280,
          stickyOnScroll: false,
          dismissibleByUser: true,
          updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
        },
        {
          id: 'PLC-MODAL-01',
          placement: 'ModalPopup',
          name: 'High-Impact Session Entry Modal',
          description: 'Full overlay modal displayed once per session for major announcements & special offers.',
          isEnabled: true,
          targetPages: ['Home', 'News', 'Services'],
          routePathPatterns: ['/'],
          excludedRoutePatterns: ['/admin/*', '/plans/*'],
          allowedUserRoles: ['Guest', 'Student', 'Parent'],
          allowedPlanTiers: ['Free'],
          allowedLanguages: ['all', 'en', 'fr'],
          allowedCities: ['Douala', 'Yaoundé'],
          allowedEngagementSegments: ['NewVisitor', 'HighIntent'],
          maxAdsPerPage: 1,
          autoRotateIntervalSeconds: 0,
          frequencyCap: 'OncePerSession',
          priorityStrategy: 'PriorityFirst',
          fallbackBehavior: 'CollapseSlot',
          containerClassName: 'max-w-lg rounded-3xl p-6 shadow-2xl border border-purple-500/40 bg-slate-900',
          maxHeightPx: 520,
          stickyOnScroll: false,
          dismissibleByUser: true,
          updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
        },
        {
          id: 'PLC-TOPBAR-01',
          placement: 'TopBarStrip',
          name: 'Sticky Header Announcement Strip',
          description: 'Slim urgency bar rendered at the ultra top of the website canvas.',
          isEnabled: true,
          targetPages: ['Home', 'News', 'Announcements', 'Services', 'Plans', 'PublicPage'],
          routePathPatterns: ['*'],
          excludedRoutePatterns: [],
          allowedUserRoles: ['Guest', 'Student', 'Parent', 'Tutor', 'CenterAdmin'],
          allowedPlanTiers: ['Free', 'Pro', 'Premium'],
          allowedLanguages: ['all', 'en', 'fr'],
          allowedCities: ['Douala', 'Yaoundé', 'Bamenda', 'Bafoussam', 'Garoua', 'Maroua'],
          allowedEngagementSegments: ['NewVisitor', 'ActiveLearner', 'HighIntent'],
          maxAdsPerPage: 1,
          autoRotateIntervalSeconds: 6,
          frequencyCap: 'EveryPage',
          priorityStrategy: 'PriorityFirst',
          fallbackBehavior: 'CollapseSlot',
          containerClassName: 'bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white font-medium py-1.5 px-4 text-xs shadow-md',
          maxHeightPx: 48,
          stickyOnScroll: true,
          dismissibleByUser: true,
          updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
        },
        {
          id: 'PLC-FOOTER-01',
          placement: 'FooterBanner',
          name: 'Bottom Footer Sponsorship Strip',
          description: 'Horizontal sponsorship strip resting right above the footer credits.',
          isEnabled: true,
          targetPages: ['Home', 'News', 'Announcements', 'FAQs', 'Services', 'PublicPage'],
          routePathPatterns: ['*'],
          excludedRoutePatterns: [],
          allowedUserRoles: ['Guest', 'Student', 'Parent', 'Tutor', 'CenterAdmin'],
          allowedPlanTiers: ['Free', 'Pro'],
          allowedLanguages: ['all', 'en', 'fr'],
          allowedCities: ['Douala', 'Yaoundé', 'Bamenda'],
          allowedEngagementSegments: ['NewVisitor', 'ActiveLearner', 'Inactive'],
          maxAdsPerPage: 1,
          autoRotateIntervalSeconds: 12,
          frequencyCap: 'EveryPage',
          priorityStrategy: 'RoundRobin',
          fallbackBehavior: 'ShowDefaultPromo',
          customFallbackText: 'Sponsor INNOTECH educational initiatives across Cameroon.',
          containerClassName: 'mt-12 p-4 bg-slate-900/90 border-t border-slate-800 rounded-xl',
          maxHeightPx: 160,
          stickyOnScroll: false,
          dismissibleByUser: false,
          updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
        }
      ];

      saveDbData();
      res.json({ success: true, placementConfigs: dbData.placementConfigs });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Failed to reset placement configs' });
    }
  });

  // ==================== OFFLINE ENGINE & SYNCHRONIZATION API ENDPOINTS ==================== //

  // 1. Health check & latency ping for connection detection
  app.get('/api/sync/ping', (req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      serverVersion: '1.0.0-offline-engine'
    });
  });

  // 2. Full Bootstrap Data Snapshot for Offline Caching
  app.get('/api/sync/bootstrap', (req, res) => {
    try {
      res.json({
        success: true,
        data: {
          parents: dbData.parents || [],
          learners: dbData.learners || [],
          repetitions: dbData.repetitions || [],
          schedules: dbData.schedules || [],
          sessions: dbData.sessions || [],
          attendance: dbData.attendance || [],
          payments: dbData.payments || [],
          expenses: dbData.expenses || [],
          notes: dbData.notes || [],
          messages: dbData.chatMessages || [],
          settings: dbData.settings || {},
          publicPages: dbData.publicPages || [],
          lastSyncedAt: new Date().toISOString(),
          serverVersion: '1.0.0-offline-engine'
        }
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message || 'Failed to fetch bootstrap sync snapshot' });
    }
  });

  // 3. Process Offline Action Sync Queue
  app.post('/api/sync/process-queue', (req, res) => {
    try {
      const { actions } = req.body;
      if (!Array.isArray(actions) || actions.length === 0) {
        return res.json({
          success: true,
          processedCount: 0,
          failedCount: 0,
          conflictCount: 0,
          results: [],
          timestamp: new Date().toISOString()
        });
      }

      if (!dbData.processedSyncNonces) dbData.processedSyncNonces = [];
      if (!dbData.syncConflicts) dbData.syncConflicts = [];
      if (!dbData.syncAuditLogs) dbData.syncAuditLogs = [];

      const results: any[] = [];
      let processedCount = 0;
      let failedCount = 0;
      let conflictCount = 0;

      for (const action of actions) {
        const { actionId, actionType, payload, timestamp, user, deviceId, version } = action;

        // Replay Attack Guard: Check if nonce has already been processed
        if (dbData.processedSyncNonces.includes(actionId)) {
          results.push({
            actionId,
            actionType,
            status: 'REPLAY_IGNORED',
            message: 'Action nonce previously executed on server (replay attack protection active).'
          });
          continue;
        }

        // Action execution & validation router
        if (actionType === 'add_payment' || actionType === 'add_expense') {
          // Financial Record Protection Guard
          const amount = parseFloat(payload.amount);
          if (isNaN(amount) || amount <= 0) {
            failedCount++;
            results.push({
              actionId,
              actionType,
              status: 'VALIDATION_ERROR',
              message: 'Financial operation rejected: Transaction amount must be greater than zero.'
            });
            continue;
          }

          const auditHash = `FIN-AUDIT-${actionId.substring(0, 8)}-${amount}-${payload.currency || 'XAF'}-${Date.now()}`;
          const finRecord = {
            ...payload,
            id: payload.id || `FIN-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            isSyncedFromOffline: true,
            financialAuditHash: auditHash,
            syncedAt: new Date().toISOString(),
            syncedBy: user || 'OfflineUser',
            deviceId: deviceId || 'UnknownDevice'
          };

          if (actionType === 'add_payment') {
            if (!dbData.payments) dbData.payments = [];
            dbData.payments.unshift(finRecord);
          } else {
            if (!dbData.expenses) dbData.expenses = [];
            dbData.expenses.unshift(finRecord);
          }

          dbData.processedSyncNonces.push(actionId);
          processedCount++;

          dbData.syncAuditLogs.unshift({
            id: `LOG-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
            actionId,
            actionType,
            user: user || 'Offline System',
            deviceId: deviceId || 'Device-01',
            status: 'SUCCESS',
            details: `Processed financial record ${actionType} of ${amount} ${payload.currency || 'XAF'} with audit hash ${auditHash}`,
            timestamp: new Date().toISOString()
          });

          results.push({
            actionId,
            actionType,
            status: 'SUCCESS',
            message: `Financial operation processed with audit proof.`,
            serverEntityId: finRecord.id,
            financialAuditHash: auditHash
          });

        } else if (actionType === 'edit_learner') {
          // Conflict Detection Guard
          if (!dbData.learners) dbData.learners = [];
          const existingIndex = dbData.learners.findIndex((l: any) => l.id === payload.id || l.learnerId === payload.learnerId);

          if (existingIndex !== -1) {
            const existing = dbData.learners[existingIndex];
            const serverVersion = existing.version || 1;
            const clientVersion = version || 1;

            if (serverVersion > clientVersion) {
              // Version Conflict Detected!
              conflictCount++;
              const conflictRecord = {
                id: `CFL-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
                actionId,
                actionType,
                entityType: 'Learner',
                entityId: existing.id,
                record: `Learner: ${existing.fullName || existing.name || existing.id}`,
                timestamp: timestamp || new Date().toISOString(),
                user: user || 'Unknown User',
                deviceId: deviceId || 'Device-01',
                version: clientVersion,
                localData: payload,
                serverData: existing,
                status: 'Unresolved',
                resolutionStrategy: 'Ask authorized administrator'
              };

              dbData.syncConflicts.unshift(conflictRecord);

              results.push({
                actionId,
                actionType,
                status: 'CONFLICT',
                message: `Version conflict detected (Server v${serverVersion} > Client v${clientVersion}). Escalated to Conflict Queue.`,
                conflictDetails: conflictRecord
              });
              continue;
            } else {
              // Safe update
              dbData.learners[existingIndex] = {
                ...existing,
                ...payload,
                version: serverVersion + 1,
                updatedAt: new Date().toISOString()
              };
            }
          } else {
            // New learner edit payload created
            dbData.learners.unshift({
              ...payload,
              id: payload.id || `LRN-${Date.now()}`,
              version: 1,
              updatedAt: new Date().toISOString()
            });
          }

          dbData.processedSyncNonces.push(actionId);
          processedCount++;
          results.push({
            actionId,
            actionType,
            status: 'SUCCESS',
            message: 'Learner record successfully synchronized.'
          });

        } else if (actionType === 'add_learner') {
          if (!dbData.learners) dbData.learners = [];
          const newLearner = {
            ...payload,
            id: payload.id || `LRN-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            version: 1,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          dbData.learners.unshift(newLearner);
          dbData.processedSyncNonces.push(actionId);
          processedCount++;
          results.push({
            actionId,
            actionType,
            status: 'SUCCESS',
            message: 'Learner created successfully.',
            serverEntityId: newLearner.id
          });

        } else if (actionType === 'add_session') {
          if (!dbData.sessions) dbData.sessions = [];
          const newSession = {
            ...payload,
            id: payload.id || `SES-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            createdAt: new Date().toISOString()
          };
          dbData.sessions.unshift(newSession);
          dbData.processedSyncNonces.push(actionId);
          processedCount++;
          results.push({
            actionId,
            actionType,
            status: 'SUCCESS',
            message: 'Session created successfully.',
            serverEntityId: newSession.id
          });

        } else if (actionType === 'record_attendance') {
          if (!dbData.attendance) dbData.attendance = [];
          const attRecord = {
            ...payload,
            id: payload.id || `ATT-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            createdAt: new Date().toISOString()
          };
          dbData.attendance.unshift(attRecord);
          dbData.processedSyncNonces.push(actionId);
          processedCount++;
          results.push({
            actionId,
            actionType,
            status: 'SUCCESS',
            message: 'Attendance record synchronized.',
            serverEntityId: attRecord.id
          });

        } else if (actionType === 'create_note') {
          if (!dbData.notes) dbData.notes = [];
          const noteRecord = {
            ...payload,
            id: payload.id || `NTE-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            createdAt: new Date().toISOString()
          };
          dbData.notes.unshift(noteRecord);
          dbData.processedSyncNonces.push(actionId);
          processedCount++;
          results.push({
            actionId,
            actionType,
            status: 'SUCCESS',
            message: 'Note synchronized.',
            serverEntityId: noteRecord.id
          });

        } else if (actionType === 'update_schedule') {
          if (!dbData.schedules) dbData.schedules = [];
          const schIndex = dbData.schedules.findIndex((s: any) => s.id === payload.id);
          if (schIndex !== -1) {
            dbData.schedules[schIndex] = { ...dbData.schedules[schIndex], ...payload, updatedAt: new Date().toISOString() };
          } else {
            dbData.schedules.unshift({ ...payload, id: payload.id || `SCH-${Date.now()}`, createdAt: new Date().toISOString() });
          }
          dbData.processedSyncNonces.push(actionId);
          processedCount++;
          results.push({
            actionId,
            actionType,
            status: 'SUCCESS',
            message: 'Schedule synchronized.'
          });

        } else if (actionType === 'send_message') {
          if (!dbData.chatMessages) dbData.chatMessages = [];
          const msgRecord = {
            ...payload,
            id: payload.id || `MSG-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            timestamp: new Date().toISOString()
          };
          dbData.chatMessages.push(msgRecord);
          dbData.processedSyncNonces.push(actionId);
          processedCount++;
          results.push({
            actionId,
            actionType,
            status: 'SUCCESS',
            message: 'Queued message synchronized.',
            serverEntityId: msgRecord.id
          });

        } else {
          // General fallback
          dbData.processedSyncNonces.push(actionId);
          processedCount++;
          results.push({
            actionId,
            actionType,
            status: 'SUCCESS',
            message: `Offline action ${actionType} processed successfully.`
          });
        }
      }

      saveDbData();

      res.json({
        success: true,
        processedCount,
        failedCount,
        conflictCount,
        results,
        timestamp: new Date().toISOString()
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message || 'Error processing sync queue' });
    }
  });

  // 4. Get active sync conflicts
  app.get('/api/sync/conflicts', (req, res) => {
    try {
      res.json({
        success: true,
        conflicts: dbData.syncConflicts || []
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message || 'Failed to fetch sync conflicts' });
    }
  });

  // 5. Resolve conflict endpoint
  app.post('/api/sync/resolve-conflict', (req, res) => {
    try {
      const { conflictId, strategy, mergedData, user } = req.body;
      if (!dbData.syncConflicts) dbData.syncConflicts = [];
      const conflictIndex = dbData.syncConflicts.findIndex((c: any) => c.id === conflictId);

      if (conflictIndex === -1) {
        return res.status(404).json({ success: false, message: 'Conflict record not found' });
      }

      const conflict = dbData.syncConflicts[conflictIndex];

      if (strategy === 'Keep local') {
        // Apply local data over server entity
        if (conflict.entityType === 'Learner' && dbData.learners) {
          const lIdx = dbData.learners.findIndex((l: any) => l.id === conflict.entityId);
          if (lIdx !== -1) {
            dbData.learners[lIdx] = { ...conflict.localData, version: (dbData.learners[lIdx].version || 1) + 1, updatedAt: new Date().toISOString() };
          }
        }
        conflict.status = 'KeepLocal';
        conflict.resolutionStrategy = 'Keep local';

      } else if (strategy === 'Keep server') {
        // Keep server record as is
        conflict.status = 'KeepServer';
        conflict.resolutionStrategy = 'Keep server';

      } else if (strategy === 'Merge') {
        // Apply merged dataset
        const dataToApply = mergedData || { ...conflict.serverData, ...conflict.localData };
        if (conflict.entityType === 'Learner' && dbData.learners) {
          const lIdx = dbData.learners.findIndex((l: any) => l.id === conflict.entityId);
          if (lIdx !== -1) {
            dbData.learners[lIdx] = { ...dataToApply, version: (dbData.learners[lIdx].version || 1) + 1, updatedAt: new Date().toISOString() };
          }
        }
        conflict.status = 'Merged';
        conflict.resolutionStrategy = 'Merge';

      } else if (strategy === 'Ask authorized administrator') {
        conflict.status = 'EscalatedToAdmin';
        conflict.resolutionStrategy = 'Ask authorized administrator';
      }

      conflict.resolvedBy = user || 'Administrator';
      conflict.resolvedAt = new Date().toISOString();

      saveDbData();

      res.json({
        success: true,
        conflict
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message || 'Failed to resolve conflict' });
    }
  });

  // 6. Audit logs endpoint
  app.get('/api/sync/audit-logs', (req, res) => {
    try {
      res.json({
        success: true,
        auditLogs: dbData.syncAuditLogs || [],
        noncesCount: (dbData.processedSyncNonces || []).length
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message || 'Failed to fetch audit logs' });
    }
  });






  // Vite Integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[ITECHS REPCEN] Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
