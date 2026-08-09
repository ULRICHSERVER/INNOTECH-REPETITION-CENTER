import React, { useEffect, useState } from 'react';
import { 
  Language, 
  RepetitionRequest, 
  RepetitionRecord, 
  RepetitionGroup, 
  RepetitionRequestStatus,
  PaymentRecord,
  FinancialInvoice,
  FinancialReceipt,
  ExpenseRecord,
  FinancialSummaryReport,
  AuditLogRecord,
  PaymentMethod
} from '../types';
import { getTranslation } from '../i18n/translations';
import { StatusBadge } from '../components/StatusBadge';
import { 
  Building2, 
  Users, 
  BookOpen, 
  DollarSign, 
  Megaphone, 
  CheckCircle2, 
  UserCheck, 
  Award,
  Clock,
  Layers,
  ArrowRight,
  Plus,
  RefreshCw,
  GitMerge,
  Split,
  UserPlus,
  ArrowLeftRight,
  Eye,
  X,
  FileText,
  Calendar,
  AlertCircle,
  FileSpreadsheet,
  Receipt,
  Trash2,
  Filter,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  Download,
  Bell,
  MessageSquare,
  Share2
} from 'lucide-react';
import { IRCConnect } from '../components/IRCConnect';
import { NotificationCenter } from '../components/NotificationCenter';
import { ExternalChannelsManager } from '../components/ExternalChannelsManager';
import { CMSManager } from '../components/CMSManager';
import { PlansManager } from '../components/PlansManager';

