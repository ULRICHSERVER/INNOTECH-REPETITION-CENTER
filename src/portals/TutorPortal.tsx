import React, { useState, useEffect } from 'react';
import { Language, AttendanceStatus, SessionRecord, MasterSchedule, TutorAssignment, TutorMark, TutorPedagogyReport } from '../types';
import { getTranslation } from '../i18n/translations';
import { StatusBadge } from '../components/StatusBadge';
import { 
  Award, 
  BookOpen, 
  Calendar, 
  DollarSign, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Users, 
  FileText,
  AlertTriangle,
  Send,
  GraduationCap,
  Sparkles,
  ClipboardList,
  CheckSquare,
  MessageSquare,
  BarChart2,
  FolderOpen,
  Filter,
  Check,
  X,
  ExternalLink
} from 'lucide-react';

interface TutorPortalProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const TutorPortal: React.FC<TutorPortalProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);
  const tutorId = 101; // Prof. Emmanuel Nsangou
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'groups' | 'attendance' | 'assignments' | 'marks' | 'notes' | 'schedule' | 'learners' | 'reports' | 'messages'
  >('dashboard');

  const [tutorInfo, setTutorInfo] = useState({
    id: 101,
    name: 'Prof. Emmanuel Nsangou',
    phone: '+237 677 889 900',
    email: 'e.nsangou@innotech-repetition.com',
    subject: 'Mathematics & Physics-Chemistry'
  });

  const [groups, setGroups] = useState<any[]>([]);
  const [sessions, setSessions] = useState<SessionRecord[]>([]);
  const [learners, setLearners] = useState<any[]>([]);
  const [assignments, setAssignments] = useState<TutorAssignment[]>([]);
  const [marks, setMarks] = useState<TutorMark[]>([]);
  const [reports, setReports] = useState<TutorPedagogyReport[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Attendance Category Filter
  const [attendanceCategory, setAttendanceCategory] = useState<'today' | 'upcoming' | 'completed' | 'cancelled'>('today');

  // Modals state
  const [showLogModal, setShowLogModal] = useState(false);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [showMarkModal, setShowMarkModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  // Log Form
  const [logForm, setLogForm] = useState({
    sessionDate: new Date().toISOString().split('T')[0],
    startTime: '16:00',
    endTime: '18:00',
    learnerName: 'Marc Dupont',
    learnerCode: 'LRN-2026-001',
    subject: 'Mathematics',
    topic: '',
    exercises: '',
    homework: '',
    notes: '',
    attendance: 'Present' as AttendanceStatus,
    paymentStatus: 'Paid' as 'Paid' | 'Unpaid' | 'Pending',
    groupCode: 'S-01'
  });

  // Assignment Form
  const [asgForm, setAsgForm] = useState({
    title: '',
    groupCode: 'S-01',
    subject: 'Mathematics',
    dueDate: '2026-08-15',
    maxScore: 20,
    instructions: ''
  });

  // Mark Form
  const [markForm, setMarkForm] = useState({
    assignmentId: 'ASG-2026-001',
    assignmentTitle: 'Quadratic Equations & Discriminant Worksheet #4',
    learnerCode: 'LRN-2026-001',
    learnerName: 'Marc Dupont',
    score: 18,
    maxScore: 20,
    feedback: ''
  });

  // Report Form
  const [rptForm, setRptForm] = useState({
    learnerCode: 'LRN-2026-001',
    learnerName: 'Marc Dupont',
    month: 'August 2026',
    overallProgress: 'Excellent' as 'Excellent' | 'Good' | 'Needs Work',
    attendanceRate: '100%',
    strengths: 'Strong analytical logic in algebraic factoring.',
    areasForImprovement: 'Speed under timed GCE O-Level examination pressure.',
    pedagogicalPlan: 'Daily 15-minute mental calculation drills.'
  });

  // New Message Form
  const [msgInput, setMsgInput] = useState('');

  // Conflict state
  const [conflictAlerts, setConflictAlerts] = useState<string[]>([]);

  useEffect(() => {
    fetchTutorData();
  }, []);

  const fetchTutorData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/tutor/data?tutorId=${tutorId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.tutor) setTutorInfo(data.tutor);
        setGroups(data.groups || []);
        setSessions(data.sessions || []);
        setLearners(data.learners || []);
        setAssignments(data.assignments || []);
        setMarks(data.marks || []);
        setReports(data.reports || []);
        setMessages(data.messages || []);
      }
    } catch (err) {
      console.error('Failed to load tutor data', err);
    } finally {
      setLoading(false);
    }
  };

  // Submit Session Log
  const handleSaveLog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!logForm.topic) return;

    try {
      const payload = {
        date: logForm.sessionDate,
        startTime: logForm.startTime,
        endTime: logForm.endTime,
        learner: { name: logForm.learnerName, code: logForm.learnerCode, classLevel: 'Form 4 / 3ème' },
        subject: logForm.subject,
        tutor: { id: tutorInfo.id, name: tutorInfo.name },
        mode: 'Physical',
        location: 'Room 204',
        attendance: logForm.attendance,
        topic: logForm.topic,
        notes: logForm.notes,
        homework: logForm.homework,
        documents: [],
        paymentStatus: logForm.paymentStatus,
        groupCode: logForm.groupCode
      };

      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        await fetchTutorData();
        setShowLogModal(false);
        setLogForm({
          sessionDate: new Date().toISOString().split('T')[0],
          startTime: '16:00',
          endTime: '18:00',
          learnerName: 'Marc Dupont',
          learnerCode: 'LRN-2026-001',
          subject: 'Mathematics',
          topic: '',
          exercises: '',
          homework: '',
          notes: '',
          attendance: 'Present',
          paymentStatus: 'Paid',
          groupCode: 'S-01'
        });
      }
    } catch (err) {
      console.error('Failed to log session', err);
    }
  };

  // Create Assignment
  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!asgForm.title) return;

    try {
      const res = await fetch('/api/tutor/assignments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...asgForm, tutorId: tutorInfo.id, tutorName: tutorInfo.name })
      });

      if (res.ok) {
        await fetchTutorData();
        setShowAssignmentModal(false);
        setAsgForm({
          title: '',
          groupCode: 'S-01',
          subject: 'Mathematics',
          dueDate: '2026-08-15',
          maxScore: 20,
          instructions: ''
        });
      }
    } catch (err) {
      console.error('Failed to create assignment', err);
    }
  };

  // Submit Mark
  const handleSaveMark = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/tutor/marks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(markForm)
      });

      if (res.ok) {
        await fetchTutorData();
        setShowMarkModal(false);
      }
    } catch (err) {
      console.error('Failed to save mark', err);
    }
  };

  // Submit Report
  const handleSaveReport = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/tutor/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...rptForm, tutorId: tutorInfo.id, tutorName: tutorInfo.name })
      });

      if (res.ok) {
        await fetchTutorData();
        setShowReportModal(false);
      }
    } catch (err) {
      console.error('Failed to save report', err);
    }
  };

  // Send Message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgInput.trim()) return;

    const newMsg = {
      id: Date.now(),
      tutorId: tutorInfo.id,
      tutorName: tutorInfo.name,
      recipient: 'Jean Dupont (Parent)',
      time: new Date().toISOString().replace('T', ' ').substring(0, 16),
      text: msgInput
    };

    setMessages([newMsg, ...messages]);
    setMsgInput('');
  };

  // Filtered Sessions for Attendance Tab
  const getFilteredSessions = () => {
    const todayStr = '2026-08-08';
    if (attendanceCategory === 'today') {
      return sessions.filter((s) => s.date === todayStr);
    } else if (attendanceCategory === 'upcoming') {
      return sessions.filter((s) => s.date > todayStr && s.attendance !== 'Cancelled');
    } else if (attendanceCategory === 'completed') {
      return sessions.filter((s) => s.date < todayStr || s.attendance === 'Present');
    } else if (attendanceCategory === 'cancelled') {
      return sessions.filter((s) => s.attendance === 'Cancelled');
    }
    return sessions;
  };

  // Calculate Metrics
  const todaySessionsCount = sessions.filter((s) => s.date === '2026-08-08').length;
  const completedCount = sessions.filter((s) => s.attendance === 'Present').length;
  const totalHoursLogged = completedCount * 2;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-slate-100">
      
      {/* Header Banner */}
      <div className="bg-[#123B6D] text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xl border-b-8 border-[#F5B700]">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-[#F5B700] text-[#111827] text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Authorized Certified Tutor Workspace
            </span>
            <span className="bg-emerald-500/20 text-emerald-300 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-500/30">
              Active Status
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading mt-2">
            Welcome, {tutorInfo.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-1">
            Specialization: <strong className="text-[#F5B700]">{tutorInfo.subject}</strong> | Contact: {tutorInfo.phone}
          </p>
        </div>

        <button
          onClick={() => setShowLogModal(true)}
          className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-2xl text-xs transition-all shadow-lg flex items-center gap-2 border border-emerald-500"
        >
          <Plus className="w-4 h-4" /> Log Completed Session
        </button>
      </div>

      {/* Navigation Tabs Bar (10 Required Sections) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-white/10 no-scrollbar">
        {[
          { id: 'dashboard', label: 'Dashboard', icon: BarChart2 },
          { id: 'groups', label: "Today's Groups", icon: Users, badge: groups.length },
          { id: 'attendance', label: 'Attendance', icon: CheckSquare, badge: sessions.length },
          { id: 'assignments', label: 'Assignments', icon: ClipboardList, badge: assignments.length },
          { id: 'marks', label: 'Marks', icon: Award, badge: marks.length },
          { id: 'notes', label: 'Notes', icon: FileText },
          { id: 'schedule', label: 'Schedule', icon: Calendar },
          { id: 'learners', label: 'Authorized Learners', icon: GraduationCap, badge: learners.length },
          { id: 'reports', label: 'Reports', icon: FolderOpen, badge: reports.length },
          { id: 'messages', label: 'Messages', icon: MessageSquare, badge: messages.length }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`whitespace-nowrap px-3.5 py-2.5 rounded-xl font-heading font-bold text-xs transition-all flex items-center gap-2 ${
                isActive
                  ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/40 shadow-md scale-[1.02]'
                  : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60 border border-transparent'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#F5B700]' : 'text-slate-400'}`} />
              {tab.label}
              {tab.badge !== undefined && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  isActive ? 'bg-[#F5B700] text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 1. DASHBOARD TAB */}
      {activeTab === 'dashboard' && (
        <div className="space-y-8">
          {/* Key Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#1E293B] p-5 rounded-2xl border border-white/10 shadow-xl flex items-center gap-4">
              <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Today's Sessions</p>
                <h3 className="text-2xl font-black text-white">{todaySessionsCount} Sessions</h3>
                <p className="text-[11px] text-amber-400 mt-0.5">Aug 08, 2026</p>
              </div>
            </div>

            <div className="bg-[#1E293B] p-5 rounded-2xl border border-white/10 shadow-xl flex items-center gap-4">
              <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Assigned Groups</p>
                <h3 className="text-2xl font-black text-white">{groups.length} Groups</h3>
                <p className="text-[11px] text-blue-300 mt-0.5">Authorized access only</p>
              </div>
            </div>

            <div className="bg-[#1E293B] p-5 rounded-2xl border border-white/10 shadow-xl flex items-center gap-4">
              <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Hours Logged</p>
                <h3 className="text-2xl font-black text-white">{totalHoursLogged} Hours</h3>
                <p className="text-[11px] text-emerald-400 mt-0.5">Rate: 2,500 FCFA / hr</p>
              </div>
            </div>

            <div className="bg-[#1E293B] p-5 rounded-2xl border border-white/10 shadow-xl flex items-center gap-4">
              <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Attendance Rate</p>
                <h3 className="text-2xl font-black text-white">98.5%</h3>
                <p className="text-[11px] text-purple-300 mt-0.5">Center Benchmark</p>
              </div>
            </div>
          </div>

          {/* Quick Actions & Recent Sessions Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-4 shadow-xl">
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <h3 className="font-heading font-bold text-base text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#F5B700]" /> Recent Repetition Sessions
                </h3>
                <button onClick={() => setActiveTab('attendance')} className="text-xs text-[#F5B700] hover:underline font-bold">
                  View All Sessions →
                </button>
              </div>

              <div className="space-y-3">
                {sessions.slice(0, 3).map((ses) => (
                  <div key={ses.id} className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-mono font-bold text-[#F5B700] bg-slate-800 px-2 py-0.5 rounded">{ses.date} ({ses.startTime}-{ses.endTime})</span>
                      <StatusBadge status={ses.attendance} />
                    </div>
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-sm text-white">{ses.learner.name} ({ses.subject})</h4>
                      <span className="text-[11px] text-slate-400">{ses.location}</span>
                    </div>
                    <p className="text-xs text-slate-300 font-medium">Topic: <span className="text-amber-300">{ses.topic}</span></p>
                  </div>
                ))}
              </div>
            </div>

            {/* Authorization Safeguard Banner */}
            <div className="bg-slate-900/80 p-6 rounded-2xl border border-amber-500/30 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" /> Pedagogical Authorization
              </div>
              <h3 className="font-heading font-bold text-base text-white">Strict Student Authorization Policy</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                As a certified tutor at INNOTECH REPETITION CENTER, you have authorized access <strong>ONLY</strong> to your assigned students and groups. You cannot access student records from other tutors or unauthorized branches.
              </p>
              <div className="pt-2 text-xs space-y-1 font-mono text-emerald-400">
                <p>✓ Authorized Tutor ID: 101</p>
                <p>✓ Authorized Groups: S-01, Evening, Online Night</p>
                <p>✓ Authorized Learners: Marc Dupont</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. TODAY'S GROUPS TAB */}
      {activeTab === 'groups' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-heading font-bold text-white">Today's Assigned Groups</h2>
              <p className="text-xs text-slate-300">Authorized groups assigned to Prof. Emmanuel Nsangou</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {groups.map((group) => (
              <div key={group.id} className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-4 shadow-xl">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-mono text-[10px] text-[#F5B700] font-bold bg-slate-900 px-2 py-0.5 rounded border border-white/10">
                      Group Code: {group.groupCode}
                    </span>
                    <h3 className="font-heading font-bold text-base text-white mt-1">{group.name}</h3>
                    <p className="text-xs text-slate-300">{group.category} — {group.academicLevel}</p>
                  </div>
                  <StatusBadge status={group.deliveryMode} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-900/60 p-3 rounded-xl border border-white/10">
                  <p><strong className="text-white">Center:</strong> {group.center}</p>
                  <p><strong className="text-white">Room:</strong> <span className="text-amber-400 font-bold">{group.room}</span></p>
                  <p><strong className="text-white">Timetable:</strong> {group.timetable.days.join(', ')} ({group.timetable.timeSlot})</p>
                  <p><strong className="text-white">Capacity:</strong> {group.learners.length} / {group.capacity} Seats</p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Enrolled Authorized Learners:</h4>
                  {group.learners.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No learners enrolled yet in this section.</p>
                  ) : (
                    group.learners.map((lrn: any, idx: number) => (
                      <div key={idx} className="flex justify-between items-center bg-slate-800/80 p-2.5 rounded-lg border border-white/10 text-xs">
                        <span className="font-bold text-white">{lrn.learnerName} ({lrn.classLevel})</span>
                        <span className="text-slate-400 font-mono text-[11px]">{lrn.learnerCode}</span>
                      </div>
                    ))
                  )}
                </div>

                <button
                  onClick={() => setShowLogModal(true)}
                  className="w-full bg-[#18A558] hover:bg-emerald-700 text-white py-2.5 rounded-xl font-bold text-xs shadow-md border border-emerald-500 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Log Session for Group {group.groupCode}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. ATTENDANCE TAB */}
      {activeTab === 'attendance' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-lg font-heading font-bold text-white">Session Attendance Management</h2>
              <p className="text-xs text-slate-300">Mark student attendance and view historical logs</p>
            </div>

            {/* Category Filters */}
            <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-white/10">
              {(['today', 'upcoming', 'completed', 'cancelled'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setAttendanceCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                    attendanceCategory === cat
                      ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Session List Table */}
          <div className="bg-[#1E293B] rounded-2xl border border-white/10 overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 border-b border-white/10 font-bold text-slate-300 uppercase">
                  <tr>
                    <th className="p-4">Session ID</th>
                    <th className="p-4">Date & Time</th>
                    <th className="p-4">Learner</th>
                    <th className="p-4">Subject</th>
                    <th className="p-4">Topic Covered</th>
                    <th className="p-4">Attendance</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-slate-200">
                  {getFilteredSessions().length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-slate-400 italic">
                        No sessions found under the selected category "{attendanceCategory}".
                      </td>
                    </tr>
                  ) : (
                    getFilteredSessions().map((ses) => (
                      <tr key={ses.id} className="hover:bg-slate-800/50">
                        <td className="p-4 font-mono font-bold text-[#F5B700]">{ses.id}</td>
                        <td className="p-4 font-mono">
                          <p className="text-white font-bold">{ses.date}</p>
                          <p className="text-slate-400 text-[11px]">{ses.startTime} - {ses.endTime}</p>
                        </td>
                        <td className="p-4 font-bold text-white">{ses.learner.name}</td>
                        <td className="p-4 text-amber-300">{ses.subject}</td>
                        <td className="p-4 font-medium max-w-xs text-slate-300 truncate">{ses.topic}</td>
                        <td className="p-4"><StatusBadge status={ses.attendance} /></td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => setShowLogModal(true)}
                            className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-[11px] font-bold border border-white/10"
                          >
                            Update Log
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 4. ASSIGNMENTS TAB */}
      {activeTab === 'assignments' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-heading font-bold text-white">Assignments & Homework Drills</h2>
              <p className="text-xs text-slate-300">Create and assign drills to authorized repetition groups</p>
            </div>
            <button
              onClick={() => setShowAssignmentModal(true)}
              className="bg-[#18A558] hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md border border-emerald-500 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Create New Assignment
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {assignments.map((asg) => (
              <div key={asg.id} className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-4 shadow-xl">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-mono text-[10px] text-[#F5B700] font-bold bg-slate-900 px-2 py-0.5 rounded border border-white/10">
                      {asg.id} — Group {asg.groupCode}
                    </span>
                    <h3 className="font-heading font-bold text-base text-white mt-1">{asg.title}</h3>
                    <p className="text-xs text-amber-300 font-semibold">{asg.subject}</p>
                  </div>
                  <span className="bg-slate-800 text-emerald-400 text-xs font-bold px-2.5 py-1 rounded-lg border border-emerald-500/30">
                    Max: {asg.maxScore} pts
                  </span>
                </div>

                <div className="text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-white/10 space-y-1">
                  <p><strong className="text-white">Instructions:</strong> {asg.instructions}</p>
                  <p><strong className="text-white">Due Date:</strong> <span className="text-red-400 font-mono font-bold">{asg.dueDate}</span></p>
                </div>

                <button
                  onClick={() => {
                    setMarkForm({
                      ...markForm,
                      assignmentId: asg.id,
                      assignmentTitle: asg.title
                    });
                    setShowMarkModal(true);
                  }}
                  className="w-full bg-[#123B6D] hover:bg-blue-800 text-[#F5B700] py-2 rounded-xl font-bold text-xs border border-[#F5B700]/30 transition-colors"
                >
                  Input Marks for This Assignment
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. MARKS TAB */}
      {activeTab === 'marks' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-heading font-bold text-white">Student Marks & Grades Record</h2>
              <p className="text-xs text-slate-300">Grade entries for authorized repetition learners</p>
            </div>
            <button
              onClick={() => setShowMarkModal(true)}
              className="bg-[#18A558] hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md border border-emerald-500 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Record New Mark
            </button>
          </div>

          <div className="bg-[#1E293B] rounded-2xl border border-white/10 overflow-hidden shadow-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 border-b border-white/10 font-bold text-slate-300 uppercase">
                <tr>
                  <th className="p-4">Mark ID</th>
                  <th className="p-4">Assignment</th>
                  <th className="p-4">Learner</th>
                  <th className="p-4">Score</th>
                  <th className="p-4">Feedback</th>
                  <th className="p-4">Date Recorded</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-200">
                {marks.map((mrk) => (
                  <tr key={mrk.id}>
                    <td className="p-4 font-mono font-bold text-[#F5B700]">{mrk.id}</td>
                    <td className="p-4 font-bold text-white">{mrk.assignmentTitle}</td>
                    <td className="p-4 font-bold text-slate-200">{mrk.learnerName} ({mrk.learnerCode})</td>
                    <td className="p-4 font-mono font-black text-emerald-400 text-sm">
                      {mrk.score} / {mrk.maxScore}
                    </td>
                    <td className="p-4 text-slate-300 italic">{mrk.feedback}</td>
                    <td className="p-4 font-mono text-slate-400">{mrk.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 6. NOTES TAB */}
      {activeTab === 'notes' && (
        <div className="space-y-6">
          <h2 className="text-lg font-heading font-bold text-white">Session & Homework Pedagogical Notes</h2>
          <div className="space-y-4">
            {sessions.map((ses) => (
              <div key={ses.id} className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-xl">
                <div className="flex justify-between items-center border-b border-white/10 pb-2 text-xs">
                  <span className="font-mono font-bold text-[#F5B700]">{ses.date} — {ses.learner.name}</span>
                  <StatusBadge status={ses.subject} />
                </div>
                <h3 className="font-bold text-sm text-white">Topic: {ses.topic}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-slate-900/60 p-4 rounded-xl border border-white/10">
                  <div>
                    <strong className="text-emerald-400 block mb-1">Tutor Pedagogical Observation:</strong>
                    <p className="text-slate-200">{ses.notes || 'No observation noted.'}</p>
                  </div>
                  <div>
                    <strong className="text-amber-400 block mb-1">Assigned Homework & Practice Work:</strong>
                    <p className="text-slate-200">{ses.homework || 'No homework assigned.'}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. SCHEDULE TAB */}
      {activeTab === 'schedule' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-heading font-bold text-white">Master Weekly Teaching Schedule</h2>
              <p className="text-xs text-slate-300">Monitored schedule with real-time conflict warning checks</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                day: 'Monday, Wednesday, Friday',
                slot: '16:00 - 18:00',
                group: 'Group S-01 (Secondary STEM)',
                room: 'Room 204 (Douala Akwa Branch)',
                mode: 'Physical'
              },
              {
                day: 'Monday, Wednesday, Friday',
                slot: '18:00 - 20:00',
                group: 'Group Evening (Homework Club)',
                room: 'Room 201',
                mode: 'Physical'
              },
              {
                day: 'Monday, Wednesday, Friday',
                slot: '20:00 - 22:00',
                group: 'Group Online Night (Terminal)',
                room: 'Virtual Room 4 (Google Meet)',
                mode: 'Online'
              }
            ].map((sch, i) => (
              <div key={i} className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-xl">
                <span className="font-mono text-[10px] text-emerald-400 font-bold bg-slate-900 px-2 py-0.5 rounded border border-white/10">
                  {sch.mode}
                </span>
                <h3 className="font-heading font-bold text-base text-white">{sch.group}</h3>
                <div className="text-xs text-slate-300 space-y-1 bg-slate-900/60 p-3 rounded-xl border border-white/10">
                  <p><strong className="text-white">Days:</strong> {sch.day}</p>
                  <p><strong className="text-white">Time Slot:</strong> <span className="text-[#F5B700] font-mono font-bold">{sch.slot}</span></p>
                  <p><strong className="text-white">Location:</strong> {sch.room}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. AUTHORIZED LEARNERS TAB */}
      {activeTab === 'learners' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-heading font-bold text-white">Authorized Assigned Learners</h2>
              <p className="text-xs text-slate-300">Students assigned to Prof. Emmanuel Nsangou under strict center access control</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {learners.map((lrn, i) => (
              <div key={i} className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-4 shadow-xl">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-mono text-[10px] text-amber-400 font-bold">{lrn.learnerCode}</span>
                    <h3 className="font-heading font-bold text-base text-white">{lrn.learnerName}</h3>
                    <p className="text-xs text-slate-300 font-semibold">{lrn.classLevel}</p>
                  </div>
                  <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-2.5 py-1 rounded-lg border border-emerald-500/30">
                    Group {lrn.groupCode}
                  </span>
                </div>

                <div className="text-xs text-slate-300 space-y-1.5 bg-slate-900/60 p-4 rounded-xl border border-white/10">
                  <p><strong className="text-white">Parent / Guardian:</strong> {lrn.parentName}</p>
                  <p><strong className="text-white">Contact Phone:</strong> {lrn.parentPhone}</p>
                  <p><strong className="text-white">Assigned Room:</strong> {lrn.room || 'Room 204'}</p>
                  <p><strong className="text-white">Center Branch:</strong> {lrn.center || 'Douala Akwa Main Branch'}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setRptForm({
                        ...rptForm,
                        learnerCode: lrn.learnerCode,
                        learnerName: lrn.learnerName
                      });
                      setShowReportModal(true);
                    }}
                    className="flex-1 bg-[#123B6D] hover:bg-blue-800 text-[#F5B700] py-2 rounded-xl font-bold text-xs border border-[#F5B700]/30 transition-colors"
                  >
                    Generate Monthly Report
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9. REPORTS TAB */}
      {activeTab === 'reports' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-heading font-bold text-white">Monthly Pedagogical Reports</h2>
              <p className="text-xs text-slate-300">Progress reports transmitted to parents & pedagogical director</p>
            </div>
            <button
              onClick={() => setShowReportModal(true)}
              className="bg-[#18A558] hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md border border-emerald-500 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Create Progress Report
            </button>
          </div>

          <div className="space-y-4">
            {reports.map((rpt) => (
              <div key={rpt.id} className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-xl">
                <div className="flex justify-between items-center border-b border-white/10 pb-2 text-xs">
                  <span className="font-mono font-bold text-[#F5B700]">{rpt.id} — {rpt.month}</span>
                  <StatusBadge status={rpt.overallProgress} />
                </div>
                <h3 className="font-bold text-sm text-white">Learner: {rpt.learnerName} ({rpt.learnerCode})</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs bg-slate-900/60 p-4 rounded-xl border border-white/10">
                  <div>
                    <strong className="text-emerald-400 block mb-1">Key Strengths:</strong>
                    <p className="text-slate-200">{rpt.strengths}</p>
                  </div>
                  <div>
                    <strong className="text-amber-400 block mb-1">Areas For Improvement:</strong>
                    <p className="text-slate-200">{rpt.areasForImprovement}</p>
                  </div>
                  <div>
                    <strong className="text-blue-400 block mb-1">Pedagogical Plan:</strong>
                    <p className="text-slate-200">{rpt.pedagogicalPlan}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 10. MESSAGES TAB */}
      {activeTab === 'messages' && (
        <div className="space-y-6">
          <h2 className="text-lg font-heading font-bold text-white">Direct Parent & Center Messages</h2>
          
          <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-4 shadow-xl">
            <form onSubmit={handleSendMessage} className="flex gap-3">
              <input
                type="text"
                value={msgInput}
                onChange={(e) => setMsgInput(e.target.value)}
                placeholder="Type a message to parent / pedagogical coordinator..."
                className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white placeholder:text-slate-500 text-xs focus:outline-hidden focus:border-[#F5B700]"
              />
              <button
                type="submit"
                className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-xl text-xs border border-emerald-500 flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Send
              </button>
            </form>

            <div className="space-y-3 pt-2">
              {messages.map((m) => (
                <div key={m.id} className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-1">
                  <div className="flex justify-between items-center text-[11px] text-slate-400">
                    <span className="font-bold text-[#F5B700]">To: {m.recipient}</span>
                    <span className="font-mono">{m.time}</span>
                  </div>
                  <p className="text-xs text-white leading-relaxed">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* LOG SESSION MODAL */}
      {showLogModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl text-white">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <h3 className="font-heading font-bold text-lg text-white">Log Completed Repetition Session</h3>
              <button onClick={() => setShowLogModal(false)} className="text-slate-400 hover:text-white font-bold text-lg">×</button>
            </div>

            <form onSubmit={handleSaveLog} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Session Date *</label>
                  <input
                    type="date"
                    required
                    value={logForm.sessionDate}
                    onChange={(e) => setLogForm({ ...logForm, sessionDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white focus:outline-hidden focus:border-[#F5B700]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Attendance *</label>
                  <select
                    value={logForm.attendance}
                    onChange={(e) => setLogForm({ ...logForm, attendance: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white focus:outline-hidden focus:border-[#F5B700]"
                  >
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Late">Late</option>
                    <option value="Excused">Excused</option>
                    <option value="Cancelled">Cancelled</option>
                    <option value="Rescheduled">Rescheduled</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Topic Covered *</label>
                <input
                  type="text"
                  required
                  value={logForm.topic}
                  onChange={(e) => setLogForm({ ...logForm, topic: e.target.value })}
                  placeholder="e.g. Quadratic Equations & Factoring"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Homework Assigned</label>
                <input
                  type="text"
                  value={logForm.homework}
                  onChange={(e) => setLogForm({ ...logForm, homework: e.target.value })}
                  placeholder="e.g. Worksheet #3 Problems 1 to 5"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Tutor Pedagogical Observation</label>
                <textarea
                  rows={2}
                  value={logForm.notes}
                  onChange={(e) => setLogForm({ ...logForm, notes: e.target.value })}
                  placeholder="e.g. Learner showed great focus on vector calculations."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 font-bold border border-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#18A558] text-white font-bold border border-emerald-500 hover:bg-emerald-700"
                >
                  Save Session Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE ASSIGNMENT MODAL */}
      {showAssignmentModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl text-white">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <h3 className="font-heading font-bold text-lg text-white">Create Group Assignment / Drill</h3>
              <button onClick={() => setShowAssignmentModal(false)} className="text-slate-400 hover:text-white font-bold text-lg">×</button>
            </div>

            <form onSubmit={handleCreateAssignment} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Assignment Title *</label>
                <input
                  type="text"
                  required
                  value={asgForm.title}
                  onChange={(e) => setAsgForm({ ...asgForm, title: e.target.value })}
                  placeholder="e.g. Quadratic Factoring Worksheet #5"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Target Group *</label>
                  <select
                    value={asgForm.groupCode}
                    onChange={(e) => setAsgForm({ ...asgForm, groupCode: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white focus:outline-hidden focus:border-[#F5B700]"
                  >
                    {groups.map((g) => (
                      <option key={g.id} value={g.groupCode}>Group {g.groupCode} ({g.name})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Due Date *</label>
                  <input
                    type="date"
                    required
                    value={asgForm.dueDate}
                    onChange={(e) => setAsgForm({ ...asgForm, dueDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white focus:outline-hidden focus:border-[#F5B700]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Instructions</label>
                <textarea
                  rows={2}
                  value={asgForm.instructions}
                  onChange={(e) => setAsgForm({ ...asgForm, instructions: e.target.value })}
                  placeholder="e.g. Solve all 8 problems showing complete steps."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAssignmentModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold border border-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#18A558] text-white font-bold border border-emerald-500 hover:bg-emerald-700"
                >
                  Publish Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RECORD MARK MODAL */}
      {showMarkModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl text-white">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <h3 className="font-heading font-bold text-lg text-white">Record Learner Mark / Grade</h3>
              <button onClick={() => setShowMarkModal(false)} className="text-slate-400 hover:text-white font-bold text-lg">×</button>
            </div>

            <form onSubmit={handleSaveMark} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Assignment Title</label>
                <input
                  type="text"
                  disabled
                  value={markForm.assignmentTitle}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-slate-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Score Obtained *</label>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    required
                    value={markForm.score}
                    onChange={(e) => setMarkForm({ ...markForm, score: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-bold font-mono focus:outline-hidden focus:border-[#F5B700]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Max Score</label>
                  <input
                    type="number"
                    disabled
                    value={markForm.maxScore}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-slate-400 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Pedagogical Feedback</label>
                <textarea
                  rows={2}
                  value={markForm.feedback}
                  onChange={(e) => setMarkForm({ ...markForm, feedback: e.target.value })}
                  placeholder="e.g. Excellent work on delta calculation!"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowMarkModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold border border-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#18A558] text-white font-bold border border-emerald-500 hover:bg-emerald-700"
                >
                  Save Grade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE PROGRESS REPORT MODAL */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl text-white">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <h3 className="font-heading font-bold text-lg text-white">Generate Monthly Pedagogical Report</h3>
              <button onClick={() => setShowReportModal(false)} className="text-slate-400 hover:text-white font-bold text-lg">×</button>
            </div>

            <form onSubmit={handleSaveReport} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Learner *</label>
                  <input
                    type="text"
                    disabled
                    value={rptForm.learnerName}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-slate-400 font-bold"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Overall Assessment *</label>
                  <select
                    value={rptForm.overallProgress}
                    onChange={(e) => setRptForm({ ...rptForm, overallProgress: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white focus:outline-hidden focus:border-[#F5B700]"
                  >
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Needs Work">Needs Work</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Key Strengths</label>
                <textarea
                  rows={2}
                  value={rptForm.strengths}
                  onChange={(e) => setRptForm({ ...rptForm, strengths: e.target.value })}
                  placeholder="e.g. Grasps quadratic equations easily."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
                ></textarea>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Areas For Improvement</label>
                <textarea
                  rows={2}
                  value={rptForm.areasForImprovement}
                  onChange={(e) => setRptForm({ ...rptForm, areasForImprovement: e.target.value })}
                  placeholder="e.g. Needs speed training for exam time constraints."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
                ></textarea>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Pedagogical Plan</label>
                <textarea
                  rows={2}
                  value={rptForm.pedagogicalPlan}
                  onChange={(e) => setRptForm({ ...rptForm, pedagogicalPlan: e.target.value })}
                  placeholder="e.g. Introduce timed GCE past paper drills."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowReportModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold border border-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#18A558] text-white font-bold border border-emerald-500 hover:bg-emerald-700"
                >
                  Publish Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
