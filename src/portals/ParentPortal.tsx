import React, { useState, useEffect } from 'react';
import { Language, LearnerRecord, RepetitionSession, Invoice, PaymentReceipt, PaymentRecord, FinancialInvoice, FinancialReceipt, PaymentMethod } from '../types';
import { getTranslation } from '../i18n/translations';
import { StatusBadge } from '../components/StatusBadge';
import { IRCConnect } from '../components/IRCConnect';
import { NotificationCenter } from '../components/NotificationCenter';
import { 
  Users, 
  Calendar, 
  DollarSign, 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  Plus, 
  FileText, 
  AlertCircle,
  Home as HomeIcon,
  Phone,
  MessageSquare,
  Bell,
  Download,
  Bot,
  User,
  ShieldCheck,
  Receipt,
  FileSpreadsheet,
  Globe,
  Lock,
  Search,
  Check,
  X,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

interface ParentPortalProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const ParentPortal: React.FC<ParentPortalProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);
  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'children'
    | 'attendance'
    | 'payments'
    | 'receipts'
    | 'invoices'
    | 'homework'
    | 'schedules'
    | 'announcements'
    | 'messages'
    | 'ai_assistant'
    | 'downloads'
    | 'notifications'
    | 'profile'
  >('dashboard');

  const [currentLang, setCurrentLang] = useState<Language>(lang);
  const isEnglish = currentLang === 'en';

  const [showAddLearnerModal, setShowAddLearnerModal] = useState(false);
  const [editingLearner, setEditingLearner] = useState<LearnerRecord | null>(null);

  // Sample Parent State Data
  const [parentProfile, setParentProfile] = useState({
    parentCode: 'PRN-2026-901',
    fullName: 'Jean Dupont',
    username: 'jdupont2026',
    email: 'j.dupont@example.com',
    phone1: '+237 670 112 233',
    phone2: '+237 690 445 566',
    whatsapp: '+237 670 112 233',
    homeAddress: 'Rue des Palmiers, Bonapriso, Douala',
    gender: 'Male',
    dateOfBirth: '1985-04-12',
    nationality: 'Cameroonian',
    region: 'Littoral',
    division: 'Wouri',
    subdivision: 'Douala 1er',
    occupation: 'Senior Engineer',
    employer: 'Port Authority of Douala (PAD)',
    emergencyContact: 'Marie Dupont (+237 677 889 900)',
    notes: 'Prefers evening session verification via WhatsApp.',
    communicationPref: 'WhatsApp',
    smsAlerts: true,
    emailAlerts: true,
  });

  // Learner Records State
  const [learners, setLearners] = useState<LearnerRecord[]>([
    {
      id: 1,
      learnerCode: 'LRN-2026-001',
      parentId: 901,
      parentName: 'Jean Dupont',
      fullName: 'Marc Dupont',
      gender: 'Male',
      birthday: '2011-06-15',
      academicLevel: 'Form 4 / 3ème',
      schoolName: 'Lycée Bilingual Douala',
      category: 'Secondary',
      medicalNotes: 'Asthma (Inhaler in backpack)',
      transportNeeded: false,
      specialNeeds: 'None',
      guardianName: 'Jean Dupont',
      previousRepetition: true,
      subjects: ['Mathematics', 'Physics-Chemistry', 'Biology'],
      targetGoal: 'Pass BEPC / GCE O-Level with Distinction',
      weakSubjects: ['Mathematics'],
      preferredTutorGender: 'Any',
      learningStyle: 'Practical Exercises',
      learningGoals: 'Master quadratic formulas and force vectors.',
      createdAt: '2026-08-01',
      status: 'Active',
      documents: [
        { title: 'Birth Certificate.pdf', fileType: 'PDF', uploadDate: '2026-08-01' },
        { title: 'Term 3 Report Card.pdf', fileType: 'PDF', uploadDate: '2026-08-02' }
      ]
    },
    {
      id: 2,
      learnerCode: 'LRN-2026-002',
      parentId: 901,
      parentName: 'Jean Dupont',
      fullName: 'Sophie Dupont',
      gender: 'Female',
      birthday: '2014-03-22',
      academicLevel: 'Form 1 / 6ème',
      schoolName: 'College Libermann',
      category: 'Secondary',
      medicalNotes: 'None',
      transportNeeded: false,
      specialNeeds: 'None',
      guardianName: 'Jean Dupont',
      previousRepetition: false,
      subjects: ['Mathematics', 'French Language'],
      targetGoal: 'Top 5 in class ranking',
      weakSubjects: ['French Grammar'],
      preferredTutorGender: 'Female',
      learningStyle: 'Visual',
      learningGoals: 'Build strong base in secondary French grammar & algebra.',
      createdAt: '2026-08-03',
      status: 'Active',
      documents: [
        { title: 'Birth Certificate.pdf', fileType: 'PDF', uploadDate: '2026-08-03' }
      ]
    }
  ]);

  // Session Logs State
  const [sessions, setSessions] = useState<RepetitionSession[]>([
    {
      id: 501,
      repetitionId: 101,
      learnerName: 'Marc Dupont',
      tutorName: 'Prof. Emmanuel Nsangou',
      sessionDate: '2026-08-06',
      startTime: '16:00',
      endTime: '18:00',
      topicCovered: 'Quadratic Equations & Parabola Graphs',
      exercisesDone: 'Textbook Exercises 12 to 18 (Page 45)',
      homeworkAssigned: 'Solve Worksheet #3 Problems 1 - 5 for Friday',
      tutorNotes: 'Marc showed great improvement in factoring quadratic expressions.',
      status: 'completed',
      attendance: 'present',
      verifiedByParent: true
    },
    {
      id: 502,
      repetitionId: 101,
      learnerName: 'Marc Dupont',
      tutorName: 'Prof. Emmanuel Nsangou',
      sessionDate: '2026-08-08',
      startTime: '16:00',
      endTime: '18:00',
      topicCovered: 'Newton\'s Laws of Motion & Vector Forces',
      exercisesDone: 'Force vector diagrams & friction calculations',
      homeworkAssigned: 'Review Physics Chapter 2 summary',
      tutorNotes: 'Session completed on schedule. Good enthusiasm.',
      status: 'completed',
      attendance: 'present',
      verifiedByParent: false
    },
    {
      id: 503,
      repetitionId: 102,
      learnerName: 'Sophie Dupont',
      tutorName: 'Mme. Beatrice Mbarga',
      sessionDate: '2026-08-07',
      startTime: '17:00',
      endTime: '19:00',
      topicCovered: 'French Concordance des Temps & Dictée',
      exercisesDone: 'Grammar Exercises Page 22',
      homeworkAssigned: 'Write 10 sentences in Passé Simple',
      tutorNotes: 'Sophie was attentive and made zero spelling errors in dictation.',
      status: 'completed',
      attendance: 'present',
      verifiedByParent: true
    }
  ]);

  // Financial State from API
  const [financialPayments, setFinancialPayments] = useState<PaymentRecord[]>([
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
    }
  ]);

  const [financialInvoices, setFinancialInvoices] = useState<FinancialInvoice[]>([
    {
      id: 'INV-2026-001',
      invoiceNumber: 'INV-2026-001',
      parentName: 'Jean Dupont',
      parentId: 1,
      learnerName: 'Marc Dupont & Sophie Dupont',
      repetitionCode: 'REP-2026-001',
      service: 'Secondary GCE O-Level STEM Drill & Primary French',
      packageName: 'Intensive STEM & Language Package (48 hrs/mo)',
      amount: 150000,
      discount: 5000,
      amountPaid: 145000,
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
    }
  ]);

  const [financialReceipts, setFinancialReceipts] = useState<FinancialReceipt[]>([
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
      invoiceNumber: 'INV-2026-001',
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
  ]);

  // Modals for Finance
  const [selectedInvoice, setSelectedInvoice] = useState<FinancialInvoice | null>(null);
  const [selectedReceipt, setSelectedReceipt] = useState<FinancialReceipt | null>(null);
  const [showMakePaymentModal, setShowMakePaymentModal] = useState(false);
  const [paymentMethodFilter, setPaymentMethodFilter] = useState<string>('All');

  const [paymentForm, setPaymentForm] = useState({
    learnerName: 'Marc Dupont',
    repetitionCode: 'REP-2026-001',
    amount: 75000,
    currency: 'XAF',
    method: 'Mobile Money' as PaymentMethod,
    transactionRef: '',
    notes: ''
  });

  const [cmsNews, setCmsNews] = useState<any[]>([]);
  const [cmsAnnouncements, setCmsAnnouncements] = useState<any[]>([]);
  const [cmsFaqs, setCmsFaqs] = useState<any[]>([]);
  const [cmsSection, setCmsSection] = useState<'all' | 'news' | 'announcements' | 'faq'>('all');

  // Fetch Financial & CMS Data from API
  const loadFinancialData = () => {
    Promise.all([
      fetch('/api/finance/payments').then(r => r.json()),
      fetch('/api/finance/invoices').then(r => r.json()),
      fetch('/api/finance/receipts').then(r => r.json()),
      fetch('/api/cms/news?status=Published').then(r => r.json()),
      fetch('/api/cms/announcements?status=Published').then(r => r.json()),
      fetch('/api/cms/faqs?status=Published').then(r => r.json())
    ]).then(([pData, iData, rData, newsData, ancData, faqData]) => {
      if (Array.isArray(pData) && pData.length > 0) setFinancialPayments(pData);
      if (Array.isArray(iData) && iData.length > 0) setFinancialInvoices(iData);
      if (Array.isArray(rData) && rData.length > 0) setFinancialReceipts(rData);
      if (Array.isArray(newsData)) setCmsNews(newsData);
      if (Array.isArray(ancData)) setCmsAnnouncements(ancData);
      if (Array.isArray(faqData)) setCmsFaqs(faqData);
    }).catch(err => console.error('Failed to fetch portal data', err));
  };

  useEffect(() => {
    loadFinancialData();
  }, []);

  const handleMakePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/finance/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parentName: parentProfile.fullName,
          parentId: 1,
          learnerName: paymentForm.learnerName,
          repetitionCode: paymentForm.repetitionCode,
          amount: paymentForm.amount,
          currency: paymentForm.currency,
          method: paymentForm.method,
          transactionRef: paymentForm.transactionRef || `REF-${Math.floor(100000 + Math.random() * 900000)}`,
          notes: paymentForm.notes,
          status: 'Confirmed'
        })
      });

      if (res.ok) {
        setShowMakePaymentModal(false);
        setPaymentForm({
          learnerName: 'Marc Dupont',
          repetitionCode: 'REP-2026-001',
          amount: 75000,
          currency: 'XAF',
          method: 'Mobile Money',
          transactionRef: '',
          notes: ''
        });
        loadFinancialData();
      }
    } catch (err) {
      console.error('Failed to submit payment', err);
    }
  };

  // Financial Aggregations
  const totalBilled = financialInvoices.reduce((acc, inv) => acc + inv.amount, 0);
  const totalDiscounts = financialInvoices.reduce((acc, inv) => acc + (inv.discount || 0), 0);
  const totalPaid = financialPayments.filter(p => p.status === 'Confirmed').reduce((acc, p) => acc + p.amount, 0);
  const totalOutstanding = Math.max(0, totalBilled - totalDiscounts - totalPaid);
  const totalRefunds = financialPayments.filter(p => p.status === 'Refunded').reduce((acc, p) => acc + p.amount, 0);

  const filteredPayments = paymentMethodFilter === 'All' 
    ? financialPayments 
    : financialPayments.filter(p => p.method === paymentMethodFilter);


  // Messages Thread
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Pedagogical Director', time: 'Yesterday 14:30', text: 'Dear Mr. Dupont, tutor Prof. Emmanuel has updated the weekly session logs for Marc.' },
    { id: 2, sender: 'Prof. Emmanuel Nsangou', time: 'Today 10:15', text: 'Hello Sir, Marc is making steady progress in Physics vector diagrams. Please ensure he completes Worksheet #3.' }
  ]);
  const [newMessageText, setNewMessageText] = useState('');

  // AI Assistant Chat State
  const [aiChat, setAiChat] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    { role: 'assistant', text: 'Hello Mr. Dupont! I am INNOTECH Academic AI Assistant. Ask me about study timetables, BEPC/GCE exam revision strategies, or homework tips for Marc and Sophie.' }
  ]);
  const [aiPrompt, setAiPrompt] = useState('');

  // Form state for adding/editing learners
  const [learnerForm, setLearnerForm] = useState({
    fullName: '',
    academicLevel: 'Form 4 / 3ème',
    schoolName: '',
    category: 'Secondary' as 'Primary' | 'Secondary' | 'University' | 'Workers',
    medicalNotes: '',
    learningGoals: '',
  });

  const handleVerifySession = (id: number) => {
    setSessions(sessions.map(s => s.id === id ? { ...s, verifiedByParent: true } : s));
  };

  const handleAddLearnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!learnerForm.fullName) return;

    const newRecord: LearnerRecord = {
      id: Date.now(),
      learnerCode: `LRN-2026-${String(learners.length + 1).padStart(3, '0')}`,
      parentId: 901,
      parentName: parentProfile.fullName,
      fullName: learnerForm.fullName,
      academicLevel: learnerForm.academicLevel,
      schoolName: learnerForm.schoolName,
      category: learnerForm.category,
      medicalNotes: learnerForm.medicalNotes,
      subjects: ['Mathematics'],
      learningGoals: learnerForm.learningGoals || 'Academic Excellence',
      createdAt: new Date().toISOString().split('T')[0],
      status: 'Active',
    };

    setLearners([...learners, newRecord]);
    setLearnerForm({ fullName: '', academicLevel: 'Form 4 / 3ème', schoolName: '', category: 'Secondary', medicalNotes: '', learningGoals: '' });
    setShowAddLearnerModal(false);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessageText.trim()) return;
    setMessages([...messages, { id: Date.now(), sender: parentProfile.fullName, time: 'Just now', text: newMessageText }]);
    setNewMessageText('');
  };

  const handleAskAi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;

    const userText = aiPrompt;
    setAiChat(prev => [...prev, { role: 'user', text: userText }]);
    setAiPrompt('');

    setTimeout(() => {
      let reply = "For GCE O-Level and BEPC preparation, we recommend 45 minutes of daily focused math practice combined with past paper problem solving.";
      if (userText.toLowerCase().includes('physics') || userText.toLowerCase().includes('marc')) {
        reply = "Marc is doing well in Physics vectors. To support him at home, encourage him to draw free-body force diagrams before writing formulas.";
      } else if (userText.toLowerCase().includes('french') || userText.toLowerCase().includes('sophie')) {
        reply = "For Sophie's French grammar, practicing dictation exercises 15 minutes every evening will yield noticeable improvements within 2 weeks.";
      }
      setAiChat(prev => [...prev, { role: 'assistant', text: reply }]);
    }, 600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-[#123B6D] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-2xl border-b-8 border-[#18A558]">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-[#18A558] text-white text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              Parent Customer Workspace
            </span>
            <span className="bg-white/10 text-slate-200 text-[11px] font-mono px-2.5 py-0.5 rounded-full border border-white/10">
              ID: {parentProfile.parentCode}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading mt-2">
            Welcome, {parentProfile.fullName}
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-1">
            Monitor registered learner records ({learners.length}), review session logs, and track monthly invoices.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Language Toggle */}
          <button
            onClick={() => setCurrentLang(currentLang === 'en' ? 'fr' : 'en')}
            className="bg-slate-900/80 hover:bg-slate-900 text-white font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 border border-white/20 transition-all cursor-pointer"
          >
            <Globe className="w-4 h-4 text-[#F5B700]" />
            <span>{currentLang === 'en' ? 'FR' : 'EN'}</span>
          </button>

          <button
            onClick={() => navigate('/request-repetition')}
            className="bg-[#F5B700] hover:bg-amber-400 text-[#111827] font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Request Repetition
          </button>
        </div>
      </div>

      {/* Main Grid Layout: Sidebar Navigation + Content Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* SIDEBAR NAVIGATION (15 SECTIONS) */}
        <div className="bg-[#1E293B] p-4 rounded-3xl border border-white/10 shadow-xl space-y-2 h-fit text-xs font-bold font-heading">
          <p className="text-[10px] text-slate-400 uppercase tracking-wider px-3 pt-1">Navigation Menu</p>
          
          {[
            { id: 'dashboard', labelEn: 'Dashboard Overview', labelFr: 'Tableau de Bord', icon: HomeIcon },
            { id: 'children', labelEn: `Children / Learners (${learners.length})`, labelFr: `Élèves (${learners.length})`, icon: Users },
            { id: 'attendance', labelEn: 'Attendance & Verification', labelFr: 'Présences & Validation', icon: CheckCircle2 },
            { id: 'payments', labelEn: 'Payments & Transactions', labelFr: 'Paiements & Mobile Money', icon: DollarSign },
            { id: 'receipts', labelEn: 'Official Receipts', labelFr: 'Reçus Officiels', icon: Receipt },
            { id: 'invoices', labelEn: 'Monthly Invoices', labelFr: 'Factures Mensuelles', icon: FileSpreadsheet },
            { id: 'homework', labelEn: 'Homework & Session Logs', labelFr: 'Cahier de Texte & Devoirs', icon: BookOpen },
            { id: 'schedules', labelEn: 'Weekly Schedules', labelFr: 'Emploi du Temps', icon: Calendar },
            { id: 'announcements', labelEn: 'Announcements', labelFr: 'Annonces du Centre', icon: Bell },
            { id: 'messages', labelEn: 'Center Messages', labelFr: 'Messagerie', icon: MessageSquare },
            { id: 'ai_assistant', labelEn: 'AI Academic Advisor', labelFr: 'Assistant IA Académique', icon: Bot },
            { id: 'downloads', labelEn: 'Downloads & Documents', labelFr: 'Téléchargements', icon: Download },
            { id: 'notifications', labelEn: 'Notifications', labelFr: 'Notifications', icon: Bell },
            { id: 'profile', labelEn: 'Parent Profile Details', labelFr: 'Profil Parent', icon: User },
          ].map((item) => {
            const Icon = item.icon;
            const isSel = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
                  isSel
                    ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/40 shadow-md font-extrabold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isSel ? 'text-[#F5B700]' : 'text-slate-400'}`} />
                  <span>{isEnglish ? item.labelEn : item.labelFr}</span>
                </div>
                <ChevronRight className={`w-3.5 h-3.5 ${isSel ? 'text-[#F5B700]' : 'text-slate-600'}`} />
              </button>
            );
          })}
        </div>

        {/* CONTENT PANEL */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* TAB 1: DASHBOARD OVERVIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Quick Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-[#1E293B] p-5 rounded-2xl border border-white/10 shadow-xl space-y-1">
                  <span className="text-[10px] text-slate-400 font-mono uppercase font-bold">Learners Registered</span>
                  <p className="text-2xl font-extrabold text-white font-heading">{learners.length} Children</p>
                  <p className="text-[11px] text-emerald-400">100% Records Managed</p>
                </div>

                <div className="bg-[#1E293B] p-5 rounded-2xl border border-white/10 shadow-xl space-y-1">
                  <span className="text-[10px] text-slate-400 font-mono uppercase font-bold">Unverified Sessions</span>
                  <p className="text-2xl font-extrabold text-[#F5B700] font-heading">
                    {sessions.filter(s => !s.verifiedByParent).length} Session
                  </p>
                  <p className="text-[11px] text-amber-300">Action required by parent</p>
                </div>

                <div className="bg-[#1E293B] p-5 rounded-2xl border border-white/10 shadow-xl space-y-1">
                  <span className="text-[10px] text-slate-400 font-mono uppercase font-bold">Account Balance Status</span>
                  <p className="text-2xl font-extrabold text-emerald-400 font-heading">0 XAF Due</p>
                  <p className="text-[11px] text-emerald-400">August 2026 fully paid</p>
                </div>
              </div>

              {/* Active Learners Summary Cards */}
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <h2 className="text-base font-heading font-extrabold text-white flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#F5B700]" />
                    <span>Your Registered Children Records</span>
                  </h2>
                  <button
                    onClick={() => setActiveTab('children')}
                    className="text-xs font-bold text-[#F5B700] hover:underline"
                  >
                    View All Details →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {learners.map((lrn) => (
                    <div key={lrn.id} className="bg-slate-900/90 p-4 rounded-2xl border border-white/10 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-mono text-[10px] text-[#F5B700] font-bold">{lrn.learnerCode}</span>
                          <h3 className="font-heading font-bold text-sm text-white">{lrn.fullName}</h3>
                          <p className="text-xs text-slate-300 font-semibold">{lrn.academicLevel} ({lrn.schoolName})</p>
                        </div>
                        <span className="bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          Record Active
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-300 space-y-1 bg-slate-800/60 p-2.5 rounded-xl border border-white/5">
                        <p><strong className="text-white">Target Goal:</strong> {lrn.targetGoal}</p>
                        <p><strong className="text-white">Subjects:</strong> {lrn.subjects.join(', ')}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Sessions Needing Parent Verification */}
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
                <h2 className="text-base font-heading font-extrabold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#F5B700]" />
                  <span>Recent Repetition Sessions</span>
                </h2>

                <div className="space-y-3">
                  {sessions.map((ses) => (
                    <div key={ses.id} className="bg-slate-900/90 p-4 rounded-2xl border border-white/10 text-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-[#F5B700]">{ses.sessionDate} ({ses.startTime} - {ses.endTime})</span>
                          <span className="font-bold text-white">• {ses.learnerName}</span>
                        </div>
                        <p className="text-slate-300"><strong>Topic:</strong> {ses.topicCovered}</p>
                        <p className="text-slate-400 text-[11px]">Tutor: {ses.tutorName}</p>
                      </div>

                      {ses.verifiedByParent ? (
                        <span className="bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Parent Verified
                        </span>
                      ) : (
                        <button
                          onClick={() => handleVerifySession(ses.id)}
                          className="bg-[#F5B700] hover:bg-amber-400 text-[#111827] text-xs font-bold px-4 py-1.5 rounded-xl transition-colors shadow-md cursor-pointer shrink-0"
                        >
                          Verify Attendance
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: CHILDREN / LEARNER RECORDS */}
          {activeTab === 'children' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl">
                <div>
                  <h2 className="text-lg font-heading font-extrabold text-white">Managed Learner Records</h2>
                  <p className="text-xs text-slate-300 mt-0.5">Learners are records under parent ownership (No student passwords created).</p>
                </div>
                <button
                  onClick={() => setShowAddLearnerModal(true)}
                  className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md border border-emerald-500 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Learner Record
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {learners.map((lrn) => (
                  <div key={lrn.id} className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 space-y-4 shadow-xl text-xs">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-white/10 pb-3">
                      <div>
                        <span className="font-mono text-xs font-bold text-[#F5B700] bg-slate-900 px-2.5 py-1 rounded border border-white/10">
                          {lrn.learnerCode}
                        </span>
                        <h3 className="font-heading font-bold text-lg text-white mt-1">{lrn.fullName}</h3>
                        <p className="text-slate-300">{lrn.academicLevel} • {lrn.schoolName}</p>
                      </div>
                      <span className="bg-emerald-950 text-emerald-300 border border-emerald-500/40 font-bold text-xs px-3 py-1 rounded-full">
                        Status: Active
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="bg-slate-900/80 p-3 rounded-2xl border border-white/10">
                        <p className="font-bold text-[#F5B700]">Academic Subjects:</p>
                        <p className="text-slate-200 mt-1">{lrn.subjects.join(', ')}</p>
                      </div>

                      <div className="bg-slate-900/80 p-3 rounded-2xl border border-white/10">
                        <p className="font-bold text-[#F5B700]">Weak Areas & Focus:</p>
                        <p className="text-slate-200 mt-1">{lrn.weakSubjects?.join(', ') || 'N/A'}</p>
                      </div>

                      <div className="bg-slate-900/80 p-3 rounded-2xl border border-white/10">
                        <p className="font-bold text-[#F5B700]">Target Exam Goal:</p>
                        <p className="text-slate-200 mt-1">{lrn.targetGoal}</p>
                      </div>
                    </div>

                    {lrn.documents && lrn.documents.length > 0 && (
                      <div className="bg-slate-900/60 p-3 rounded-2xl border border-white/10 space-y-2">
                        <p className="font-bold text-slate-300">Uploaded Student Documents:</p>
                        <div className="flex flex-wrap gap-2">
                          {lrn.documents.map((doc, i) => (
                            <span key={i} className="bg-slate-800 text-slate-200 px-3 py-1 rounded-lg border border-white/10 flex items-center gap-1.5 text-[11px]">
                              <FileText className="w-3.5 h-3.5 text-sky-400" /> {doc.title}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ATTENDANCE & VERIFICATION */}
          {activeTab === 'attendance' && (
            <div className="space-y-6">
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl space-y-2">
                <h2 className="text-lg font-heading font-extrabold text-white">Attendance Logs & Session Verification</h2>
                <p className="text-xs text-slate-300">As the parent/guardian account owner, verify completed session logs conducted by assigned tutors.</p>
              </div>

              <div className="bg-[#1E293B] rounded-3xl border border-white/10 overflow-hidden shadow-xl text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-900 border-b border-white/10 font-bold text-slate-300 uppercase">
                    <tr>
                      <th className="p-4">Date</th>
                      <th className="p-4">Learner</th>
                      <th className="p-4">Tutor</th>
                      <th className="p-4">Topic</th>
                      <th className="p-4">Attendance</th>
                      <th className="p-4">Parent Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-slate-200">
                    {sessions.map((ses) => (
                      <tr key={ses.id} className="hover:bg-white/5">
                        <td className="p-4 font-mono font-bold text-[#F5B700]">{ses.sessionDate}</td>
                        <td className="p-4 font-bold text-white">{ses.learnerName}</td>
                        <td className="p-4 text-slate-300">{ses.tutorName}</td>
                        <td className="p-4 text-slate-300">{ses.topicCovered}</td>
                        <td className="p-4"><StatusBadge status={ses.attendance} /></td>
                        <td className="p-4">
                          {ses.verifiedByParent ? (
                            <span className="text-emerald-400 font-bold flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" /> Verified
                            </span>
                          ) : (
                            <button
                              onClick={() => handleVerifySession(ses.id)}
                              className="bg-[#F5B700] hover:bg-amber-400 text-[#111827] font-bold px-3 py-1.5 rounded-xl cursor-pointer"
                            >
                              Verify Now
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: PAYMENTS & MOBILE MONEY */}
          {activeTab === 'payments' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl">
                <div>
                  <h2 className="text-lg font-heading font-extrabold text-white">Parent Financial Overview & Payments</h2>
                  <p className="text-xs text-slate-300">Track total billed, total paid, outstanding balances, discounts, and make direct tuition deposits.</p>
                </div>
                <button
                  onClick={() => setShowMakePaymentModal(true)}
                  className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 border border-emerald-500 shadow-md cursor-pointer"
                >
                  <DollarSign className="w-4 h-4" /> Make Direct Payment
                </button>
              </div>

              {/* Financial KPI Summary Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                <div className="bg-[#1E293B] p-4 rounded-2xl border border-white/10 shadow-md">
                  <span className="text-slate-400 font-bold block text-[10px] uppercase">Total Billed</span>
                  <span className="text-lg font-bold text-white font-mono">{totalBilled.toLocaleString()} XAF</span>
                </div>
                <div className="bg-[#1E293B] p-4 rounded-2xl border border-white/10 shadow-md">
                  <span className="text-slate-400 font-bold block text-[10px] uppercase">Total Paid</span>
                  <span className="text-lg font-bold text-emerald-400 font-mono">{totalPaid.toLocaleString()} XAF</span>
                </div>
                <div className="bg-[#1E293B] p-4 rounded-2xl border border-white/10 shadow-md">
                  <span className="text-slate-400 font-bold block text-[10px] uppercase">Outstanding</span>
                  <span className={`text-lg font-bold font-mono ${totalOutstanding > 0 ? 'text-amber-400' : 'text-slate-400'}`}>
                    {totalOutstanding.toLocaleString()} XAF
                  </span>
                </div>
                <div className="bg-[#1E293B] p-4 rounded-2xl border border-white/10 shadow-md">
                  <span className="text-slate-400 font-bold block text-[10px] uppercase">Discounts</span>
                  <span className="text-lg font-bold text-sky-400 font-mono">{totalDiscounts.toLocaleString()} XAF</span>
                </div>
                <div className="bg-[#1E293B] p-4 rounded-2xl border border-white/10 shadow-md">
                  <span className="text-slate-400 font-bold block text-[10px] uppercase">Refunds</span>
                  <span className="text-lg font-bold text-rose-400 font-mono">{totalRefunds.toLocaleString()} XAF</span>
                </div>
              </div>

              {/* Payments History Table */}
              <div className="bg-[#1E293B] rounded-3xl border border-white/10 overflow-hidden shadow-xl text-xs">
                <div className="p-4 border-b border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-900/50">
                  <h3 className="font-bold text-white font-heading">Payment History Records ({filteredPayments.length})</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 text-[11px]">Filter Method:</span>
                    <select
                      value={paymentMethodFilter}
                      onChange={e => setPaymentMethodFilter(e.target.value)}
                      className="bg-slate-900 border border-white/10 text-white rounded-lg px-2.5 py-1 text-[11px] font-bold"
                    >
                      <option value="All">All Methods</option>
                      <option value="Cash">Cash</option>
                      <option value="Bank transfer">Bank Transfer</option>
                      <option value="Mobile Money">Mobile Money</option>
                      <option value="Online payment">Online Payment</option>
                      <option value="Card">Card</option>
                      <option value="Custom method">Custom Method</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-900 border-b border-white/10 font-bold text-slate-300 uppercase text-[10px]">
                      <tr>
                        <th className="p-3.5">Payment ID</th>
                        <th className="p-3.5">Learner / Repetition</th>
                        <th className="p-3.5">Amount</th>
                        <th className="p-3.5">Method</th>
                        <th className="p-3.5">Transaction Ref</th>
                        <th className="p-3.5">Date</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5">Receipt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-slate-200">
                      {filteredPayments.map((p) => (
                        <tr key={p.id} className="hover:bg-white/5">
                          <td className="p-3.5 font-mono font-bold text-[#F5B700]">{p.id}</td>
                          <td className="p-3.5 font-bold text-white">
                            {p.learnerName}
                            <span className="block text-[10px] text-slate-400 font-normal">{p.repetitionCode}</span>
                          </td>
                          <td className="p-3.5 font-mono font-bold text-emerald-400">{p.amount.toLocaleString()} {p.currency}</td>
                          <td className="p-3.5 font-semibold text-amber-300">{p.method}</td>
                          <td className="p-3.5 font-mono text-slate-300 text-[11px]">{p.transactionRef}</td>
                          <td className="p-3.5 font-mono text-slate-400">{p.date}</td>
                          <td className="p-3.5"><StatusBadge status={p.status} /></td>
                          <td className="p-3.5">
                            {p.receiptNumber ? (
                              <button
                                onClick={() => {
                                  const r = financialReceipts.find(rcp => rcp.receiptNumber === p.receiptNumber || rcp.paymentId === p.id);
                                  if (r) setSelectedReceipt(r);
                                }}
                                className="bg-slate-800 hover:bg-slate-700 text-sky-400 border border-sky-500/30 px-2.5 py-1 rounded-lg font-bold cursor-pointer text-[11px]"
                              >
                                View Receipt
                              </button>
                            ) : (
                              <span className="text-slate-500 text-[11px]">Pending</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: OFFICIAL RECEIPTS */}
          {activeTab === 'receipts' && (
            <div className="space-y-6">
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl">
                <h2 className="text-lg font-heading font-extrabold text-white">Official Payment Receipts</h2>
                <p className="text-xs text-slate-300">Official, verified receipts issued by INNOTECH Repetition Center for tuition settlements.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {financialReceipts.map((rcp) => (
                  <div key={rcp.id} className="bg-[#1E293B] p-5 rounded-2xl border border-white/10 space-y-3 shadow-xl">
                    <div className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="font-mono text-[#F5B700] font-bold">{rcp.receiptNumber}</span>
                      <span className="text-emerald-400 font-bold">{rcp.amount.toLocaleString()} {rcp.currency}</span>
                    </div>
                    <p><strong>Parent Name:</strong> {rcp.parentName}</p>
                    <p><strong>Learner Name:</strong> {rcp.learnerName}</p>
                    <p><strong>Payment Method:</strong> {rcp.method}</p>
                    <p><strong>Transaction Ref:</strong> <span className="font-mono text-amber-300">{rcp.transactionRef}</span></p>
                    <p><strong>Issuance Date:</strong> {rcp.date}</p>
                    <button
                      onClick={() => setSelectedReceipt(rcp)}
                      className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 py-2 rounded-xl font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Receipt className="w-3.5 h-3.5 text-[#F5B700]" /> View Printable Receipt
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: INVOICES */}
          {activeTab === 'invoices' && (
            <div className="space-y-6">
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl">
                <h2 className="text-lg font-heading font-extrabold text-white">Monthly Tuition Invoices</h2>
                <p className="text-xs text-slate-300">Detailed invoices with center platform branding, itemized discounts, and payment instruction details.</p>
              </div>

              <div className="bg-[#1E293B] rounded-3xl border border-white/10 overflow-hidden shadow-xl text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-900 border-b border-white/10 font-bold text-slate-300 uppercase">
                    <tr>
                      <th className="p-4">Invoice #</th>
                      <th className="p-4">Service & Package</th>
                      <th className="p-4">Total Amount</th>
                      <th className="p-4">Discount</th>
                      <th className="p-4">Amount Due</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-slate-200">
                    {financialInvoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-white/5">
                        <td className="p-4 font-mono font-bold text-[#F5B700]">{inv.invoiceNumber}</td>
                        <td className="p-4 font-bold text-white">
                          {inv.service}
                          <span className="block text-[10px] text-slate-400 font-normal">{inv.packageName}</span>
                        </td>
                        <td className="p-4 font-bold text-slate-200 font-mono">{inv.amount.toLocaleString()} XAF</td>
                        <td className="p-4 font-bold text-sky-400 font-mono">{inv.discount.toLocaleString()} XAF</td>
                        <td className="p-4 font-bold text-emerald-400 font-mono">{inv.amountDue.toLocaleString()} XAF</td>
                        <td className="p-4"><StatusBadge status={inv.paymentStatus} /></td>
                        <td className="p-4">
                          <button
                            onClick={() => setSelectedInvoice(inv)}
                            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 px-3 py-1.5 rounded-xl font-bold cursor-pointer flex items-center gap-1.5"
                          >
                            <FileSpreadsheet className="w-3.5 h-3.5 text-[#F5B700]" /> View Invoice
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}


          {/* TAB 7: HOMEWORK & SESSION LOGS */}
          {activeTab === 'homework' && (
            <div className="space-y-6">
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl">
                <h2 className="text-lg font-heading font-extrabold text-white">Cahier de Texte & Homework Assigned</h2>
                <p className="text-xs text-slate-300">Detailed topics covered and homework assigned by tutors after every session.</p>
              </div>

              <div className="space-y-4 text-xs">
                {sessions.map((ses) => (
                  <div key={ses.id} className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 space-y-3 shadow-xl">
                    <div className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="font-bold text-[#F5B700]">{ses.learnerName} • {ses.sessionDate}</span>
                      <span className="text-slate-400">Tutor: {ses.tutorName}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-slate-900/80 p-3 rounded-2xl border border-white/10">
                        <p className="font-bold text-amber-400">Topic Covered:</p>
                        <p className="text-slate-200 mt-1">{ses.topicCovered}</p>
                      </div>
                      <div className="bg-slate-900/80 p-3 rounded-2xl border border-white/10">
                        <p className="font-bold text-amber-400">Homework Assigned:</p>
                        <p className="text-slate-200 mt-1">{ses.homeworkAssigned}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: SCHEDULES */}
          {activeTab === 'schedules' && (
            <div className="space-y-6">
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl">
                <h2 className="text-lg font-heading font-extrabold text-white">Weekly Repetition Timetable</h2>
              </div>
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl text-xs space-y-2">
                <p className="font-bold text-[#F5B700]">Marc Dupont:</p>
                <p className="text-slate-300">Monday, Wednesday, Friday: 16:00 - 18:00 (Douala Residence)</p>
                <p className="font-bold text-[#F5B700] pt-2">Sophie Dupont:</p>
                <p className="text-slate-300">Tuesday, Thursday: 17:00 - 19:00 (Digital E-Room)</p>
              </div>
            </div>
          )}

          {/* TAB 9: CENTER ANNOUNCEMENTS & NEWS HUB */}
          {activeTab === 'announcements' && (
            <div className="space-y-6 text-xs text-white">
              {/* Header */}
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-lg font-heading font-extrabold text-white flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[#F5B700]" /> Center Announcements, Articles & Help FAQ
                  </h2>
                  <p className="text-xs text-slate-300">Official news, educational advice, and center notices published by pedagogical administration.</p>
                </div>

                {/* Sub Filter */}
                <div className="flex bg-slate-900 p-1.5 rounded-2xl border border-white/10 gap-1">
                  <button
                    onClick={() => setCmsSection('all')}
                    className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                      cmsSection === 'all' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    All Feeds
                  </button>
                  <button
                    onClick={() => setCmsSection('announcements')}
                    className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                      cmsSection === 'announcements' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Notices ({cmsAnnouncements.length})
                  </button>
                  <button
                    onClick={() => setCmsSection('news')}
                    className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                      cmsSection === 'news' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Articles ({cmsNews.length})
                  </button>
                  <button
                    onClick={() => setCmsSection('faq')}
                    className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                      cmsSection === 'faq' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    FAQ ({cmsFaqs.length})
                  </button>
                </div>
              </div>

              {/* Section 1: Center Notices */}
              {(cmsSection === 'all' || cmsSection === 'announcements') && cmsAnnouncements.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-heading font-extrabold text-sm text-amber-300 flex items-center gap-2">
                    Official Center Notices
                  </h3>
                  {cmsAnnouncements.map((anc) => (
                    <div
                      key={anc.id}
                      className={`p-5 rounded-3xl border shadow-xl space-y-2 ${
                        anc.priority === 'Emergency'
                          ? 'bg-rose-950/80 border-rose-500'
                          : anc.priority === 'Urgent'
                          ? 'bg-amber-950/80 border-amber-500'
                          : 'bg-[#1E293B] border-white/10'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span
                          className={`text-[9px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                            anc.priority === 'Emergency'
                              ? 'bg-rose-600 text-white border-rose-300'
                              : anc.priority === 'Urgent'
                              ? 'bg-amber-500 text-slate-950 border-amber-200'
                              : 'bg-sky-950 text-sky-300 border-sky-500/30'
                          }`}
                        >
                          {anc.priority} Notice
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">By {anc.author}</span>
                      </div>
                      <h4 className="font-heading font-bold text-sm text-white">{anc.title}</h4>
                      <p className="text-slate-300 leading-relaxed bg-slate-900/50 p-3 rounded-2xl border border-white/5">{anc.content}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Section 2: News & Educational Articles */}
              {(cmsSection === 'all' || cmsSection === 'news') && cmsNews.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-heading font-extrabold text-sm text-emerald-300 flex items-center gap-2">
                    News, Articles & Study Tips
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cmsNews.map((news) => (
                      <div key={news.id} className="bg-[#1E293B] border border-white/10 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between">
                        {news.image && (
                          <img src={news.image} alt={news.title} className="h-36 w-full object-cover" />
                        )}
                        <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between text-[10px] text-slate-400 font-mono mb-1">
                              <span className="text-amber-300 font-bold">{news.category}</span>
                              <span>{news.date}</span>
                            </div>
                            <h4 className="font-heading font-bold text-sm text-white">{news.title}</h4>
                            <p className="text-slate-300 text-xs mt-1 leading-relaxed line-clamp-3">{news.content}</p>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono pt-2 border-t border-white/5">Author: {news.author}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Section 3: FAQ */}
              {(cmsSection === 'all' || cmsSection === 'faq') && cmsFaqs.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-heading font-extrabold text-sm text-sky-300 flex items-center gap-2">
                    Frequently Asked Questions (FAQ)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cmsFaqs.map((faq) => (
                      <div key={faq.id} className="bg-[#1E293B] border border-white/10 p-4 rounded-3xl space-y-2 shadow-xl">
                        <span className="text-[10px] font-mono font-bold text-sky-400 bg-sky-950 px-2 py-0.5 rounded-md border border-sky-500/30">
                          {faq.category}
                        </span>
                        <h4 className="font-heading font-bold text-xs text-white">{faq.question}</h4>
                        <p className="text-slate-300 text-xs bg-slate-900/60 p-3 rounded-2xl border border-white/5 leading-relaxed">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 10: MESSAGES */}
          {activeTab === 'messages' && (
            <div className="space-y-6">
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl">
                <h2 className="text-lg font-heading font-extrabold text-white">Center Messaging Thread</h2>
              </div>

              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl space-y-4 text-xs">
                <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                  {messages.map((m) => (
                    <div key={m.id} className="p-3 rounded-2xl bg-slate-900 border border-white/10 space-y-1">
                      <div className="flex justify-between font-bold text-amber-400">
                        <span>{m.sender}</span>
                        <span className="text-slate-500 text-[10px]">{m.time}</span>
                      </div>
                      <p className="text-slate-200">{m.text}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={newMessageText}
                    onChange={(e) => setNewMessageText(e.target.value)}
                    placeholder="Type message to pedagogical coordinator..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                  />
                  <button type="submit" className="bg-[#123B6D] text-[#F5B700] font-bold px-4 py-2 rounded-xl border border-[#F5B700]/30 cursor-pointer">
                    Send
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 11: AI ASSISTANT PLACEHOLDER */}
          {activeTab === 'ai_assistant' && (
            <div className="space-y-6">
              <div className="bg-[#123B6D] p-6 rounded-3xl border-b-4 border-[#F5B700] shadow-xl text-white space-y-2">
                <div className="flex items-center gap-2">
                  <Bot className="w-6 h-6 text-[#F5B700]" />
                  <h2 className="text-lg font-heading font-extrabold">INNOTECH Academic AI Advisor</h2>
                </div>
                <p className="text-xs text-slate-200">Get revision strategies, study tips, or assistance for Marc and Sophie.</p>
              </div>

              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl space-y-4 text-xs">
                <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
                  {aiChat.map((c, i) => (
                    <div key={i} className={`p-3.5 rounded-2xl border ${c.role === 'assistant' ? 'bg-slate-900 border-white/10 text-slate-200' : 'bg-[#123B6D] border-[#F5B700]/30 text-white ml-auto max-w-[80%]'}`}>
                      <p className="font-bold text-[10px] text-[#F5B700] mb-1">{c.role === 'assistant' ? 'INNOTECH AI Advisor' : 'You'}</p>
                      <p className="leading-relaxed">{c.text}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAskAi} className="flex gap-2">
                  <input
                    type="text"
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    placeholder="e.g. How can Marc improve his physics problem solving speed?"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                  />
                  <button type="submit" className="bg-[#18A558] text-white font-bold px-5 py-2.5 rounded-xl border border-emerald-500 cursor-pointer">
                    Ask AI
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 12: DOWNLOADS */}
          {activeTab === 'downloads' && (
            <div className="space-y-6">
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl">
                <h2 className="text-lg font-heading font-extrabold text-white">Downloads & Documents</h2>
              </div>
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl text-xs space-y-2">
                <p className="font-bold text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-amber-400" />
                  INNOTECH Repetition Contract Guidelines (PDF)
                </p>
                <p className="text-slate-400">Rules of engagement for home and online private tutoring.</p>
              </div>
            </div>
          )}

          {/* TAB 13: NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl">
                <h2 className="text-lg font-heading font-extrabold text-white">Parent Notifications</h2>
              </div>
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl text-xs space-y-2">
                <p className="text-slate-300">• August invoice #INV-2026-08-01 marked as fully PAID.</p>
                <p className="text-slate-300">• Session log submitted by Prof. Emmanuel on 2026-08-08.</p>
              </div>
            </div>
          )}

          {/* TAB 14: PARENT PROFILE DETAILS */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl space-y-2">
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <div>
                    <h2 className="text-lg font-heading font-extrabold text-white">Parent Account Profile</h2>
                    <p className="text-xs text-slate-300">Personal information associated with your customer account.</p>
                  </div>
                  <span className="bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-xs font-bold px-3 py-1 rounded-full">
                    Account Status: Active
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs pt-3">
                  <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-white/10">
                    <p className="text-slate-400">Full Name:</p>
                    <p className="font-bold text-white">{parentProfile.fullName}</p>
                  </div>

                  <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-white/10">
                    <p className="text-slate-400">Primary Phone / WhatsApp:</p>
                    <p className="font-bold text-white">{parentProfile.phone1}</p>
                  </div>

                  <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-white/10">
                    <p className="text-slate-400">Email Address:</p>
                    <p className="font-bold text-white">{parentProfile.email}</p>
                  </div>

                  <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-white/10">
                    <p className="text-slate-400">Occupation & Employer:</p>
                    <p className="font-bold text-white">{parentProfile.occupation} ({parentProfile.employer})</p>
                  </div>

                  <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-white/10">
                    <p className="text-slate-400">Home Residence Address:</p>
                    <p className="font-bold text-white">{parentProfile.homeAddress}</p>
                  </div>

                  <div className="bg-slate-900/80 p-3.5 rounded-2xl border border-white/10">
                    <p className="text-slate-400">Emergency Contact:</p>
                    <p className="font-bold text-white">{parentProfile.emergencyContact}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* ADD LEARNER MODAL */}
      {showAddLearnerModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl text-white text-xs">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <h3 className="font-heading font-extrabold text-base text-white">Add New Child / Learner Record</h3>
              <button onClick={() => setShowAddLearnerModal(false)} className="text-slate-400 hover:text-white font-bold text-lg">×</button>
            </div>

            <form onSubmit={handleAddLearnerSubmit} className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Child Full Name *</label>
                <input
                  type="text"
                  required
                  value={learnerForm.fullName}
                  onChange={(e) => setLearnerForm({ ...learnerForm, fullName: e.target.value })}
                  placeholder="e.g. Paul Dupont"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Academic Level / Class *</label>
                <select
                  value={learnerForm.academicLevel}
                  onChange={(e) => setLearnerForm({ ...learnerForm, academicLevel: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                >
                  <option value="Primary Class / CM2">Primary Class / CM2</option>
                  <option value="Form 1 / 6ème">Form 1 / 6ème</option>
                  <option value="Form 2 / 5ème">Form 2 / 5ème</option>
                  <option value="Form 3 / 4ème">Form 3 / 4ème</option>
                  <option value="Form 4 / 3ème">Form 4 / 3ème (BEPC / GCE O-Level)</option>
                  <option value="Lower Sixth / 1ère">Lower Sixth / 1ère (Probatoire)</option>
                  <option value="Upper Sixth / Terminale">Upper Sixth / Terminale (BAC / GCE A-Level)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">School Attending</label>
                <input
                  type="text"
                  value={learnerForm.schoolName}
                  onChange={(e) => setLearnerForm({ ...learnerForm, schoolName: e.target.value })}
                  placeholder="e.g. Lycée Joss"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Medical Notes / Special Needs</label>
                <input
                  type="text"
                  value={learnerForm.medicalNotes}
                  onChange={(e) => setLearnerForm({ ...learnerForm, medicalNotes: e.target.value })}
                  placeholder="e.g. None or asthma details"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Learning Goals</label>
                <textarea
                  rows={2}
                  value={learnerForm.learningGoals}
                  onChange={(e) => setLearnerForm({ ...learnerForm, learningGoals: e.target.value })}
                  placeholder="e.g. Academic improvement in science subjects"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddLearnerModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#18A558] text-white font-bold border border-emerald-500 hover:bg-emerald-700 cursor-pointer"
                >
                  Save Learner Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MAKE PAYMENT DIRECTLY MODAL */}
      {showMakePaymentModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl text-white text-xs">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div>
                <h3 className="font-heading font-extrabold text-base text-white">Make Direct Tuition Payment</h3>
                <p className="text-slate-400">Record Mobile Money, Bank Transfer, Card, or Cash Deposit</p>
              </div>
              <button onClick={() => setShowMakePaymentModal(false)} className="text-slate-400 hover:text-white font-bold text-lg">×</button>
            </div>

            <form onSubmit={handleMakePaymentSubmit} className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Select Learner *</label>
                <select
                  value={paymentForm.learnerName}
                  onChange={e => setPaymentForm({ ...paymentForm, learnerName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                >
                  {learners.map(l => (
                    <option key={l.id} value={l.fullName}>{l.fullName} ({l.academicLevel})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Payment Method *</label>
                <select
                  value={paymentForm.method}
                  onChange={e => setPaymentForm({ ...paymentForm, method: e.target.value as PaymentMethod })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                >
                  <option value="Mobile Money">Mobile Money (MTN / Orange)</option>
                  <option value="Bank transfer">Bank Transfer (UBA / CCA / Afriland)</option>
                  <option value="Cash">Cash Deposit at Center</option>
                  <option value="Online payment">Online Payment Gateway</option>
                  <option value="Card">Credit / Debit Card</option>
                  <option value="Custom method">Custom Payment Method</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Amount *</label>
                  <input
                    type="number"
                    required
                    min={1000}
                    value={paymentForm.amount}
                    onChange={e => setPaymentForm({ ...paymentForm, amount: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-emerald-400 font-bold font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Currency</label>
                  <input
                    type="text"
                    disabled
                    value={paymentForm.currency}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 text-slate-400 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Transaction Reference Code *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. MOMO-9883421 or UBA-TRF-0012"
                  value={paymentForm.transactionRef}
                  onChange={e => setPaymentForm({ ...paymentForm, transactionRef: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Notes / Remarks</label>
                <input
                  type="text"
                  placeholder="e.g. August tuition settlement"
                  value={paymentForm.notes}
                  onChange={e => setPaymentForm({ ...paymentForm, notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowMakePaymentModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#18A558] text-white font-bold border border-emerald-500 hover:bg-emerald-700 cursor-pointer"
                >
                  Confirm Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PRINTABLE / VIEW INVOICE MODAL */}
      {selectedInvoice && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl relative text-xs">
            <button
              onClick={() => setSelectedInvoice(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-800 font-bold text-xl cursor-pointer"
            >
              ×
            </button>

            {/* Header Branding */}
            <div className="border-b-2 border-slate-200 pb-4 flex justify-between items-start">
              <div>
                <span className="bg-[#123B6D] text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase">
                  Official Invoice
                </span>
                <h2 className="text-xl font-extrabold font-heading text-[#123B6D] mt-2">
                  {selectedInvoice.branding.centerName}
                </h2>
                <p className="text-slate-500 text-[11px] mt-0.5">{selectedInvoice.branding.address}</p>
                <p className="text-slate-500 text-[11px]">Tel: {selectedInvoice.branding.phone} | Email: {selectedInvoice.branding.email}</p>
              </div>
              <div className="text-right font-mono">
                <p className="text-lg font-bold text-[#F5B700]">{selectedInvoice.invoiceNumber}</p>
                <p className="text-slate-500 text-[11px]">Date: {selectedInvoice.issueDate}</p>
                <p className="text-slate-500 text-[11px]">Due Date: {selectedInvoice.dueDate}</p>
              </div>
            </div>

            {/* Billed To */}
            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div>
                <p className="font-bold text-slate-400 uppercase text-[10px]">Billed To Parent:</p>
                <p className="font-bold text-slate-900 text-sm">{selectedInvoice.parentName}</p>
                <p className="text-slate-600">Learner: {selectedInvoice.learnerName}</p>
              </div>
              <div>
                <p className="font-bold text-slate-400 uppercase text-[10px]">Repetition Service:</p>
                <p className="font-bold text-slate-900">{selectedInvoice.service}</p>
                <p className="text-slate-600">{selectedInvoice.packageName}</p>
              </div>
            </div>

            {/* Line Items */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-100 border-b border-slate-200 text-slate-600 uppercase font-bold text-[10px]">
                  <tr>
                    <th className="p-3">Description</th>
                    <th className="p-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3 font-semibold">{selectedInvoice.service} ({selectedInvoice.packageName})</td>
                    <td className="p-3 text-right font-mono font-bold">{selectedInvoice.amount.toLocaleString()} XAF</td>
                  </tr>
                  {selectedInvoice.discount > 0 && (
                    <tr className="text-sky-600">
                      <td className="p-3 font-semibold">Special Discount Applied</td>
                      <td className="p-3 text-right font-mono font-bold">- {selectedInvoice.discount.toLocaleString()} XAF</td>
                    </tr>
                  )}
                  {selectedInvoice.amountPaid > 0 && (
                    <tr className="text-emerald-600">
                      <td className="p-3 font-semibold">Previous Settlements Paid</td>
                      <td className="p-3 text-right font-mono font-bold">- {selectedInvoice.amountPaid.toLocaleString()} XAF</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Total Balance & Payment Info */}
            <div className="flex justify-between items-center bg-[#123B6D] text-white p-4 rounded-2xl">
              <div>
                <p className="text-[10px] uppercase text-slate-300 font-bold">Payment Methods & Accounts:</p>
                <p className="text-xs font-mono text-[#F5B700]">{selectedInvoice.paymentInfo}</p>
              </div>
              <div className="text-right font-mono">
                <p className="text-[10px] uppercase text-slate-300 font-bold">Amount Due:</p>
                <p className="text-2xl font-extrabold text-[#F5B700]">{selectedInvoice.amountDue.toLocaleString()} XAF</p>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setSelectedInvoice(null)}
                className="px-4 py-2 rounded-xl bg-slate-200 text-slate-800 font-bold hover:bg-slate-300 cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2 rounded-xl bg-[#123B6D] text-white font-bold hover:bg-slate-800 cursor-pointer flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-[#F5B700]" /> Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PRINTABLE / VIEW RECEIPT MODAL */}
      {selectedReceipt && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative text-xs space-y-5">
            <button
              onClick={() => setSelectedReceipt(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-800 font-bold text-xl cursor-pointer"
            >
              ×
            </button>

            {/* Header */}
            <div className="border-b-2 border-emerald-500 pb-3 text-center space-y-1">
              <span className="bg-emerald-600 text-white text-[10px] font-extrabold px-3 py-0.5 rounded-full uppercase">
                OFFICIAL PAYMENT RECEIPT
              </span>
              <h2 className="text-lg font-extrabold text-[#123B6D] font-heading mt-1">{selectedReceipt.branding.centerName}</h2>
              <p className="text-slate-500 text-[10px]">{selectedReceipt.centerName}</p>
              <p className="text-slate-500 text-[10px]">{selectedReceipt.branding.address} | Tel: {selectedReceipt.branding.phone}</p>
            </div>

            {/* Receipt Details */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 font-mono">
              <div className="flex justify-between border-b border-slate-200 pb-1.5">
                <span className="text-slate-500">Receipt Number:</span>
                <span className="font-bold text-[#123B6D]">{selectedReceipt.receiptNumber}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-1.5">
                <span className="text-slate-500">Payment ID:</span>
                <span className="font-bold text-slate-800">{selectedReceipt.paymentId}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-1.5">
                <span className="text-slate-500">Parent Name:</span>
                <span className="font-bold text-slate-800">{selectedReceipt.parentName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-1.5">
                <span className="text-slate-500">Learner Name:</span>
                <span className="font-bold text-slate-800">{selectedReceipt.learnerName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-1.5">
                <span className="text-slate-500">Payment Method:</span>
                <span className="font-bold text-amber-600">{selectedReceipt.method}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-1.5">
                <span className="text-slate-500">Transaction Reference:</span>
                <span className="font-bold text-slate-800">{selectedReceipt.transactionRef}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-slate-500">Date Paid:</span>
                <span className="font-bold text-slate-800">{selectedReceipt.date}</span>
              </div>
            </div>

            {/* Total Paid Badge */}
            <div className="bg-emerald-50 border border-emerald-300 p-4 rounded-2xl text-center">
              <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-wider block">Total Amount Received</span>
              <span className="text-2xl font-extrabold text-emerald-700 font-mono">
                {selectedReceipt.amount.toLocaleString()} {selectedReceipt.currency}
              </span>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setSelectedReceipt(null)}
                className="px-4 py-2 rounded-xl bg-slate-200 text-slate-800 font-bold hover:bg-slate-300 cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 cursor-pointer flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-white" /> Print Official Receipt
              </button>
            </div>
          </div>
        </div>
      )}


    </div>
  );
};
