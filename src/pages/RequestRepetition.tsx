import React, { useState } from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { 
  User, 
  Lock, 
  Users, 
  BookOpen, 
  Home as HomeIcon, 
  Laptop, 
  Layers, 
  Users2, 
  Calendar, 
  CreditCard, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  ArrowLeft,
  Plus,
  Trash2,
  Sparkles,
  ShieldCheck,
  QrCode,
  Download,
  Building2,
  Phone,
  Mail,
  MapPin,
  Clock,
  Award
} from 'lucide-react';

interface RequestRepetitionProps {
  navigate: (path: string) => void;
  lang: Language;
}

interface LearnerInput {
  id: string;
  fullName: string;
  gender: 'Male' | 'Female';
  birthday: string;
  school: string;
  classLevel: string;
  category: 'Primary' | 'Secondary' | 'University' | 'Workers';
  medicalNotes: string;
  transportNeeded: boolean;
  specialNeeds: string;
  guardianName: string;
  previousRepetition: boolean;
  remarks: string;
  subjects: string[];
  targetGoal: string;
  weakSubjects: string[];
  preferredTutorGender: 'Male' | 'Female' | 'Any';
  learningStyle: 'Visual' | 'Auditory' | 'Practical Exercises' | 'Interactive Q&A';
  learningObjectives: string;
}