interface AdminPortalProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);
  const [activeTab, setActiveTab] = useState<
    'requests' | 'repetitions' | 'groups' | 'schedules' | 'tutors' | 'announcements' | 'finance' | 'chat' | 'external-channels' | 'plans'
  >('requests');

  
  // Notification Center State
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);
  const [unreadNotificationCount, setUnreadNotificationCount] = useState(2);
  
  const [requests, setRequests] = useState<RepetitionRequest[]>([]);
  const [repetitions, setRepetitions] = useState<RepetitionRecord[]>([]);
  const [groups, setGroups] = useState<RepetitionGroup[]>([]);
  const [schedules, setSchedules] = useState<any[]>([]);
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Selected items for Modals
  const [selectedRequest, setSelectedRequest] = useState<RepetitionRequest | null>(null);
  const [selectedRepetition, setSelectedRepetition] = useState<RepetitionRecord | null>(null);
  
  // Group & Schedule Modals
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [showMergeModal, setShowMergeModal] = useState(false);
  const [showSplitModal, setShowSplitModal] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showAutoAssignModal, setShowAutoAssignModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  // Conflict state
  const [conflictWarnings, setConflictWarnings] = useState<string[]>([]);
  const [isCheckingConflict, setIsCheckingConflict] = useState(false);

  // Schedule Form State
  const [schForm, setSchForm] = useState({
    title: 'Secondary STEM Group Master Schedule',
    tutorId: 101,
    tutorName: 'Prof. Emmanuel Nsangou',
    room: 'Room 204',
    onlineLink: '',
    days: ['Monday', 'Wednesday', 'Friday'],
    startTime: '16:00',
    endTime: '18:00',
    frequency: 'Weekly',
    recurrence: 'Every week on Mon, Wed, Fri',
    duration: '2 Hours',
    startDate: '2026-08-01',
    endDate: '2026-11-30',
    groupCode: 'S-01',
    capacityLimit: 8,
    assignedLearnerCodes: ['LRN-2026-001']
  });

  // Group Form States
  const [newGroupForm, setNewGroupForm] = useState({
    groupCode: '',
    name: '',
    category: 'Secondary' as 'Primary' | 'Secondary' | 'University' | 'Workers',
    academicLevel: 'Form 4 / 3ème',
    service: 'Small Group Repetition',
    center: 'Douala Akwa Main Branch',
    room: 'Room 101',
    capacity: 8,
    tutorName: 'Prof. Emmanuel Nsangou',
    deliveryMode: 'Physical' as 'Physical' | 'Online',
    days: 'Monday, Wednesday, Friday',
    timeSlot: '16:00 - 18:00'
  });

  const [mergeForm, setMergeForm] = useState({ sourceGroupId: '', targetGroupId: '' });
  const [splitForm, setSplitForm] = useState({ sourceGroupId: '', newGroupCode: '', newGroupName: '', selectedLearnerCodes: [] as string[] });
  const [transferForm, setTransferForm] = useState({ learnerCode: '', sourceGroupId: '', targetGroupId: '' });
  const [autoAssignForm, setAutoAssignForm] = useState({ learnerName: 'Marc Dupont', classLevel: 'Form 4', category: 'Secondary', deliveryMode: 'Physical', parentName: 'Jean Dupont', parentPhone: '+237 670 112 233' });

  // Status Filter
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Static Tutors & Announcements
  const [tutors] = useState([
    { id: 101, name: 'Prof. Emmanuel Nsangou', specialty: 'STEM (Math/Physics)', status: 'active', assignedCount: 4 },
    { id: 102, name: 'Mme. Beatrice Mbarga', specialty: 'Languages & Dictation', status: 'active', assignedCount: 3 },
    { id: 103, name: 'Mr. Pierre Tchinda', specialty: 'Primary Education', status: 'active', assignedCount: 2 },
    { id: 104, name: 'Dr. Martial Kengne', specialty: 'Advanced Calculus & University Exams', status: 'active', assignedCount: 5 }
  ]);

  const [announcements, setAnnouncements] = useState([
    { id: 1, title: 'Term 1 Registration Open for Home & Online Repetitions', date: '2026-08-01', important: true }
  ]);
  const [newNoticeTitle, setNewNoticeTitle] = useState('');

  // Finance Module State
  const [financeSubTab, setFinanceSubTab] = useState<'overview' | 'payments' | 'invoices' | 'expenses' | 'audit_logs'>('overview');
  const [financeTimeframe, setFinanceTimeframe] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('monthly');
  const [financePayments, setFinancePayments] = useState<PaymentRecord[]>([]);
  const [financeInvoices, setFinanceInvoices] = useState<FinancialInvoice[]>([]);
  const [financeReceipts, setFinanceReceipts] = useState<FinancialReceipt[]>([]);
  const [financeExpenses, setFinanceExpenses] = useState<ExpenseRecord[]>([]);
  const [financeSummary, setFinanceSummary] = useState<FinancialSummaryReport | null>(null);
  const [financeAuditLogs, setFinanceAuditLogs] = useState<AuditLogRecord[]>([]);

  // Finance Modals & Selected Objects
  const [selectedInvoice, setSelectedInvoice] = useState<FinancialInvoice | null>(null);
  const [selectedReceipt, setSelectedReceipt] = useState<FinancialReceipt | null>(null);
  const [showAddExpenseModal, setShowAddExpenseModal] = useState(false);
  const [showCreateInvoiceModal, setShowCreateInvoiceModal] = useState(false);

  // Forms for Expense & Invoice creation
  const [expenseForm, setExpenseForm] = useState({
    category: 'Staff/tutor payments',
    amount: 120000,
    description: 'Bi-weekly tutor disbursements for Douala Akwa branch',
    date: new Date().toISOString().split('T')[0],
    paidTo: 'Prof. Emmanuel Nsangou',
    reference: 'DISB-2026-0801'
  });

  const [invoiceForm, setInvoiceForm] = useState({
    parentName: 'Jean Dupont',
    learnerName: 'Marc Dupont',
    repetitionCode: 'REP-2026-001',
    service: 'Secondary GCE O-Level STEM Drill',
    packageName: 'Intensive STEM & Language Package',
    amount: 85000,
    discount: 5000,
    dueDate: '2026-08-15',
    paymentInfo: 'MTN MoMo: +237 677 889 900 / Orange Money: +237 699 000 111'
  });

  const loadAllData = () => {
    setLoading(true);
    Promise.all([
      fetch('/api/requests').then(r => r.json()),
      fetch('/api/repetitions').then(r => r.json()),
      fetch('/api/groups').then(r => r.json()),
      fetch('/api/schedules').then(r => r.json()),
      fetch('/api/sessions').then(r => r.json()),
      fetch(`/api/finance/summary?timeframe=${financeTimeframe}`).then(r => r.json()),
      fetch('/api/finance/payments').then(r => r.json()),
      fetch('/api/finance/invoices').then(r => r.json()),
      fetch('/api/finance/receipts').then(r => r.json()),
      fetch('/api/finance/expenses').then(r => r.json()),
      fetch('/api/finance/audit-logs').then(r => r.json())
    ]).then(([reqData, repData, grpData, schData, sesData, finSum, finPay, finInv, finRcp, finExp, finAudit]) => {
      setRequests(reqData || []);
      setRepetitions(repData || []);
      setGroups(grpData || []);
      setSchedules(schData || []);
      setSessions(sesData || []);
      
      if (finSum && !finSum.error) setFinanceSummary(finSum);
      if (Array.isArray(finPay)) setFinancePayments(finPay);
      if (Array.isArray(finInv)) setFinanceInvoices(finInv);
      if (Array.isArray(finRcp)) setFinanceReceipts(finRcp);
      if (Array.isArray(finExp)) setFinanceExpenses(finExp);
      if (Array.isArray(finAudit)) setFinanceAuditLogs(finAudit);

      setLoading(false);
    }).catch((err) => {
      console.error('Data load error:', err);
      setLoading(false);
    });
  };

  useEffect(() => {
    loadAllData();
  }, [financeTimeframe]);

  // Financial Handlers
  const handleUpdatePaymentStatus = async (paymentId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/finance/payments/${paymentId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        loadAllData();
      }
    } catch (err) {
      console.error('Failed to update payment status', err);
    }
  };

  const handleCreateExpenseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/finance/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expenseForm)
      });
      if (res.ok) {
        setShowAddExpenseModal(false);
        loadAllData();
      }
    } catch (err) {
      console.error('Failed to log expense', err);
    }
  };

  const handleDeleteExpense = async (expenseId: string) => {
    if (!window.confirm('Are you sure you want to delete this expense record? This action is logged in audit trails.')) return;
    try {
      const res = await fetch(`/api/finance/expenses/${expenseId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        loadAllData();
      }
    } catch (err) {
      console.error('Failed to delete expense', err);
    }
  };

  const handleCreateInvoiceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/finance/invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(invoiceForm)
      });
      if (res.ok) {
        setShowCreateInvoiceModal(false);
        loadAllData();
      }
    } catch (err) {
      console.error('Failed to create invoice', err);
    }
  };

  // Request status change
  const handleUpdateStatus = (reqId: string, newStatus: RepetitionRequestStatus) => {
    fetch(`/api/requests/${reqId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus, reviewNotes: `Status changed to ${newStatus} by Admin` })
    }).then(() => loadAllData());
  };

  // Convert Request to Repetition Record
  const handleConvertToRepetition = (reqItem: RepetitionRequest) => {
    fetch('/api/repetitions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        center: reqItem.locationMode.centerBranch || 'Douala Akwa Main Branch',
        parent: {
          name: reqItem.parentContact.fullName,
          phone: reqItem.parentContact.phone,
          email: reqItem.parentContact.email
        },
        learner: {
          name: reqItem.learnerInfo.fullName,
          classLevel: reqItem.learnerInfo.academicLevel
        },
        service: reqItem.service,
        subjects: reqItem.subjects,
        tutor: { name: 'Prof. Emmanuel Nsangou' },
        mode: reqItem.repetitionType,
        location: reqItem.locationMode.address || 'Douala',
        startDate: new Date().toISOString().split('T')[0],
        schedule: {
          days: reqItem.preferredSchedule.days,
          startTime: '16:00',
          endTime: '18:00',
          frequency: '3 sessions/week',
          sessionDuration: '2 Hours',
          recurrence: 'Weekly'
        },
        finance: {
          package: 'Standard Package',
          price: 70000,
          discount: 5000,
          amountPaid: 65000,
          amountDue: 0,
          paymentDeadline: new Date().toISOString().split('T')[0],
          paymentStatus: 'Paid'
        }
      })
    }).then(() => {
      handleUpdateStatus(reqItem.id, 'Active');
      setSelectedRequest(null);
      setActiveTab('repetitions');
    });
  };

  // Group Operations
  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    fetch('/api/groups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        groupCode: newGroupForm.groupCode,
        name: newGroupForm.name,
        category: newGroupForm.category,
        academicLevel: newGroupForm.academicLevel,
        service: newGroupForm.service,
        center: newGroupForm.center,
        room: newGroupForm.room,
        capacity: Number(newGroupForm.capacity),
        tutorName: newGroupForm.tutorName,
        deliveryMode: newGroupForm.deliveryMode,
        timetable: {
          days: newGroupForm.days.split(',').map(s => s.trim()),
          timeSlot: newGroupForm.timeSlot
        }
      })
    }).then(() => {
      setShowCreateGroup(false);
      loadAllData();
    });
  };

  const handleMergeGroups = (e: React.FormEvent) => {
    e.preventDefault();
    fetch('/api/groups/merge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(mergeForm)
    }).then(() => {
      setShowMergeModal(false);
      loadAllData();
    });
  };

  const handleSplitGroup = (e: React.FormEvent) => {
    e.preventDefault();
    fetch('/api/groups/split', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(splitForm)
    }).then(() => {
      setShowSplitModal(false);
      loadAllData();
    });
  };

  const handleTransferLearner = (e: React.FormEvent) => {
    e.preventDefault();
    fetch('/api/groups/transfer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(transferForm)
    }).then(() => {
      setShowTransferModal(false);
      loadAllData();
    });
  };

  const handleAutoAssign = (e: React.FormEvent) => {
    e.preventDefault();
    fetch('/api/groups/auto-assign', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(autoAssignForm)
    }).then(() => {
      setShowAutoAssignModal(false);
      loadAllData();
    });
  };

  const handleCreateNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle) return;
    setAnnouncements([{ id: Date.now(), title: newNoticeTitle, date: new Date().toISOString().split('T')[0], important: true }, ...announcements]);
    setNewNoticeTitle('');
  };

  // Schedule Conflict Detection
  const handleCheckConflict = async () => {
    setIsCheckingConflict(true);
    setConflictWarnings([]);
    try {
      const res = await fetch('/api/schedules/check-conflict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tutorId: schForm.tutorId,
          room: schForm.room,
          days: schForm.days,
          startTime: schForm.startTime,
          endTime: schForm.endTime,
          groupCode: schForm.groupCode,
          learnerCodes: schForm.assignedLearnerCodes
        })
      });
      if (res.ok) {
        const data = await res.json();
        setConflictWarnings(data.conflicts || []);
      }
    } catch (err) {
      console.error('Conflict check error', err);
    } finally {
      setIsCheckingConflict(false);
    }
  };

  const handleSaveSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/schedules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(schForm)
      });
      if (res.ok) {
        setShowScheduleModal(false);
        setConflictWarnings([]);
        loadAllData();
      }
    } catch (err) {
      console.error('Failed to save schedule', err);
    }
  };

  const filteredRequests = statusFilter === 'All' 
    ? requests 
    : requests.filter(r => r.status === statusFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-[#123B6D] text-white rounded-3xl p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xl border-b-8 border-[#F5B700]">
        <div>
          <span className="bg-[#123B6D] text-white border border-[#F5B700] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Center Management & Administration Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading mt-2">
            INNOTECH REPETITION CENTER Administration
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-1">
            Complete management of repetition requests, group assignments, tutor schedules, and learner records.
          </p>
        </div>

        <div className="flex gap-2 items-center">
          <button
            onClick={() => setShowNotificationCenter(true)}
            className="bg-[#F5B700] hover:bg-amber-400 text-slate-950 font-extrabold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 border border-amber-300 transition-all cursor-pointer shadow-lg relative"
            title="Open Notification Center"
          >
            <Bell className="w-4 h-4 fill-current" />
            <span>Notifications</span>
            {unreadNotificationCount > 0 && (
              <span className="bg-rose-600 text-white font-mono text-[10px] font-bold px-1.5 py-0.2 rounded-full border border-white">
                {unreadNotificationCount}
              </span>
            )}
          </button>

          <button
            onClick={loadAllData}
            className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 border border-white/20 transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#F5B700]" />
            <span>Refresh Workspace</span>
          </button>
        </div>
      </div>

      {/* Notification Center Modal */}
      <NotificationCenter
        currentRole="Admin"
        isOpen={showNotificationCenter}
        onClose={() => setShowNotificationCenter(false)}
        onUnreadCountChange={(c) => setUnreadNotificationCount(c)}
      />

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-2 text-xs font-bold font-heading">
        <button
          onClick={() => setActiveTab('requests')}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'requests' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <BookOpen className="w-4 h-4 text-[#F5B700]" /> Repetition Requests ({requests.length})
        </button>

        <button
          onClick={() => setActiveTab('repetitions')}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'repetitions' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <Calendar className="w-4 h-4 text-[#F5B700]" /> Repetition Records ({repetitions.length})
        </button>

        <button
          onClick={() => setActiveTab('groups')}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'groups' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <Users className="w-4 h-4 text-[#F5B700]" /> Group Management ({groups.length})
        </button>

        <button
          onClick={() => setActiveTab('schedules')}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'schedules' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <Clock className="w-4 h-4 text-[#F5B700]" /> Schedule & Conflict Control ({schedules.length})
        </button>

        <button
          onClick={() => setActiveTab('tutors')}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'tutors' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <UserCheck className="w-4 h-4 text-[#F5B700]" /> Certified Tutors ({tutors.length})
        </button>

        <button
          onClick={() => setActiveTab('announcements')}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'announcements' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <Megaphone className="w-4 h-4 text-[#F5B700]" /> Post Announcements
        </button>

        <button
          onClick={() => setActiveTab('finance')}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'finance' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <DollarSign className="w-4 h-4 text-[#F5B700]" /> Center Financials
        </button>

        <button
          onClick={() => setActiveTab('chat')}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'chat' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <MessageSquare className="w-4 h-4 text-emerald-400" /> IRC Connect
        </button>

        <button
          onClick={() => setActiveTab('external-channels')}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'external-channels' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <Share2 className="w-4 h-4 text-sky-400" /> External Channels
        </button>

        <button
          onClick={() => setActiveTab('plans')}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'plans' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <Layers className="w-4 h-4 text-amber-400" /> Plan & Limits
        </button>
      </div>

      {/* TAB: PLAN SUBSCRIPTION & LIMITS */}
      {activeTab === 'plans' && (
        <PlansManager lang={lang} userRole="admin" onPlanChanged={loadAllData} />
      )}

      {/* TAB 1: REPETITION REQUESTS */}
      {activeTab === 'requests' && (

        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-lg font-heading font-bold text-white">Public & Registered Repetition Requests</h2>
              <p className="text-xs text-slate-400">Review requests, change workflow status, and convert into active repetitions.</p>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400 font-semibold">Filter Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-[#1E293B] border border-white/10 text-white px-3 py-1.5 rounded-xl font-bold focus:outline-hidden"
              >
                <option value="All">All Statuses ({requests.length})</option>
                <option value="New">New</option>
                <option value="Under Review">Under Review</option>
                <option value="Contacted">Contacted</option>
                <option value="Accepted">Accepted</option>
                <option value="Waiting for Payment">Waiting for Payment</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          {loading ? (
            <p className="text-xs text-slate-400">Loading requests...</p>
          ) : (
            <div className="bg-[#1E293B] rounded-2xl border border-white/10 overflow-hidden shadow-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 border-b border-white/10 font-bold text-slate-300 uppercase">
                  <tr>
                    <th className="p-4">Req Code</th>
                    <th className="p-4">Parent / Contact</th>
                    <th className="p-4">Learner Info</th>
                    <th className="p-4">Service & Mode</th>
                    <th className="p-4">Subjects</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-slate-200">
                  {filteredRequests.map((r) => {
                    const parentName = r.parentContact?.fullName || (r as any).parentName || 'Parent';
                    const parentPhone = r.parentContact?.phone || (r as any).phone || '';
                    const learnerName = r.learnerInfo?.fullName || (r as any).learnerName || 'Learner';
                    const classLevel = r.learnerInfo?.academicLevel || (r as any).learnerClass || '';
                    const subjs = Array.isArray(r.subjects) ? r.subjects.join(', ') : r.subjects;

                    return (
                      <tr key={r.id} className="hover:bg-white/5">
                        <td className="p-4 font-mono font-bold text-[#F5B700]">{r.id}</td>
                        <td className="p-4 font-bold text-white">
                          {parentName}
                          <br />
                          <span className="text-[10px] text-slate-400 font-normal">{parentPhone}</span>
                        </td>
                        <td className="p-4">
                          <p className="font-bold text-white">{learnerName}</p>
                          <p className="text-[10px] text-slate-400">{classLevel}</p>
                        </td>
                        <td className="p-4">
                          <p className="font-semibold text-slate-200">{r.service || (r as any).servicePackage}</p>
                          <StatusBadge status={r.repetitionType} />
                        </td>
                        <td className="p-4 text-slate-300 max-w-xs truncate">{subjs}</td>
                        <td className="p-4">
                          <StatusBadge status={r.status} />
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => setSelectedRequest(r)}
                            className="bg-[#123B6D] hover:bg-[#123B6D]/80 text-[#F5B700] border border-[#F5B700]/30 px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" /> Review & Manage
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: REPETITION RECORDS (LIFECYCLE) */}
      {activeTab === 'repetitions' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-heading font-bold text-white">Active & Scheduled Repetition Records</h2>
            <p className="text-xs text-slate-400">Detailed repetition lifecycle, schedules, payment status, and progress observations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {repetitions.map((rep) => (
              <div key={rep.id} className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-4 shadow-xl text-xs text-white">
                <div className="flex justify-between items-start border-b border-white/10 pb-3">
                  <div>
                    <span className="font-mono text-[#F5B700] font-bold text-sm">{rep.repetitionCode}</span>
                    <h3 className="font-heading font-extrabold text-base text-white mt-1">{rep.learner.name}</h3>
                    <p className="text-[11px] text-slate-400">{rep.learner.classLevel} • {rep.center}</p>
                  </div>
                  <StatusBadge status={rep.status} />
                </div>

                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <div>
                    <span className="text-slate-400 block font-semibold">Parent Contact:</span>
                    <p className="font-bold text-white">{rep.parent.name}</p>
                    <p className="text-slate-400">{rep.parent.phone}</p>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Assigned Tutor:</span>
                    <p className="font-bold text-[#F5B700]">{rep.tutor.name}</p>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Schedule:</span>
                    <p className="font-bold text-white">{rep.schedule.days.join(', ')}</p>
                    <p className="text-slate-400">{rep.schedule.startTime} - {rep.schedule.endTime}</p>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Financial Status:</span>
                    <p className="font-bold text-emerald-400">{rep.finance.price.toLocaleString()} XAF ({rep.finance.paymentStatus})</p>
                  </div>
                </div>

                <div className="bg-slate-900/80 p-3 rounded-xl border border-white/5 space-y-1">
                  <span className="text-[#F5B700] font-bold text-[10px] uppercase">Progress Observations:</span>
                  <p className="text-slate-300 text-[11px]">{rep.progress.observations}</p>
                  <p className="text-[10px] text-emerald-400 font-bold">Attendance Rate: {rep.progress.attendanceRate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: GROUP MANAGEMENT */}
      {activeTab === 'groups' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-lg font-heading font-bold text-white">Group Management & Capacity Controller</h2>
              <p className="text-xs text-slate-400">Manage repetition groups, merge/split batches, transfer learners, and perform auto-assignment.</p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <button
                onClick={() => setShowCreateGroup(true)}
                className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 border border-emerald-500 shadow-md cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Create Group
              </button>

              <button
                onClick={() => setShowMergeModal(true)}
                className="bg-[#123B6D] hover:bg-[#123B6D]/80 text-[#F5B700] font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 border border-[#F5B700]/30 cursor-pointer"
              >
                <GitMerge className="w-4 h-4" /> Merge Groups
              </button>

              <button
                onClick={() => setShowSplitModal(true)}
                className="bg-[#123B6D] hover:bg-[#123B6D]/80 text-sky-300 font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 border border-sky-500/30 cursor-pointer"
              >
                <Split className="w-4 h-4" /> Split Group
              </button>

              <button
                onClick={() => setShowTransferModal(true)}
                className="bg-[#123B6D] hover:bg-[#123B6D]/80 text-amber-300 font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 border border-amber-500/30 cursor-pointer"
              >
                <ArrowLeftRight className="w-4 h-4" /> Transfer Learner
              </button>

              <button
                onClick={() => setShowAutoAssignModal(true)}
                className="bg-purple-900/80 hover:bg-purple-800 text-purple-200 font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 border border-purple-500/40 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" /> Auto-Assign
              </button>
            </div>
          </div>

          {/* Group Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groups.map((grp) => {
              const isFull = grp.learners.length >= grp.capacity;
              return (
                <div key={grp.id} className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-4 shadow-xl text-xs text-white flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start border-b border-white/10 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[#F5B700] font-extrabold text-base bg-slate-900 px-2 py-0.5 rounded border border-white/10">
                            {grp.groupCode}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                            isFull ? 'bg-rose-950 text-rose-300 border-rose-500/40' : 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                          }`}>
                            {isFull ? 'FULL' : 'ACTIVE'}
                          </span>
                        </div>
                        <h3 className="font-heading font-bold text-sm text-white mt-2">{grp.name}</h3>
                        <p className="text-[11px] text-slate-400">{grp.category} Track • {grp.academicLevel}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div>
                        <span className="text-slate-400 block font-semibold">Center & Room:</span>
                        <p className="font-bold text-white">{grp.center}</p>
                        <p className="text-slate-400">{grp.room}</p>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-semibold">Capacity Occupancy:</span>
                        <p className="font-bold text-[#F5B700]">{grp.learners.length} / {grp.capacity} Seats</p>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-semibold">Tutor Assigned:</span>
                        <p className="font-bold text-emerald-400">{grp.tutorName || 'Unassigned'}</p>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-semibold">Timetable Slot:</span>
                        <p className="font-bold text-white">{grp.timetable.timeSlot}</p>
                        <p className="text-slate-400">{grp.timetable.days.join(', ')}</p>
                      </div>
                    </div>

                    <div className="bg-slate-900/90 p-3 rounded-xl border border-white/5 space-y-2">
                      <span className="text-[#F5B700] font-bold text-[11px]">Enrolled Learners ({grp.learners.length}):</span>
                      {grp.learners.length === 0 ? (
                        <p className="text-slate-500 text-[11px] italic">No learners enrolled yet in this group section.</p>
                      ) : (
                        <div className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
                          {grp.learners.map((lrn, i) => (
                            <div key={i} className="flex justify-between items-center text-[11px] bg-slate-800/80 p-1.5 rounded-lg border border-white/5">
                              <div>
                                <p className="font-bold text-white">{lrn.learnerName} <span className="font-mono text-[10px] text-[#F5B700]">({lrn.learnerCode})</span></p>
                                <p className="text-[10px] text-slate-400">Parent: {lrn.parentName} ({lrn.parentPhone})</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/10 flex justify-between items-center text-[11px]">
                    <span className="text-slate-400 font-semibold">Attendance Rate: <strong className="text-emerald-400">{grp.attendanceRate}%</strong></span>
                    <span className="text-slate-400 font-semibold">Score: <strong className="text-[#F5B700]">{grp.performanceScore}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB FOR SCHEDULE & CONFLICT CONTROL */}
      {activeTab === 'schedules' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-lg font-heading font-bold text-white">Master Timetable & Conflict Control Center</h2>
              <p className="text-xs text-slate-400">Build daily/weekly/monthly/custom schedules with automated conflict prevention for Tutors, Rooms, Learners & Capacity.</p>
            </div>

            <button
              onClick={() => {
                setShowScheduleModal(true);
                handleCheckConflict();
              }}
              className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 border border-emerald-500 shadow-md cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Create Master Schedule
            </button>
          </div>

          {/* Master Schedules Table */}
          <div className="bg-[#1E293B] rounded-2xl border border-white/10 overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 border-b border-white/10 font-bold text-slate-300 uppercase">
                  <tr>
                    <th className="p-4">Schedule ID</th>
                    <th className="p-4">Title / Group</th>
                    <th className="p-4">Assigned Tutor</th>
                    <th className="p-4">Room / Online Link</th>
                    <th className="p-4">Days & Time</th>
                    <th className="p-4">Recurrence</th>
                    <th className="p-4">Capacity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-slate-200">
                  {schedules.map((sch) => (
                    <tr key={sch.id} className="hover:bg-white/5">
                      <td className="p-4 font-mono font-bold text-[#F5B700]">{sch.id}</td>
                      <td className="p-4 font-bold text-white">
                        {sch.title}
                        <br />
                        <span className="text-[10px] text-emerald-400 font-mono">Code: {sch.groupCode || 'Individual'}</span>
                      </td>
                      <td className="p-4 text-slate-200 font-bold">{sch.tutorName}</td>
                      <td className="p-4 text-amber-300 font-medium">{sch.room} {sch.onlineLink && '(Online Link Active)'}</td>
                      <td className="p-4">
                        <p className="font-bold text-white">{sch.days.join(', ')}</p>
                        <p className="text-slate-400 text-[11px] font-mono">{sch.startTime} - {sch.endTime}</p>
                      </td>
                      <td className="p-4 font-semibold text-slate-300">{sch.frequency} ({sch.recurrence})</td>
                      <td className="p-4 font-mono font-bold text-emerald-400">{sch.capacityLimit || 8} Seats</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: TUTORS */}
      {activeTab === 'tutors' && (
        <div className="space-y-6">
          <h2 className="text-lg font-heading font-bold text-white">Certified Center Tutors & Pedagogy Roster</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tutors.map((t) => (
              <div key={t.id} className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-xl">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-heading font-bold text-base text-white">{t.name}</h3>
                    <p className="text-xs text-slate-400">{t.specialty}</p>
                  </div>
                  <StatusBadge status={t.status} />
                </div>
                <p className="text-xs text-slate-300 font-medium">Currently assigned to <span className="text-[#F5B700] font-bold">{t.assignedCount}</span> active repetition groups.</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: ANNOUNCEMENTS & CMS HUB */}
      {activeTab === 'announcements' && (
        <div className="space-y-4">
          <CMSManager />
        </div>
      )}

      {/* TAB 6: FINANCE & PAYMENT MANAGEMENT */}
      {activeTab === 'finance' && (
        <div className="space-y-6">
          {/* Finance Module Header & Timeframe Switcher */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl">
            <div>
              <h2 className="text-lg font-heading font-extrabold text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-[#F5B700]" /> Center Financial Management & Control Core
              </h2>
              <p className="text-xs text-slate-300">Complete revenue tracking, disburments, expenses, invoices, receipts, and audit trails.</p>
            </div>

            {/* Timeframe Selector */}
            <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-white/10 text-xs">
              <span className="text-slate-400 font-bold px-2 text-[10px] uppercase">Timeframe:</span>
              {(['daily', 'weekly', 'monthly', 'yearly'] as const).map(tf => (
                <button
                  key={tf}
                  onClick={() => setFinanceTimeframe(tf)}
                  className={`px-3 py-1.5 rounded-xl font-bold uppercase text-[10px] transition-all cursor-pointer ${
                    financeTimeframe === tf 
                      ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-sm' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* Sub-Navigation Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3 text-xs">
            <button
              onClick={() => setFinanceSubTab('overview')}
              className={`px-4 py-2 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-2 ${
                financeSubTab === 'overview'
                  ? 'bg-[#18A558] text-white border border-emerald-400 shadow-md'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              <TrendingUp className="w-4 h-4" /> Overview & Revenue Summary
            </button>
            <button
              onClick={() => setFinanceSubTab('payments')}
              className={`px-4 py-2 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-2 ${
                financeSubTab === 'payments'
                  ? 'bg-[#18A558] text-white border border-emerald-400 shadow-md'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              <DollarSign className="w-4 h-4" /> Payments & Transactions ({financePayments.length})
            </button>
            <button
              onClick={() => setFinanceSubTab('invoices')}
              className={`px-4 py-2 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-2 ${
                financeSubTab === 'invoices'
                  ? 'bg-[#18A558] text-white border border-emerald-400 shadow-md'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" /> Invoices & Receipts
            </button>
            <button
              onClick={() => setFinanceSubTab('expenses')}
              className={`px-4 py-2 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-2 ${
                financeSubTab === 'expenses'
                  ? 'bg-[#18A558] text-white border border-emerald-400 shadow-md'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              <TrendingDown className="w-4 h-4" /> Center Expenses ({financeExpenses.length})
            </button>
            <button
              onClick={() => setFinanceSubTab('audit_logs')}
              className={`px-4 py-2 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-2 ${
                financeSubTab === 'audit_logs'
                  ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#F5B700]" /> Security Audit Logs ({financeAuditLogs.length})
            </button>
          </div>

          {/* SUB-VIEW 1: OVERVIEW & REVENUE SUMMARY */}
          {financeSubTab === 'overview' && financeSummary && (
            <div className="space-y-6">
              {/* Financial KPI Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-xs">
                <div className="bg-[#1E293B] p-5 rounded-2xl border border-white/10 space-y-2 shadow-xl">
                  <p className="text-slate-400 font-bold uppercase text-[10px]">Expected Revenue (Invoiced)</p>
                  <p className="text-2xl font-bold font-heading text-white">{financeSummary.revenue.expected.toLocaleString()} XAF</p>
                  <p className="text-[10px] text-slate-400">Total gross tuition billed</p>
                </div>

                <div className="bg-[#1E293B] p-5 rounded-2xl border border-white/10 space-y-2 shadow-xl">
                  <p className="text-slate-400 font-bold uppercase text-[10px]">Received Revenue (Collected)</p>
                  <p className="text-2xl font-bold font-heading text-[#18A558]">{financeSummary.revenue.received.toLocaleString()} XAF</p>
                  <p className="text-[10px] text-emerald-400/80">Confirmed settlements</p>
                </div>

                <div className="bg-[#1E293B] p-5 rounded-2xl border border-white/10 space-y-2 shadow-xl">
                  <p className="text-slate-400 font-bold uppercase text-[10px]">Outstanding Revenue</p>
                  <p className="text-2xl font-bold font-heading text-amber-400">{financeSummary.revenue.outstanding.toLocaleString()} XAF</p>
                  <p className="text-[10px] text-amber-300/80">Pending parent payments</p>
                </div>

                <div className="bg-[#1E293B] p-5 rounded-2xl border border-white/10 space-y-2 shadow-xl">
                  <p className="text-slate-400 font-bold uppercase text-[10px]">Total Expenses</p>
                  <p className="text-2xl font-bold font-heading text-rose-400">{financeSummary.expenses.total.toLocaleString()} XAF</p>
                  <p className="text-[10px] text-rose-300/80">Disbursements & operating costs</p>
                </div>

                <div className="bg-[#123B6D] p-5 rounded-2xl border border-[#F5B700]/30 space-y-2 shadow-xl">
                  <p className="text-[#F5B700] font-bold uppercase text-[10px]">Center Net Earnings</p>
                  <p className="text-2xl font-extrabold font-heading text-[#F5B700]">{financeSummary.netEarnings.toLocaleString()} XAF</p>
                  <p className="text-[10px] text-slate-300">Received Revenue - Expenses</p>
                </div>
              </div>

              {/* Net Earnings Calculation Visualizer */}
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 space-y-3 shadow-xl text-xs">
                <h3 className="font-heading font-extrabold text-white text-sm">Earnings Breakdown Formula ({financeSummary.timeframe.toUpperCase()})</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/80 p-4 rounded-2xl border border-white/5 font-mono">
                  <div className="space-y-1">
                    <span className="text-slate-400 text-[10px]">Received Revenue (A):</span>
                    <p className="text-lg font-bold text-emerald-400">{financeSummary.revenue.received.toLocaleString()} XAF</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-slate-400 text-[10px]">Center Expenses (B):</span>
                    <p className="text-lg font-bold text-rose-400">- {financeSummary.expenses.total.toLocaleString()} XAF</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-slate-400 text-[10px]">Net Earnings (A - B):</span>
                    <p className="text-lg font-extrabold text-[#F5B700]">{financeSummary.netEarnings.toLocaleString()} XAF</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SUB-VIEW 2: PAYMENTS & TRANSACTIONS */}
          {financeSubTab === 'payments' && (
            <div className="space-y-6">
              <div className="bg-[#1E293B] rounded-3xl border border-white/10 overflow-hidden shadow-xl text-xs">
                <div className="p-4 border-b border-white/10 bg-slate-900/60 flex justify-between items-center">
                  <h3 className="font-bold text-white font-heading">All Payment Transactions ({financePayments.length})</h3>
                  <span className="text-slate-400 text-[11px]">Protected & audited log</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-900 border-b border-white/10 font-bold text-slate-300 uppercase text-[10px]">
                      <tr>
                        <th className="p-3.5">Payment ID</th>
                        <th className="p-3.5">Parent & Learner</th>
                        <th className="p-3.5">Repetition Code</th>
                        <th className="p-3.5">Amount</th>
                        <th className="p-3.5">Method</th>
                        <th className="p-3.5">Ref / Date</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-slate-200">
                      {financePayments.map((p) => (
                        <tr key={p.id} className="hover:bg-white/5">
                          <td className="p-3.5 font-mono font-bold text-[#F5B700]">{p.id}</td>
                          <td className="p-3.5 font-bold text-white">
                            {p.parentName}
                            <span className="block text-[10px] text-slate-400 font-normal">Learner: {p.learnerName}</span>
                          </td>
                          <td className="p-3.5 font-mono text-slate-300">{p.repetitionCode}</td>
                          <td className="p-3.5 font-mono font-bold text-emerald-400">{p.amount.toLocaleString()} {p.currency}</td>
                          <td className="p-3.5 font-semibold text-amber-300">{p.method}</td>
                          <td className="p-3.5 font-mono text-[11px] text-slate-300">
                            {p.transactionRef}
                            <span className="block text-[10px] text-slate-400">{p.date}</span>
                          </td>
                          <td className="p-3.5"><StatusBadge status={p.status} /></td>
                          <td className="p-3.5">
                            <div className="flex gap-1.5">
                              {p.status !== 'Confirmed' && (
                                <button
                                  onClick={() => handleUpdatePaymentStatus(p.id, 'Confirmed')}
                                  className="bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/40 px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer"
                                >
                                  Confirm
                                </button>
                              )}
                              {p.status !== 'Refunded' && (
                                <button
                                  onClick={() => handleUpdatePaymentStatus(p.id, 'Refunded')}
                                  className="bg-amber-950 hover:bg-amber-900 text-amber-300 border border-amber-500/40 px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer"
                                >
                                  Refund
                                </button>
                              )}
                              {p.status !== 'Cancelled' && (
                                <button
                                  onClick={() => handleUpdatePaymentStatus(p.id, 'Cancelled')}
                                  className="bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-500/40 px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer"
                                >
                                  Cancel
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* SUB-VIEW 3: INVOICES & RECEIPTS */}
          {financeSubTab === 'invoices' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl">
                <div>
                  <h3 className="font-heading font-extrabold text-white text-base">Invoices & Payment Receipts</h3>
                  <p className="text-xs text-slate-300">Issue professional branded invoices to parents and view official receipts.</p>
                </div>
                <button
                  onClick={() => setShowCreateInvoiceModal(true)}
                  className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 border border-emerald-500 shadow-md cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Issue New Invoice
                </button>
              </div>

              {/* Invoices Table */}
              <div className="bg-[#1E293B] rounded-3xl border border-white/10 overflow-hidden shadow-xl text-xs">
                <div className="p-4 border-b border-white/10 bg-slate-900/60 font-bold text-white font-heading">
                  Generated Invoices ({financeInvoices.length})
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-900 border-b border-white/10 font-bold text-slate-300 uppercase text-[10px]">
                      <tr>
                        <th className="p-3.5">Invoice #</th>
                        <th className="p-3.5">Parent / Learner</th>
                        <th className="p-3.5">Service & Package</th>
                        <th className="p-3.5">Amount</th>
                        <th className="p-3.5">Discount</th>
                        <th className="p-3.5">Amount Due</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-slate-200">
                      {financeInvoices.map((inv) => (
                        <tr key={inv.id} className="hover:bg-white/5">
                          <td className="p-3.5 font-mono font-bold text-[#F5B700]">{inv.invoiceNumber}</td>
                          <td className="p-3.5 font-bold text-white">
                            {inv.parentName}
                            <span className="block text-[10px] text-slate-400 font-normal">Learner: {inv.learnerName}</span>
                          </td>
                          <td className="p-3.5 font-medium text-slate-300">
                            {inv.service}
                            <span className="block text-[10px] text-slate-400 font-normal">{inv.packageName}</span>
                          </td>
                          <td className="p-3.5 font-mono font-bold text-slate-200">{inv.amount.toLocaleString()} XAF</td>
                          <td className="p-3.5 font-mono font-bold text-sky-400">{inv.discount.toLocaleString()} XAF</td>
                          <td className="p-3.5 font-mono font-bold text-emerald-400">{inv.amountDue.toLocaleString()} XAF</td>
                          <td className="p-3.5"><StatusBadge status={inv.paymentStatus} /></td>
                          <td className="p-3.5">
                            <button
                              onClick={() => setSelectedInvoice(inv)}
                              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer"
                            >
                              View Invoice
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* SUB-VIEW 4: CENTER EXPENSES */}
          {financeSubTab === 'expenses' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl">
                <div>
                  <h3 className="font-heading font-extrabold text-white text-base">Center Operating Expenses</h3>
                  <p className="text-xs text-slate-300">Log disbursements, equipment, transportation, and internet infrastructure costs.</p>
                </div>
                <button
                  onClick={() => setShowAddExpenseModal(true)}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 border border-rose-500 shadow-md cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Log Expense
                </button>
              </div>

              {/* Expenses Table */}
              <div className="bg-[#1E293B] rounded-3xl border border-white/10 overflow-hidden shadow-xl text-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-900 border-b border-white/10 font-bold text-slate-300 uppercase text-[10px]">
                      <tr>
                        <th className="p-3.5">Expense ID</th>
                        <th className="p-3.5">Category</th>
                        <th className="p-3.5">Description</th>
                        <th className="p-3.5">Amount</th>
                        <th className="p-3.5">Paid To / Ref</th>
                        <th className="p-3.5">Date</th>
                        <th className="p-3.5">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-slate-200">
                      {financeExpenses.map((exp) => (
                        <tr key={exp.id} className="hover:bg-white/5">
                          <td className="p-3.5 font-mono font-bold text-rose-400">{exp.id}</td>
                          <td className="p-3.5 font-bold text-amber-300">{exp.category}</td>
                          <td className="p-3.5 font-medium text-slate-200">{exp.description}</td>
                          <td className="p-3.5 font-mono font-bold text-rose-400">{exp.amount.toLocaleString()} XAF</td>
                          <td className="p-3.5 font-mono text-[11px] text-slate-300">
                            {exp.paidTo || 'N/A'}
                            <span className="block text-[10px] text-slate-400">{exp.reference}</span>
                          </td>
                          <td className="p-3.5 font-mono text-slate-400">{exp.date}</td>
                          <td className="p-3.5">
                            <button
                              onClick={() => handleDeleteExpense(exp.id)}
                              className="text-rose-400 hover:text-rose-300 p-1 rounded-lg hover:bg-rose-950/50 cursor-pointer"
                              title="Delete Expense Record"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* SUB-VIEW 5: SECURITY AUDIT LOGS */}
          {financeSubTab === 'audit_logs' && (
            <div className="space-y-6">
              <div className="bg-[#123B6D] p-6 rounded-3xl border border-[#F5B700]/30 shadow-xl space-y-1">
                <h3 className="font-heading font-extrabold text-[#F5B700] text-base flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#F5B700]" /> Protected Financial Audit Trail Logs
                </h3>
                <p className="text-xs text-slate-200">Immutable record of all financial mutations, status modifications, expense deletions, and payment receipts.</p>
              </div>

              <div className="bg-[#1E293B] rounded-3xl border border-white/10 overflow-hidden shadow-xl text-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-900 border-b border-white/10 font-bold text-slate-300 uppercase text-[10px]">
                      <tr>
                        <th className="p-3.5">Audit Log ID</th>
                        <th className="p-3.5">Action Performed</th>
                        <th className="p-3.5">Actor / Role</th>
                        <th className="p-3.5">Timestamp</th>
                        <th className="p-3.5">Audit Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-slate-200">
                      {financeAuditLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-white/5">
                          <td className="p-3.5 font-mono font-bold text-sky-400">{log.id}</td>
                          <td className="p-3.5 font-bold text-[#F5B700]">{log.action}</td>
                          <td className="p-3.5 font-semibold text-white">
                            {log.performedBy}
                            <span className="block text-[10px] text-slate-400 font-normal">Role: {log.role}</span>
                          </td>
                          <td className="p-3.5 font-mono text-slate-400 text-[11px]">{new Date(log.timestamp).toLocaleString()}</td>
                          <td className="p-3.5 text-slate-300 font-mono text-[11px]">{log.details}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* TAB 8: IRC CONNECT INTERNAL CHAT */}
      {activeTab === 'chat' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-[#1E293B] p-4 rounded-2xl border border-white/10">
            <div>
              <h2 className="text-sm font-heading font-extrabold text-white">IRC Connect Messaging Hub</h2>
              <p className="text-xs text-slate-400">Direct real-time internal communications with parents, tutors, and executive directors.</p>
            </div>
            <span className="bg-[#18A558] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
              Role: Center Admin
            </span>
          </div>
          <IRCConnect currentRole="Admin" currentUserName="Center Admin" />
        </div>
      )}

      {/* TAB 9: EXTERNAL COMMUNICATION CHANNELS */}
      {activeTab === 'external-channels' && (
        <div className="space-y-4">
          <ExternalChannelsManager />
        </div>
      )}

      {/* MODAL 1: REQUEST DETAIL REVIEW & LIFECYCLE CONTROLLER */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6 text-xs text-white relative shadow-2xl">
            <button
              onClick={() => setSelectedRequest(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-white/10 pb-4">
              <span className="font-mono text-[#F5B700] font-bold text-xs">Request Code: {selectedRequest.id}</span>
              <h3 className="text-lg font-heading font-extrabold text-white mt-1">Review Repetition Request</h3>
              <p className="text-slate-400">Created At: {new Date(selectedRequest.createdAt).toLocaleString()}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-900/90 p-4 rounded-2xl border border-white/5">
              <div>
                <span className="text-slate-400 block font-semibold">Parent Contact:</span>
                <p className="font-bold text-white">{selectedRequest.parentContact?.fullName || (selectedRequest as any).parentName}</p>
                <p className="text-slate-300">{selectedRequest.parentContact?.phone || (selectedRequest as any).phone}</p>
                <p className="text-slate-400">{selectedRequest.parentContact?.email || (selectedRequest as any).email}</p>
              </div>

              <div>
                <span className="text-slate-400 block font-semibold">Learner Information:</span>
                <p className="font-bold text-[#F5B700]">{selectedRequest.learnerInfo?.fullName || (selectedRequest as any).learnerName}</p>
                <p className="text-slate-300">{selectedRequest.learnerInfo?.academicLevel || (selectedRequest as any).learnerClass}</p>
                <p className="text-slate-400">School: {selectedRequest.learnerInfo?.schoolName || 'N/A'}</p>
              </div>

              <div>
                <span className="text-slate-400 block font-semibold">Service & Subjects:</span>
                <p className="font-bold text-white">{selectedRequest.service}</p>
                <p className="text-emerald-400">{Array.isArray(selectedRequest.subjects) ? selectedRequest.subjects.join(', ') : selectedRequest.subjects}</p>
              </div>

              <div>
                <span className="text-slate-400 block font-semibold">Schedule Preference:</span>
                <p className="font-bold text-white">{selectedRequest.preferredSchedule?.days?.join(', ') || 'Flexible'}</p>
                <p className="text-slate-300">{selectedRequest.preferredSchedule?.timeSlot}</p>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-slate-400 font-semibold block">Visitor Message / Notes:</span>
              <p className="bg-slate-900 p-3 rounded-xl border border-white/5 text-slate-200">{selectedRequest.message || 'No additional notes provided.'}</p>
            </div>

            <div className="space-y-2 border-t border-white/10 pt-4">
              <span className="font-bold text-[#F5B700] block">Change Lifecycle Status:</span>
              <div className="flex flex-wrap gap-2">
                {(['New', 'Under Review', 'Contacted', 'Accepted', 'Waiting for Payment', 'Scheduled', 'Active', 'Completed', 'Cancelled', 'Rejected'] as RepetitionRequestStatus[]).map((st) => (
                  <button
                    key={st}
                    onClick={() => handleUpdateStatus(selectedRequest.id, st)}
                    className={`px-3 py-1.5 rounded-lg font-bold text-[11px] cursor-pointer transition-all border ${
                      selectedRequest.status === st
                        ? 'bg-[#123B6D] text-[#F5B700] border-[#F5B700]'
                        : 'bg-slate-800 text-slate-300 border-white/10 hover:bg-slate-700'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
              <button
                onClick={() => setSelectedRequest(null)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-4 py-2 rounded-xl border border-white/10 cursor-pointer"
              >
                Close Window
              </button>
              <button
                onClick={() => handleConvertToRepetition(selectedRequest)}
                className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-5 py-2 rounded-xl border border-emerald-500 shadow-md cursor-pointer flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-[#F5B700]" />
                <span>Create Repetition Record</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: CREATE GROUP */}
      {showCreateGroup && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreateGroup} className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 sm:p-8 max-w-xl w-full space-y-4 text-xs text-white relative shadow-2xl">
            <button type="button" onClick={() => setShowCreateGroup(false)} className="absolute top-6 right-6 text-slate-400 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            <h3 className="text-base font-heading font-extrabold text-white">Create New Repetition Group Section</h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Group Code *</label>
                <input type="text" required value={newGroupForm.groupCode} onChange={e => setNewGroupForm({...newGroupForm, groupCode: e.target.value})} placeholder="e.g. P-03, S-03" className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono" />
              </div>
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Group Name *</label>
                <input type="text" required value={newGroupForm.name} onChange={e => setNewGroupForm({...newGroupForm, name: e.target.value})} placeholder="e.g. Primary Math Club 3" className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white" />
              </div>
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Category Track</label>
                <select value={newGroupForm.category} onChange={e => setNewGroupForm({...newGroupForm, category: e.target.value as any})} className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white">
                  <option value="Primary">Primary Track</option>
                  <option value="Secondary">Secondary Track</option>
                  <option value="University">University Track</option>
                  <option value="Workers">Workers & Executive Track</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Max Capacity Seats</label>
                <input type="number" value={newGroupForm.capacity} onChange={e => setNewGroupForm({...newGroupForm, capacity: Number(e.target.value)})} className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white" />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
              <button type="button" onClick={() => setShowCreateGroup(false)} className="bg-slate-800 text-slate-300 font-bold px-4 py-2 rounded-xl border border-white/10">Cancel</button>
              <button type="submit" className="bg-[#18A558] text-white font-bold px-5 py-2 rounded-xl border border-emerald-500">Save New Group</button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 3: MERGE GROUPS */}
      {showMergeModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleMergeGroups} className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-md w-full space-y-4 text-xs text-white relative shadow-2xl">
            <button type="button" onClick={() => setShowMergeModal(false)} className="absolute top-6 right-6 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            <h3 className="text-base font-heading font-extrabold text-white flex items-center gap-2">
              <GitMerge className="w-5 h-5 text-[#F5B700]" /> Merge Repetition Groups
            </h3>
            <p className="text-slate-300">Combine learners from Source Group into Target Group and archive the source section.</p>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Select Source Group (To Merge From):</label>
              <select value={mergeForm.sourceGroupId} onChange={e => setMergeForm({...mergeForm, sourceGroupId: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono" required>
                <option value="">-- Choose Source Group --</option>
                {groups.map(g => <option key={g.id} value={g.groupCode}>{g.groupCode} - {g.name} ({g.learners.length} learners)</option>)}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Select Target Group (To Receive Learners):</label>
              <select value={mergeForm.targetGroupId} onChange={e => setMergeForm({...mergeForm, targetGroupId: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono" required>
                <option value="">-- Choose Target Group --</option>
                {groups.map(g => <option key={g.id} value={g.groupCode}>{g.groupCode} - {g.name} ({g.learners.length}/{g.capacity})</option>)}
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setShowMergeModal(false)} className="bg-slate-800 text-slate-300 font-bold px-4 py-2 rounded-xl border border-white/10">Cancel</button>
              <button type="submit" className="bg-[#123B6D] text-[#F5B700] font-bold px-5 py-2 rounded-xl border border-[#F5B700]/30">Execute Group Merge</button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 4: SPLIT GROUP */}
      {showSplitModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleSplitGroup} className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-md w-full space-y-4 text-xs text-white relative shadow-2xl">
            <button type="button" onClick={() => setShowSplitModal(false)} className="absolute top-6 right-6 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            <h3 className="text-base font-heading font-extrabold text-white flex items-center gap-2">
              <Split className="w-5 h-5 text-sky-400" /> Split Group into Sub-Section
            </h3>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Source Group to Split:</label>
              <select value={splitForm.sourceGroupId} onChange={e => setSplitForm({...splitForm, sourceGroupId: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono" required>
                <option value="">-- Choose Source Group --</option>
                {groups.map(g => <option key={g.id} value={g.groupCode}>{g.groupCode} - {g.name} ({g.learners.length} learners)</option>)}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">New Section Code *</label>
              <input type="text" required value={splitForm.newGroupCode} onChange={e => setSplitForm({...splitForm, newGroupCode: e.target.value})} placeholder="e.g. S-01-B" className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono" />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setShowSplitModal(false)} className="bg-slate-800 text-slate-300 font-bold px-4 py-2 rounded-xl border border-white/10">Cancel</button>
              <button type="submit" className="bg-[#123B6D] text-sky-300 font-bold px-5 py-2 rounded-xl border border-sky-500/30">Execute Group Split</button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 5: TRANSFER LEARNER */}
      {showTransferModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleTransferLearner} className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-md w-full space-y-4 text-xs text-white relative shadow-2xl">
            <button type="button" onClick={() => setShowTransferModal(false)} className="absolute top-6 right-6 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            <h3 className="text-base font-heading font-extrabold text-white flex items-center gap-2">
              <ArrowLeftRight className="w-5 h-5 text-amber-400" /> Transfer Learner Between Groups
            </h3>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Learner Code to Transfer *</label>
              <input type="text" required value={transferForm.learnerCode} onChange={e => setTransferForm({...transferForm, learnerCode: e.target.value})} placeholder="e.g. LRN-2026-001" className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono" />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">From Source Group:</label>
              <select value={transferForm.sourceGroupId} onChange={e => setTransferForm({...transferForm, sourceGroupId: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono" required>
                <option value="">-- Choose Source Group --</option>
                {groups.map(g => <option key={g.id} value={g.groupCode}>{g.groupCode} - {g.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">To Target Group (Enforces Capacity):</label>
              <select value={transferForm.targetGroupId} onChange={e => setTransferForm({...transferForm, targetGroupId: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono" required>
                <option value="">-- Choose Target Group --</option>
                {groups.map(g => <option key={g.id} value={g.groupCode}>{g.groupCode} - {g.name} ({g.learners.length}/{g.capacity})</option>)}
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setShowTransferModal(false)} className="bg-slate-800 text-slate-300 font-bold px-4 py-2 rounded-xl border border-white/10">Cancel</button>
              <button type="submit" className="bg-[#123B6D] text-amber-300 font-bold px-5 py-2 rounded-xl border border-amber-500/30">Transfer Learner</button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 6: AUTO-ASSIGN LEARNER */}
      {showAutoAssignModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleAutoAssign} className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-md w-full space-y-4 text-xs text-white relative shadow-2xl">
            <button type="button" onClick={() => setShowAutoAssignModal(false)} className="absolute top-6 right-6 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            <h3 className="text-base font-heading font-extrabold text-white flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-purple-400" /> Auto-Assign Learner to Available Group
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Learner Name *</label>
                <input type="text" required value={autoAssignForm.learnerName} onChange={e => setAutoAssignForm({...autoAssignForm, learnerName: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white" />
              </div>
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Academic Class *</label>
                <input type="text" required value={autoAssignForm.classLevel} onChange={e => setAutoAssignForm({...autoAssignForm, classLevel: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white" />
              </div>
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Category</label>
                <select value={autoAssignForm.category} onChange={e => setAutoAssignForm({...autoAssignForm, category: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white">
                  <option value="Primary">Primary</option>
                  <option value="Secondary">Secondary</option>
                  <option value="University">University</option>
                  <option value="Workers">Workers</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Delivery Mode</label>
                <select value={autoAssignForm.deliveryMode} onChange={e => setAutoAssignForm({...autoAssignForm, deliveryMode: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white">
                  <option value="Physical">Physical</option>
                  <option value="Online">Online</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setShowAutoAssignModal(false)} className="bg-slate-800 text-slate-300 font-bold px-4 py-2 rounded-xl border border-white/10">Cancel</button>
              <button type="submit" className="bg-purple-900 text-purple-200 font-bold px-5 py-2 rounded-xl border border-purple-500/40">Auto-Assign Group</button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 7: CREATE MASTER SCHEDULE & CONFLICT ENGINE */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleSaveSchedule} className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-4 text-xs text-white relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button type="button" onClick={() => setShowScheduleModal(false)} className="absolute top-6 right-6 text-slate-400 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            
            <div className="border-b border-white/10 pb-3">
              <h3 className="text-base font-heading font-extrabold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#F5B700]" /> Create Master Timetable Schedule
              </h3>
              <p className="text-slate-400 text-[11px]">Build daily, weekly, monthly, or custom recurring schedules with real-time conflict checking.</p>
            </div>

            {/* CONFLICT WARNING BANNER */}
            {conflictWarnings.length > 0 ? (
              <div className="bg-rose-950/80 border border-rose-500/50 p-4 rounded-2xl space-y-2 text-rose-200">
                <div className="flex items-center gap-2 font-bold text-rose-300">
                  <AlertCircle className="w-4 h-4 text-rose-400" />
                  <span>Scheduling Conflicts Detected ({conflictWarnings.length}):</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-[11px] text-rose-200">
                  {conflictWarnings.map((warn, idx) => (
                    <li key={idx}>{warn}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="bg-emerald-950/60 border border-emerald-500/40 p-3 rounded-2xl flex items-center gap-2 text-emerald-300 text-[11px] font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>No scheduling conflicts detected. Tutor, room, and capacity are available.</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-300 mb-1">Schedule Title *</label>
                <input
                  type="text"
                  required
                  value={schForm.title}
                  onChange={e => setSchForm({...schForm, title: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Assigned Tutor</label>
                <select
                  value={schForm.tutorId}
                  onChange={e => {
                    const sel = tutors.find(t => t.id === Number(e.target.value));
                    setSchForm({
                      ...schForm,
                      tutorId: Number(e.target.value),
                      tutorName: sel ? sel.name : schForm.tutorName
                    });
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                >
                  {tutors.map(t => (
                    <option key={t.id} value={t.id}>{t.name} ({t.specialty})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Room / Location</label>
                <input
                  type="text"
                  value={schForm.room}
                  onChange={e => setSchForm({...schForm, room: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Frequency Recurrence</label>
                <select
                  value={schForm.frequency}
                  onChange={e => setSchForm({...schForm, frequency: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                >
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Custom Recurrence">Custom Recurrence</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Group Code / Batch</label>
                <input
                  type="text"
                  value={schForm.groupCode}
                  onChange={e => setSchForm({...schForm, groupCode: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Start Time</label>
                <input
                  type="time"
                  value={schForm.startTime}
                  onChange={e => setSchForm({...schForm, startTime: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">End Time</label>
                <input
                  type="time"
                  value={schForm.endTime}
                  onChange={e => setSchForm({...schForm, endTime: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Start Date</label>
                <input
                  type="date"
                  value={schForm.startDate}
                  onChange={e => setSchForm({...schForm, startDate: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">End Date</label>
                <input
                  type="date"
                  value={schForm.endDate}
                  onChange={e => setSchForm({...schForm, endDate: e.target.value})}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={handleCheckConflict}
                disabled={isCheckingConflict}
                className="bg-[#123B6D] hover:bg-[#123B6D]/80 text-[#F5B700] border border-[#F5B700]/30 font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isCheckingConflict ? 'animate-spin' : ''}`} />
                <span>Re-check Conflict Warnings</span>
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowScheduleModal(false)}
                  className="bg-slate-800 text-slate-300 font-bold px-4 py-2 rounded-xl border border-white/10 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-5 py-2 rounded-xl border border-emerald-500 cursor-pointer"
                >
                  Save Master Schedule
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: LOG EXPENSE */}
      {showAddExpenseModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl text-white text-xs">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div>
                <h3 className="font-heading font-extrabold text-base text-white">Log Center Operating Expense</h3>
                <p className="text-slate-400">Record disbursements, equipment, or utility costs</p>
              </div>
              <button onClick={() => setShowAddExpenseModal(false)} className="text-slate-400 hover:text-white font-bold text-lg">×</button>
            </div>

            <form onSubmit={handleCreateExpenseSubmit} className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Expense Category *</label>
                <select
                  value={expenseForm.category}
                  onChange={e => setExpenseForm({ ...expenseForm, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                >
                  <option value="Staff/tutor payments">Staff / Tutor Disbursements</option>
                  <option value="Transport">Transport & Field Logistics</option>
                  <option value="Internet">Internet & Connectivity</option>
                  <option value="Equipment">Center Equipment & Computers</option>
                  <option value="Teaching materials">Teaching Materials & Photocopies</option>
                  <option value="Advertising">Advertising & Marketing</option>
                  <option value="Platform costs">Platform & Cloud Infrastructure</option>
                  <option value="Other">Other Miscellaneous Expense</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Amount (XAF) *</label>
                <input
                  type="number"
                  required
                  min={500}
                  value={expenseForm.amount}
                  onChange={e => setExpenseForm({ ...expenseForm, amount: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-rose-400 font-bold font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Expense Description *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Monthly internet subscription & tutor stipend"
                  value={expenseForm.description}
                  onChange={e => setExpenseForm({ ...expenseForm, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Paid To / Recipient</label>
                  <input
                    type="text"
                    placeholder="e.g. Prof. Emmanuel Nsangou"
                    value={expenseForm.paidTo}
                    onChange={e => setExpenseForm({ ...expenseForm, paidTo: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Reference Code</label>
                  <input
                    type="text"
                    placeholder="e.g. DISB-2026-001"
                    value={expenseForm.reference}
                    onChange={e => setExpenseForm({ ...expenseForm, reference: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Expense Date</label>
                <input
                  type="date"
                  value={expenseForm.date}
                  onChange={e => setExpenseForm({ ...expenseForm, date: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddExpenseModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-rose-600 text-white font-bold border border-rose-500 hover:bg-rose-700 cursor-pointer"
                >
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ISSUE NEW INVOICE */}
      {showCreateInvoiceModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl text-white text-xs">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div>
                <h3 className="font-heading font-extrabold text-base text-white">Issue Official Parent Invoice</h3>
                <p className="text-slate-400">Generate a branded tuition bill with payment details</p>
              </div>
              <button onClick={() => setShowCreateInvoiceModal(false)} className="text-slate-400 hover:text-white font-bold text-lg">×</button>
            </div>

            <form onSubmit={handleCreateInvoiceSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Parent Name *</label>
                  <input
                    type="text"
                    required
                    value={invoiceForm.parentName}
                    onChange={e => setInvoiceForm({ ...invoiceForm, parentName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Learner Name *</label>
                  <input
                    type="text"
                    required
                    value={invoiceForm.learnerName}
                    onChange={e => setInvoiceForm({ ...invoiceForm, learnerName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Repetition Service *</label>
                <input
                  type="text"
                  required
                  value={invoiceForm.service}
                  onChange={e => setInvoiceForm({ ...invoiceForm, service: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Package / Schedule Name</label>
                <input
                  type="text"
                  value={invoiceForm.packageName}
                  onChange={e => setInvoiceForm({ ...invoiceForm, packageName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Gross Amount (XAF) *</label>
                  <input
                    type="number"
                    required
                    min={1000}
                    value={invoiceForm.amount}
                    onChange={e => setInvoiceForm({ ...invoiceForm, amount: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-emerald-400 font-bold font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Discount (XAF)</label>
                  <input
                    type="number"
                    min={0}
                    value={invoiceForm.discount}
                    onChange={e => setInvoiceForm({ ...invoiceForm, discount: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-sky-400 font-bold font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Due Date *</label>
                <input
                  type="date"
                  required
                  value={invoiceForm.dueDate}
                  onChange={e => setInvoiceForm({ ...invoiceForm, dueDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Payment Instructions</label>
                <input
                  type="text"
                  value={invoiceForm.paymentInfo}
                  onChange={e => setInvoiceForm({ ...invoiceForm, paymentInfo: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono text-[11px]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateInvoiceModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#18A558] text-white font-bold border border-emerald-500 hover:bg-emerald-700 cursor-pointer"
                >
                  Issue Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PRINTABLE / VIEW INVOICE MODAL FOR ADMIN */}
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

    </div>
  );
};

