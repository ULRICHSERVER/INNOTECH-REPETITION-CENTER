import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { 
  Laptop, 
  CheckCircle2, 
  Video, 
  FileText, 
  Globe, 
  ArrowRight,
  Monitor,
  MessageSquare,
  Lock,
  CreditCard,
  UserX,
  Share2
} from 'lucide-react';

interface OnlineRepetitionProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const OnlineRepetition: React.FC<OnlineRepetitionProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);

  const features = [
    { title: 'Live Interactive Video & Audio', desc: 'Real-time two-way audio and video communication built for step-by-step teaching.' },
    { title: 'Digital Whiteboard & Screen Sharing', desc: 'Tutor writes formulas, draws geometry diagrams, and demonstrates computer exercises live.' },
    { title: 'Text Tutoring & Live Chat', desc: 'Instant Q&A chat for quiet explanations and spelling/grammar corrections.' },
    { title: 'Document & File Exchange', desc: 'Seamlessly upload past GCE/BAC exam sheets, PDF worksheets, and homework files.' },
    { title: 'Digital Notes & Recorded Summaries', desc: 'Downloadable PDF session notes generated after every online repetition.' },
    { title: 'Online Attendance Tracking', desc: 'Automatic logging of session start times, durations, and tutor verification.' },
    { title: 'Secure Mobile & Online Payment', desc: 'Integrated Mobile Money (MTN MoMo, Orange Money) and card payments managed via parent portal.' },
    { title: 'One-Click Direct Session Links', desc: 'Secure session join links delivered directly to the parent portal.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="bg-[#123B6D] text-white rounded-3xl p-8 sm:p-12 space-y-4 shadow-xl border-b-8 border-[#18A558] relative overflow-hidden">
        <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold text-[#18A558]">
          <Laptop className="w-4 h-4 text-[#18A558]" />
          <span>Flexible Digital Online Tutoring</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading">
          {t.nav.onlineRepetition}
        </h1>
        <p className="text-slate-200 text-sm sm:text-base max-w-3xl leading-relaxed">
          Interactive digital tutoring sessions from anywhere with digital whiteboards, step-by-step exercise solving, and downloadable notes.
        </p>
      </div>

      {/* CRITICAL POLICY HIGHLIGHT CARD */}
      <div className="bg-[#1E293B] border-2 border-[#18A558] rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#18A558]/20 flex items-center justify-center text-emerald-400 shrink-0">
            <UserX className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-heading font-extrabold text-emerald-400">
              IMPORTANT: No Student Account Required
            </h2>
            <p className="text-xs text-slate-300">
              In accordance with platform policy, learners DO NOT require login credentials or personal accounts.
            </p>
          </div>
        </div>
        <p className="text-xs text-slate-200 leading-relaxed bg-slate-900/80 p-4 rounded-xl border border-white/10">
          All online repetition sessions, join links, tutor schedules, and digital exercise files are accessed directly through the <strong>Parent/Tutor Portal</strong>. Parents launch sessions for their children with a single click, maintaining complete oversight, digital safety, and privacy.
        </p>
      </div>

      {/* Features Grid */}
      <div className="space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h2 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
            <Monitor className="w-6 h-6 text-emerald-400" />
            <span>Digital Classroom Capabilities</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Comprehensive tools built into our digital repetition virtual room:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <div key={idx} className="bg-[#1E293B] p-5 rounded-xl border border-white/10 space-y-2 hover:border-emerald-500/40 transition-all">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <h3 className="font-heading font-bold text-sm text-white">{feat.title}</h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-[#1E293B] text-white p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-white/10 border-l-8 border-l-[#18A558]">
        <div>
          <h2 className="text-xl font-heading font-bold text-[#F5B700]">Request Online Repetition Sessions</h2>
          <p className="text-xs text-slate-300 mt-1">One-on-one digital sessions or small guided repetition groups.</p>
        </div>
        <button
          onClick={() => navigate('/request-repetition')}
          className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-md transition-all text-sm flex items-center gap-2 shrink-0 border border-emerald-500"
        >
          <span>Start Online Request</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