export const RequestRepetition: React.FC<RequestRepetitionProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);
  const isEnglish = lang === 'en';

  const [currentSection, setCurrentSection] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [registrationResult, setRegistrationResult] = useState<any>(null);

  // SECTION 1: Personal Information
  const [personalInfo, setPersonalInfo] = useState({
    fullName: 'Jean Dupont',
    phone1: '+237 670 112 233',
    phone2: '+237 690 445 566',
    whatsapp: '+237 670 112 233',
    email: 'j.dupont@example.com',
    gender: 'Male',
    dateOfBirth: '1985-04-12',
    nationality: 'Cameroonian',
    region: 'Littoral',
    division: 'Wouri',
    subdivision: 'Douala 1er',
    occupation: 'Senior Engineer',
    employer: 'Port Authority of Douala',
    homeAddress: 'Rue des Palmiers, Bonapriso, Douala',
  });

  // SECTION 2: Parent Account Credentials & Preferences
  const [accountInfo, setAccountInfo] = useState({
    username: 'jdupont2026',
    password: 'Password123!',
    preferredLanguage: lang,
    commPref: 'WhatsApp' as 'SMS' | 'WhatsApp' | 'Email' | 'Phone',
    smsAlerts: true,
    emailAlerts: true,
    sessionReminders: true,
    paymentInvoices: true,
  });

  // SECTION 3 & 4: Children / Learners Information
  const [learners, setLearners] = useState<LearnerInput[]>([
    {
      id: 'LRN-TEMP-1',
      fullName: 'Marc Dupont',
      gender: 'Male',
      birthday: '2011-06-15',
      school: 'Lycée Bilingual Douala',
      classLevel: 'Form 4 / 3ème',
      category: 'Secondary',
      medicalNotes: 'None',
      transportNeeded: false,
      specialNeeds: 'None',
      guardianName: 'Jean Dupont',
      previousRepetition: true,
      remarks: 'Enthusiastic in science, needs boost in GCE O-Level Maths.',
      subjects: ['Mathematics', 'Physics-Chemistry'],
      targetGoal: 'Pass BEPC / GCE O-Level with Distinction',
      weakSubjects: ['Mathematics', 'Physics'],
      preferredTutorGender: 'Any',
      learningStyle: 'Practical Exercises',
      learningObjectives: 'Improve step-by-step problem solving and speed in exam questions.',
    }
  ]);

  // SECTION 5: Center Selection
  const [centerInfo, setCenterInfo] = useState({
    deliveryType: 'Physical' as 'Physical' | 'Online',
    selectedCenter: 'Douala Akwa Main Center',
  });

  // SECTION 6: Category Focus
  const [primaryCategory, setPrimaryCategory] = useState<'Primary' | 'Secondary' | 'University' | 'Workers'>('Secondary');

  // SECTION 7: Group Assignment
  const [groupAssignment, setGroupAssignment] = useState({
    assignmentType: 'Individual' as 'Individual' | 'Family' | 'Small-Group' | 'Exam-Prep',
    assignedGroupCode: 'IND-2026-FAMILY-DUPONT',
    automaticMatching: true,
  });

  // SECTION 8: Timetable & Schedule
  const [timetable, setTimetable] = useState({
    days: ['Monday', 'Wednesday', 'Friday'],
    timeSlot: '16:00 - 18:00',
    preferredTutor: 'Prof. Emmanuel Nsangou (STEM Specialist)',
    roomNumber: 'Room 204 (Center) / Home Residence',
    onlineLink: 'https://innotech-repetition.cm/room/live-dupont-2026',
  });

  // SECTION 9: Payment Details
  const [paymentInfo, setPaymentInfo] = useState({
    registrationFee: 10000,
    monthlyFee: 45000,
    discount: 5000,
    scholarship: 0,
    paymentMethod: 'MTN MoMo' as 'MTN MoMo' | 'Orange Money' | 'Credit Card' | 'Cash Deposit',
    transactionRef: 'MOMO-2026-9883421',
    receiptNumber: 'RCP-2026-08-019',
    isPaid: true,
  });

  // SECTION 10: Documents
  const [documents, setDocuments] = useState([
    { id: '1', name: 'Learner Birth Certificate.pdf', status: 'Uploaded' },
    { id: '2', name: 'Parent National ID Card.pdf', status: 'Uploaded' },
    { id: '3', name: 'Previous School Report Card.pdf', status: 'Uploaded' },
  ]);

  const availableSubjectsList = [
    'Mathematics', 'Physics-Chemistry', 'Biology / Life Sciences', 
    'English Language', 'French Language', 'Literature', 'History-Geography', 
    'Economics', 'Computer Science & ICT', 'Philosophy'
  ];

  const handleAddLearner = () => {
    const newLrn: LearnerInput = {
      id: `LRN-TEMP-${learners.length + 1}`,
      fullName: '',
      gender: 'Female',
      birthday: '2013-08-20',
      school: 'College Libermann',
      classLevel: 'Form 2 / 5ème',
      category: 'Secondary',
      medicalNotes: 'None',
      transportNeeded: false,
      specialNeeds: 'None',
      guardianName: personalInfo.fullName,
      previousRepetition: false,
      remarks: '',
      subjects: ['Mathematics', 'French Language'],
      targetGoal: 'Academic Excellence',
      weakSubjects: ['Mathematics'],
      preferredTutorGender: 'Any',
      learningStyle: 'Visual',
      learningObjectives: 'Strengthen core basics',
    };
    setLearners([...learners, newLrn]);
  };

  const handleRemoveLearner = (index: number) => {
    if (learners.length <= 1) return;
    setLearners(learners.filter((_, i) => i !== index));
  };

  const handleUpdateLearner = (index: number, field: keyof LearnerInput, value: any) => {
    const updated = [...learners];
    updated[index] = { ...updated[index], [field]: value };
    setLearners(updated);
  };

  const handleToggleSubject = (learnerIndex: number, subject: string) => {
    const updated = [...learners];
    const currentSubjs = updated[learnerIndex].subjects;
    if (currentSubjs.includes(subject)) {
      updated[learnerIndex].subjects = currentSubjs.filter(s => s !== subject);
    } else {
      updated[learnerIndex].subjects = [...currentSubjs, subject];
    }
    setLearners(updated);
  };

  const totalMonthlyFee = (paymentInfo.monthlyFee * learners.length) - paymentInfo.discount - paymentInfo.scholarship;
  const grandTotalDue = paymentInfo.registrationFee + totalMonthlyFee;

  const handleFinalSubmit = () => {
    setSubmitting(true);
    setErrorMsg('');

    setTimeout(() => {
      setSubmitting(false);
      setRegistrationResult({
        parentAccount: {
          username: accountInfo.username,
          parentCode: 'PRN-2026-901',
          fullName: personalInfo.fullName,
          email: personalInfo.email,
          phone: personalInfo.phone1,
          activationDate: new Date().toISOString().split('T')[0],
          status: 'Active',
        },
        learnerRecords: learners.map((l, idx) => ({
          learnerCode: `LRN-2026-${String(idx + 101).padStart(3, '0')}`,
          fullName: l.fullName || `Learner #${idx + 1}`,
          classLevel: l.classLevel,
          subjects: l.subjects,
        })),
        invoice: {
          invoiceCode: 'INV-REG-2026-88',
          registrationFee: paymentInfo.registrationFee,
          monthlyFee: totalMonthlyFee,
          grandTotal: grandTotalDue,
          dueDate: new Date().toISOString().split('T')[0],
          status: paymentInfo.isPaid ? 'Paid' : 'Unpaid',
        },
        receipt: paymentInfo.isPaid ? {
          receiptCode: paymentInfo.receiptNumber,
          transactionRef: paymentInfo.transactionRef,
          amountPaid: grandTotalDue,
          method: paymentInfo.paymentMethod,
          date: new Date().toISOString().split('T')[0],
        } : null,
      });
      setCurrentSection(11);
    }, 1200);
  };

  // Section titles
  const sections = [
    { num: 1, titleEn: '1. Personal Info', titleFr: '1. Info Personnelle', icon: User },
    { num: 2, titleEn: '2. Parent Account', titleFr: '2. Compte Parent', icon: Lock },
    { num: 3, titleEn: '3. Children Info', titleFr: '3. Enfants / Élèves', icon: Users },
    { num: 4, titleEn: '4. Academic Details', titleFr: '4. Détails Académiques', icon: BookOpen },
    { num: 5, titleEn: '5. Center Selection', titleFr: '5. Choix du Centre', icon: Building2 },
    { num: 6, titleEn: '6. Category', titleFr: '6. Catégorie', icon: Layers },
    { num: 7, titleEn: '7. Group Assignment', titleFr: '7. Affectation Groupe', icon: Users2 },
    { num: 8, titleEn: '8. Timetable', titleFr: '8. Emploi du Temps', icon: Calendar },
    { num: 9, titleEn: '9. Payment', titleFr: '9. Règlement', icon: CreditCard },
    { num: 10, titleEn: '10. Documents', titleFr: '10. Documents', icon: FileText },
    { num: 11, titleEn: '11. Confirmation', titleFr: '11. Confirmation', icon: CheckCircle2 },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Title Banner */}
      <div className="bg-[#123B6D] text-white p-8 rounded-3xl shadow-2xl border-b-8 border-[#F5B700] space-y-2">
        <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold text-[#F5B700]">
          <Award className="w-4 h-4 text-[#F5B700]" />
          <span>INNOTECH Official Customer & Learner Registration Wizard</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold font-heading">
          {isEnglish ? 'Parent Account & Learner Registration Wizard' : 'Assistant d\'Inscription Parent & Dossiers Élèves'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-200">
          Complete the 11-step structured enrollment process. Registered learners receive unique tracking IDs under the parent account.
        </p>
      </div>

      {/* Wizard Progress Bar */}
      <div className="bg-[#1E293B] p-4 rounded-2xl border border-white/10 shadow-xl space-y-3">
        <div className="flex justify-between items-center text-xs text-slate-300 font-bold font-heading">
          <span>{isEnglish ? `Section ${currentSection} of 11` : `Section ${currentSection} sur 11`}</span>
          <span className="text-[#F5B700] font-mono">{Math.round((currentSection / 11) * 100)}% {isEnglish ? 'Completed' : 'Complété'}</span>
        </div>
        <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-white/10">
          <div 
            className="bg-[#F5B700] h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${(currentSection / 11) * 100}%` }}
          ></div>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-thin pt-2 text-[11px] font-bold">
          {sections.map((sec) => {
            const Icon = sec.icon;
            const isCurrent = currentSection === sec.num;
            const isCompleted = currentSection > sec.num;
            return (
              <button
                key={sec.num}
                onClick={() => {
                  if (sec.num <= currentSection || registrationResult) {
                    setCurrentSection(sec.num);
                  }
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl whitespace-nowrap transition-all border ${
                  isCurrent
                    ? 'bg-[#123B6D] text-[#F5B700] border-[#F5B700] shadow-md'
                    : isCompleted
                    ? 'bg-slate-800 text-emerald-400 border-emerald-500/30'
                    : 'bg-slate-900/60 text-slate-500 border-white/5'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{isEnglish ? sec.titleEn : sec.titleFr}</span>
              </button>
            );
          })}
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-950/80 text-rose-300 border border-rose-500/40 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Form Container */}
      <div className="bg-[#1E293B] p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6 text-xs text-white">
        
        {/* SECTION 1: PERSONAL INFORMATION */}
        {currentSection === 1 && (
          <div className="space-y-4">
            <div className="border-b border-white/10 pb-3 flex items-center gap-2">
              <User className="w-5 h-5 text-[#F5B700]" />
              <h2 className="text-base font-heading font-extrabold text-white">
                Section 1: Parent Personal Information
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  value={personalInfo.fullName}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, fullName: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Primary Phone 1 *</label>
                <input
                  type="text"
                  value={personalInfo.phone1}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, phone1: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Secondary Phone 2</label>
                <input
                  type="text"
                  value={personalInfo.phone2}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, phone2: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">WhatsApp Phone *</label>
                <input
                  type="text"
                  value={personalInfo.whatsapp}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, whatsapp: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Email Address *</label>
                <input
                  type="email"
                  value={personalInfo.email}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Gender</label>
                <select
                  value={personalInfo.gender}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, gender: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Date of Birth</label>
                <input
                  type="date"
                  value={personalInfo.dateOfBirth}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, dateOfBirth: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Nationality</label>
                <input
                  type="text"
                  value={personalInfo.nationality}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, nationality: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Region</label>
                <input
                  type="text"
                  value={personalInfo.region}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, region: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Division</label>
                <input
                  type="text"
                  value={personalInfo.division}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, division: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Subdivision</label>
                <input
                  type="text"
                  value={personalInfo.subdivision}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, subdivision: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Occupation & Employer</label>
                <input
                  type="text"
                  value={personalInfo.occupation}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, occupation: e.target.value })}
                  placeholder="e.g. Engineer - PAD"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Home Address / Location Quarter *</label>
              <input
                type="text"
                value={personalInfo.homeAddress}
                onChange={(e) => setPersonalInfo({ ...personalInfo, homeAddress: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
              />
            </div>
          </div>
        )}

        {/* SECTION 2: PARENT ACCOUNT CREDENTIALS */}
        {currentSection === 2 && (
          <div className="space-y-4">
            <div className="border-b border-white/10 pb-3 flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#F5B700]" />
              <h2 className="text-base font-heading font-extrabold text-white">
                Section 2: Parent Account Credentials & Security
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Account Username *</label>
                <input
                  type="text"
                  value={accountInfo.username}
                  onChange={(e) => setAccountInfo({ ...accountInfo, username: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Account Password *</label>
                <input
                  type="password"
                  value={accountInfo.password}
                  onChange={(e) => setAccountInfo({ ...accountInfo, password: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Preferred Portal Language</label>
                <select
                  value={accountInfo.preferredLanguage}
                  onChange={(e) => setAccountInfo({ ...accountInfo, preferredLanguage: e.target.value as Language })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                >
                  <option value="en">English (Anglophone Track)</option>
                  <option value="fr">Français (Piste Francophone)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Primary Communication Channel</label>
                <select
                  value={accountInfo.commPref}
                  onChange={(e) => setAccountInfo({ ...accountInfo, commPref: e.target.value as any })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                >
                  <option value="WhatsApp">WhatsApp Notifications</option>
                  <option value="SMS">SMS Direct Alerts</option>
                  <option value="Email">Email Summaries</option>
                  <option value="Phone">Phone Calls</option>
                </select>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-2">
              <p className="font-bold text-[#F5B700]">Automated Notification Settings:</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={accountInfo.smsAlerts} onChange={(e) => setAccountInfo({ ...accountInfo, smsAlerts: e.target.checked })} className="accent-[#F5B700]" />
                  <span>SMS Alerts</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={accountInfo.emailAlerts} onChange={(e) => setAccountInfo({ ...accountInfo, emailAlerts: e.target.checked })} className="accent-[#F5B700]" />
                  <span>Email Reports</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={accountInfo.sessionReminders} onChange={(e) => setAccountInfo({ ...accountInfo, sessionReminders: e.target.checked })} className="accent-[#F5B700]" />
                  <span>Session Reminders</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={accountInfo.paymentInvoices} onChange={(e) => setAccountInfo({ ...accountInfo, paymentInvoices: e.target.checked })} className="accent-[#F5B700]" />
                  <span>Invoice Alerts</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 3: CHILDREN INFORMATION (MULTIPLE LEARNERS) */}
        {currentSection === 3 && (
          <div className="space-y-6">
            <div className="border-b border-white/10 pb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#F5B700]" />
                <h2 className="text-base font-heading font-extrabold text-white">
                  Section 3: Children / Learner Records Management
                </h2>
              </div>
              <button
                type="button"
                onClick={handleAddLearner}
                className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1 transition-colors text-xs border border-emerald-500"
              >
                <Plus className="w-4 h-4" />
                <span>Add Another Child</span>
              </button>
            </div>

            <p className="text-xs text-amber-300 bg-amber-950/40 p-3 rounded-xl border border-amber-500/30">
              <strong>CRITICAL POLICY:</strong> Learners DO NOT receive usernames or passwords. All academic progress, session summaries, and logs are accessed directly via your Parent Account.
            </p>

            {learners.map((learner, idx) => (
              <div key={learner.id} className="bg-slate-900/90 p-5 rounded-2xl border border-white/10 space-y-4 relative">
                <div className="flex justify-between items-center border-b border-white/10 pb-2">
                  <span className="font-heading font-bold text-sm text-[#F5B700]">
                    Learner Record #{idx + 1}: {learner.fullName || 'New Learner'}
                  </span>
                  {learners.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveLearner(idx)}
                      className="text-rose-400 hover:text-rose-300 font-bold flex items-center gap-1 text-xs"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Child Full Name *</label>
                    <input
                      type="text"
                      value={learner.fullName}
                      onChange={(e) => handleUpdateLearner(idx, 'fullName', e.target.value)}
                      placeholder="e.g. Marc Dupont"
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-white/10 text-white"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Gender</label>
                    <select
                      value={learner.gender}
                      onChange={(e) => handleUpdateLearner(idx, 'gender', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-white/10 text-white"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Date of Birth</label>
                    <input
                      type="date"
                      value={learner.birthday}
                      onChange={(e) => handleUpdateLearner(idx, 'birthday', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">School Attending</label>
                    <input
                      type="text"
                      value={learner.school}
                      onChange={(e) => handleUpdateLearner(idx, 'school', e.target.value)}
                      placeholder="e.g. Lycée Bilingual"
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Academic Level / Class *</label>
                    <select
                      value={learner.classLevel}
                      onChange={(e) => handleUpdateLearner(idx, 'classLevel', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-white/10 text-white"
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
                    <label className="block font-semibold text-slate-300 mb-1">Medical / Health Notes</label>
                    <input
                      type="text"
                      value={learner.medicalNotes}
                      onChange={(e) => handleUpdateLearner(idx, 'medicalNotes', e.target.value)}
                      placeholder="e.g. Asthma, allergies, none"
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-white/10 text-white"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SECTION 4: ACADEMIC DETAILS & SUBJECTS */}
        {currentSection === 4 && (
          <div className="space-y-6">
            <div className="border-b border-white/10 pb-3 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#F5B700]" />
              <h2 className="text-base font-heading font-extrabold text-white">
                Section 4: Academic Information & Learning Goals
              </h2>
            </div>

            {learners.map((learner, idx) => (
              <div key={learner.id} className="bg-slate-900/90 p-5 rounded-2xl border border-white/10 space-y-4">
                <h3 className="font-heading font-bold text-xs text-[#F5B700]">
                  Academic Profile for: {learner.fullName || `Learner #${idx + 1}`}
                </h3>

                <div>
                  <label className="block font-semibold text-slate-300 mb-2">Select Target Subjects *</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {availableSubjectsList.map((subj) => {
                      const isSel = learner.subjects.includes(subj);
                      return (
                        <button
                          key={subj}
                          type="button"
                          onClick={() => handleToggleSubject(idx, subj)}
                          className={`p-2 rounded-xl text-left border text-[11px] transition-all cursor-pointer ${
                            isSel
                              ? 'bg-[#123B6D] text-[#F5B700] border-[#F5B700] font-bold'
                              : 'bg-slate-800 text-slate-300 border-white/5 hover:bg-slate-700'
                          }`}
                        >
                          {isSel ? '✓ ' : '+ '} {subj}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Target Exam / Goal</label>
                    <input
                      type="text"
                      value={learner.targetGoal}
                      onChange={(e) => handleUpdateLearner(idx, 'targetGoal', e.target.value)}
                      placeholder="e.g. GCE O-Level Distinction"
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1">Preferred Learning Style</label>
                    <select
                      value={learner.learningStyle}
                      onChange={(e) => handleUpdateLearner(idx, 'learningStyle', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-white/10 text-white"
                    >
                      <option value="Practical Exercises">Practical Exercises & Past Papers</option>
                      <option value="Visual">Visual Diagrams & Whiteboard</option>
                      <option value="Auditory">Interactive Explanations & Q&A</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SECTION 5: CENTER SELECTION */}
        {currentSection === 5 && (
          <div className="space-y-4">
            <div className="border-b border-white/10 pb-3 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#F5B700]" />
              <h2 className="text-base font-heading font-extrabold text-white">
                Section 5: Center & Delivery Mode Selection
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setCenterInfo({ ...centerInfo, deliveryType: 'Physical' })}
                className={`p-5 rounded-2xl border text-left space-y-2 cursor-pointer transition-all ${
                  centerInfo.deliveryType === 'Physical'
                    ? 'bg-[#123B6D] border-[#F5B700] ring-2 ring-[#F5B700]'
                    : 'bg-slate-900 border-white/10 hover:border-white/20'
                }`}
              >
                <HomeIcon className="w-6 h-6 text-[#F5B700]" />
                <h3 className="font-heading font-bold text-sm text-white">Physical In-Person Repetition</h3>
                <p className="text-[11px] text-slate-300">Certified tutor visits your home residence or physical center room.</p>
              </button>

              <button
                type="button"
                onClick={() => setCenterInfo({ ...centerInfo, deliveryType: 'Online' })}
                className={`p-5 rounded-2xl border text-left space-y-2 cursor-pointer transition-all ${
                  centerInfo.deliveryType === 'Online'
                    ? 'bg-emerald-950/80 border-emerald-500 ring-2 ring-emerald-500'
                    : 'bg-slate-900 border-white/10 hover:border-white/20'
                }`}
              >
                <Laptop className="w-6 h-6 text-emerald-400" />
                <h3 className="font-heading font-bold text-sm text-white">Interactive Digital E-Repetition</h3>
                <p className="text-[11px] text-slate-300">Live whiteboard virtual room with parent attendance oversight.</p>
              </button>
            </div>

            <div className="space-y-2 pt-2">
              <label className="block font-semibold text-slate-300">Select Branch Center Location</label>
              <select
                value={centerInfo.selectedCenter}
                onChange={(e) => setCenterInfo({ ...centerInfo, selectedCenter: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
              >
                <option value="Douala Akwa Main Center">Douala Akwa Main Pedagogical Branch</option>
                <option value="Yaoundé Bastos Regional Center">Yaoundé Bastos Regional Pedagogical Branch</option>
                <option value="Bafoussam Central Branch">Bafoussam Central Branch</option>
                <option value="Online Virtual Classroom Room 1">Online Virtual Room (National Coverage)</option>
              </select>
            </div>
          </div>
        )}

        {/* SECTION 6: CATEGORY */}
        {currentSection === 6 && (
          <div className="space-y-4">
            <div className="border-b border-white/10 pb-3 flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#F5B700]" />
              <h2 className="text-base font-heading font-extrabold text-white">
                Section 6: Academic Category Track
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: 'Primary', label: 'Primary Track', sub: 'Class 1-6 / SIL-CM2' },
                { id: 'Secondary', label: 'Secondary Track', sub: 'GCE O/A & BEPC/BAC' },
                { id: 'University', label: 'University & Exams', sub: 'Polytech, ENAM, FMSB' },
                { id: 'Workers', label: 'Workers & Languages', sub: 'Bilingual & Adult' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setPrimaryCategory(cat.id as any)}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    primaryCategory === cat.id
                      ? 'bg-[#123B6D] text-[#F5B700] border-[#F5B700] font-bold ring-2 ring-[#F5B700]'
                      : 'bg-slate-900 text-slate-300 border-white/10 hover:border-white/30'
                  }`}
                >
                  <p className="font-bold text-xs text-white">{cat.label}</p>
                  <p className="text-[10px] text-slate-400 mt-1">{cat.sub}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* SECTION 7: GROUP ASSIGNMENT */}
        {currentSection === 7 && (
          <div className="space-y-4">
            <div className="border-b border-white/10 pb-3 flex items-center gap-2">
              <Users2 className="w-5 h-5 text-[#F5B700]" />
              <h2 className="text-base font-heading font-extrabold text-white">
                Section 7: Group Assignment & Structure
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: 'Individual', title: 'Individual 1-on-1', fee: '45,000 XAF/mo' },
                { id: 'Family', title: 'Family Combined', fee: '35,000 XAF/child' },
                { id: 'Small-Group', title: 'Small Group (Max 4)', fee: '28,000 XAF/mo' },
                { id: 'Exam-Prep', title: 'Exam Prep Bootcamp', fee: '60,000 XAF/mo' },
              ].map((grp) => (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => setGroupAssignment({ ...groupAssignment, assignmentType: grp.id as any })}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    groupAssignment.assignmentType === grp.id
                      ? 'bg-[#123B6D] text-[#F5B700] border-[#F5B700] font-bold ring-2 ring-[#F5B700]'
                      : 'bg-slate-900 text-slate-300 border-white/10 hover:border-white/30'
                  }`}
                >
                  <p className="font-bold text-xs text-white">{grp.title}</p>
                  <p className="text-[10px] text-amber-400 mt-1 font-mono">{grp.fee}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* SECTION 8: TIMETABLE & SCHEDULE */}
        {currentSection === 8 && (
          <div className="space-y-4">
            <div className="border-b border-white/10 pb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#F5B700]" />
              <h2 className="text-base font-heading font-extrabold text-white">
                Section 8: Timetable & Tutor Preference
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Time Slot Preference</label>
                <select
                  value={timetable.timeSlot}
                  onChange={(e) => setTimetable({ ...timetable, timeSlot: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                >
                  <option value="16:00 - 18:00">16:00 - 18:00 (Evening After School)</option>
                  <option value="18:00 - 20:00">18:00 - 20:00 (Late Evening)</option>
                  <option value="09:00 - 12:00">09:00 - 12:00 (Weekend Morning)</option>
                  <option value="14:00 - 17:00">14:00 - 17:00 (Weekend Afternoon)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Assigned Tutor Profile</label>
                <input
                  type="text"
                  value={timetable.preferredTutor}
                  onChange={(e) => setTimetable({ ...timetable, preferredTutor: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* SECTION 9: PAYMENT */}
        {currentSection === 9 && (
          <div className="space-y-4">
            <div className="border-b border-white/10 pb-3 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#F5B700]" />
              <h2 className="text-base font-heading font-extrabold text-white">
                Section 9: Payment Calculation & Registration Fees
              </h2>
            </div>

            <div className="bg-slate-900/90 p-5 rounded-2xl border border-white/10 space-y-3 font-mono">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-slate-400">Registration Fee (One-Time):</span>
                <span className="text-white font-bold">{paymentInfo.registrationFee.toLocaleString()} XAF</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-slate-400">Monthly Tuition ({learners.length} learner(s)):</span>
                <span className="text-white font-bold">{(paymentInfo.monthlyFee * learners.length).toLocaleString()} XAF</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2 text-emerald-400">
                <span>Family Discount:</span>
                <span>-{paymentInfo.discount.toLocaleString()} XAF</span>
              </div>
              <div className="flex justify-between pt-1 text-sm font-extrabold text-[#F5B700]">
                <span>Grand Total Due:</span>
                <span>{grandTotalDue.toLocaleString()} XAF</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Payment Method</label>
                <select
                  value={paymentInfo.paymentMethod}
                  onChange={(e) => setPaymentInfo({ ...paymentInfo, paymentMethod: e.target.value as any })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white"
                >
                  <option value="MTN MoMo">MTN Mobile Money (*126#)</option>
                  <option value="Orange Money">Orange Money (*150#)</option>
                  <option value="Credit Card">Credit / Debit Card</option>
                  <option value="Cash Deposit">Center Cash Deposit</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Transaction Ref Number</label>
                <input
                  type="text"
                  value={paymentInfo.transactionRef}
                  onChange={(e) => setPaymentInfo({ ...paymentInfo, transactionRef: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* SECTION 10: DOCUMENTS */}
        {currentSection === 10 && (
          <div className="space-y-4">
            <div className="border-b border-white/10 pb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#F5B700]" />
              <h2 className="text-base font-heading font-extrabold text-white">
                Section 10: Required Documents Verification
              </h2>
            </div>

            <p className="text-xs text-slate-300">
              Upload electronic copies of required identification and school record documents.
            </p>

            <div className="space-y-2">
              {documents.map((doc) => (
                <div key={doc.id} className="p-3 bg-slate-900 rounded-xl border border-white/10 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-sky-400" />
                    <span className="font-semibold text-white">{doc.name}</span>
                  </div>
                  <span className="bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION 11: CONFIRMATION / SUMMARY */}
        {currentSection === 11 && registrationResult && (
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 bg-[#18A558]/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-500">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl font-extrabold font-heading text-white">
                Registration Successfully Confirmed!
              </h2>
              <p className="text-xs text-slate-300">
                Welcome letter, invoices, and learner records have been generated.
              </p>
            </div>

            {/* Generated Summary Card */}
            <div className="bg-slate-900/90 p-6 rounded-2xl border border-white/10 text-left space-y-4 text-xs">
              <div className="border-b border-white/10 pb-2 flex justify-between items-center">
                <span className="font-bold text-[#F5B700]">Parent Account Credentials:</span>
                <span className="font-mono text-emerald-400 font-bold">{registrationResult.parentAccount.parentCode}</span>
              </div>
              <p><strong>Username:</strong> {registrationResult.parentAccount.username}</p>
              <p><strong>Parent Name:</strong> {registrationResult.parentAccount.fullName}</p>
              <p><strong>Status:</strong> <span className="text-emerald-400 font-bold">{registrationResult.parentAccount.status}</span></p>

              <div className="border-t border-b border-white/10 py-2 space-y-2">
                <span className="font-bold text-[#F5B700]">Learner Records Created (No Student Login Required):</span>
                {registrationResult.learnerRecords.map((lrn: any, i: number) => (
                  <div key={i} className="p-2.5 bg-slate-800 rounded-xl flex justify-between items-center">
                    <div>
                      <p className="font-bold text-white">{lrn.fullName}</p>
                      <p className="text-[10px] text-slate-400">{lrn.classLevel} - {lrn.subjects.join(', ')}</p>
                    </div>
                    <span className="font-mono text-[#F5B700] font-bold text-xs bg-slate-900 px-2 py-1 rounded border border-white/10">
                      {lrn.learnerCode}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center pt-1 font-mono">
                <span>Invoice Total Paid:</span>
                <span className="text-emerald-400 font-bold text-sm">{registrationResult.invoice.grandTotal.toLocaleString()} XAF</span>
              </div>
            </div>

            <div className="flex justify-center gap-4 pt-2">
              <button
                onClick={() => navigate('/parent')}
                className="bg-[#123B6D] hover:bg-[#123B6D]/80 text-[#F5B700] px-6 py-3 rounded-xl font-bold text-xs shadow-md border border-[#F5B700]/30 transition-colors cursor-pointer"
              >
                Access Parent Dashboard
              </button>
            </div>
          </div>
        )}

        {/* Wizard Footer Control Buttons */}
        {currentSection <= 10 && (
          <div className="flex items-center justify-between pt-6 border-t border-white/10">
            {currentSection > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentSection(currentSection - 1)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer border border-white/10"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous Section</span>
              </button>
            ) : <div></div>}

            {currentSection < 10 ? (
              <button
                type="button"
                onClick={() => {
                  setErrorMsg('');
                  setCurrentSection(currentSection + 1);
                }}
                className="bg-[#123B6D] hover:bg-[#123B6D]/80 text-[#F5B700] font-bold px-6 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer border border-[#F5B700]/30 shadow-md"
              >
                <span>Next Section</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinalSubmit}
                disabled={submitting}
                className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-8 py-3 rounded-xl flex items-center gap-2 transition-colors cursor-pointer border border-emerald-500 shadow-md"
              >
                <Sparkles className="w-4 h-4 text-[#F5B700]" />
                <span>{submitting ? 'Generating Registration...' : 'Complete & Generate Account'}</span>
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
