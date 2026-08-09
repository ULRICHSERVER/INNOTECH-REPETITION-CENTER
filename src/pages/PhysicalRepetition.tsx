import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { 
  Home as HomeIcon, 
  CheckCircle2, 
  ShieldCheck, 
  UserCheck, 
  Calendar, 
  Award, 
  ArrowRight,
  MapPin,
  Clock,
  BookOpen,
  Users,
  Briefcase
} from 'lucide-react';

interface PhysicalRepetitionProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const PhysicalRepetition: React.FC<PhysicalRepetitionProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);

  const servicesList = [
    { name: 'Individual Repetition', desc: '1-on-1 focus tailored specifically to the learner\'s exact pace and learning style.' },
    { name: 'Family Repetition', desc: 'Combined tutoring sessions for multiple siblings in the same home with adjusted fees.' },
    { name: 'Small-Group Repetition', desc: 'Group sessions (max 4 learners) fostering collaborative peer problem solving.' },
    { name: 'Homework Assistance', desc: 'Daily post-school guidance ensuring homework accuracy and concept reinforcement.' },
    { name: 'Exam Preparation', desc: 'Targeted revision for GCE O/A Levels, BEPC, Probatoire, BAC, and entrance exams.' },
    { name: 'Holiday Repetition', desc: 'Intensive vacation bootcamps bridging learning gaps between academic terms.' },
    { name: 'Remedial Repetition', desc: 'Diagnostic catch-up programs for learners struggling in core subjects like Math & Sciences.' },
    { name: 'Weekend & Evening Repetition', desc: 'Flexible scheduling matching parent and learner availability outside school hours.' },
    { name: 'Computer/IT & Language Repetition', desc: 'Practical digital skills, French/English fluency, and computer literacy.' },
    { name: 'Customized Tutoring', desc: 'Tailored study plans created directly by center pedagogical coordinators.' }
  ];

  const locationOptions = [
    { title: 'Learner Home', desc: 'Tutor travels directly to the learner\'s residence.' },
    { title: 'Tutor Location', desc: 'Sessions conducted at a verified tutor\'s designated study room.' },
    { title: 'Repetition Center', desc: 'Studying in an official INNOTECH center classroom environment.' },
    { title: 'Parent-Requested Location', desc: 'Custom location designated by the parent (e.g. library, workplace).' },
    { title: 'Agreed Public/Private Location', desc: 'Quiet community study space mutually agreed upon.' },
    { title: 'Custom Location', desc: 'Flexible arrangements tailored for traveling families.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="bg-[#123B6D] text-white rounded-3xl p-8 sm:p-12 space-y-4 shadow-xl border-b-8 border-[#F5B700] relative overflow-hidden">
        <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold text-[#F5B700]">
          <HomeIcon className="w-4 h-4 text-[#F5B700]" />
          <span>In-Person Physical Home & Center Tutoring</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading">
          {t.nav.physicalRepetition}
        </h1>
        <p className="text-slate-200 text-sm sm:text-base max-w-3xl leading-relaxed">
          Direct, face-to-face academic guidance conducted at home or designated locations. Designed to build discipline, step-by-step understanding, and exam confidence.
        </p>
      </div>

      {/* Core Advantages */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-xl">
          <UserCheck className="w-8 h-8 text-[#F5B700]" />
          <h3 className="font-heading font-bold text-base text-white">1. Certified & Vetted Tutors</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Every physical tutor undergoes background checks, academic degree verification, and center pedagogical training prior to placement.
          </p>
        </div>

        <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-xl">
          <Calendar className="w-8 h-8 text-emerald-400" />
          <h3 className="font-heading font-bold text-base text-white">2. Signed Session Logbooks</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            After each session, the tutor logs topics covered, exercises solved, and homework assigned in the physical logbook and parent portal.
          </p>
        </div>

        <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-xl">
          <ShieldCheck className="w-8 h-8 text-sky-400" />
          <h3 className="font-heading font-bold text-base text-white">3. Verified Safety & Peace of Mind</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Parents receive attendance notifications and direct center oversight ensuring safe and structured home environments.
          </p>
        </div>

      </div>

      {/* Physical Repetition Services Catalog */}
      <div className="space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h2 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#F5B700]" />
            <span>Available Physical Service Formats</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Choose the exact structure and schedule that matches your learner\'s academic requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((srv, idx) => (
            <div key={idx} className="bg-[#1E293B] p-5 rounded-xl border border-white/10 space-y-2 hover:border-[#F5B700]/40 transition-all">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#18A558] shrink-0" />
                <h3 className="font-heading font-bold text-sm text-white">{srv.name}</h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pl-6">{srv.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Location Options */}
      <div className="bg-[#0F172A] p-8 rounded-2xl border border-white/10 space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h2 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
            <MapPin className="w-6 h-6 text-emerald-400" />
            <span>Flexible Session Locations</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Physical repetition can take place at any of these pre-approved location settings:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {locationOptions.map((loc, idx) => (
            <div key={idx} className="bg-[#1E293B] p-5 rounded-xl border border-white/10 space-y-2">
              <span className="text-xs font-bold text-[#F5B700] uppercase tracking-wider font-mono">Location Option 0{idx + 1}</span>
              <h3 className="font-heading font-bold text-sm text-white">{loc.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{loc.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-[#1E293B] text-white p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-white/10 border-l-8 border-l-[#F5B700]">
        <div>
          <h2 className="text-xl font-heading font-bold text-[#F5B700]">Request a Physical Tutor for Your Learner</h2>
          <p className="text-xs text-slate-300 mt-1">Available across Douala, Yaoundé, and partner regional centers.</p>
        </div>
        <button
          onClick={() => navigate('/request-repetition')}
          className="bg-[#123B6D] hover:bg-[#123B6D]/80 text-white font-bold px-6 py-3.5 rounded-xl shadow-md transition-all text-sm flex items-center gap-2 shrink-0 border border-[#F5B700]/30"
        >
          <span>Start Physical Request</span>
          <ArrowRight className="w-4 h-4 text-[#F5B700]" />
        </button>
      </div>

    </div>
  );
};
