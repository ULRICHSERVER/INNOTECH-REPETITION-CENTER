import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { BookOpen, ShieldCheck, Cpu, Users, Layers, Award, CheckCircle2 } from 'lucide-react';

interface AboutProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const About: React.FC<AboutProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header Banner */}
      <div className="bg-[#123B6D] text-white rounded-3xl p-8 sm:p-12 space-y-4 shadow-xl border-b-8 border-[#F5B700]">
        <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold text-[#F5B700]">
          <BookOpen className="w-4 h-4 text-[#F5B700]" />
          <span>INNOTECH REPETITION CENTER 1.0.0</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-heading">
          {lang === 'en' ? 'About Our Repetition Center' : 'À Propos du Centre de Répétition'}
        </h1>
        <p className="text-slate-200 text-sm sm:text-base max-w-3xl leading-relaxed">
          {t.slogan} — We are a specialized private tutoring and repetition management platform designed for families, freelance tutors, and structured tutoring organizations.
        </p>
      </div>

      {/* Core Philosophy Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        <div className="bg-[#1E293B] rounded-2xl p-8 border border-white/10 space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-xl bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 flex items-center justify-center font-bold">
            <Award className="w-6 h-6 text-[#F5B700]" />
          </div>
          <h2 className="text-xl font-heading font-bold text-white">
            {lang === 'en' ? 'Not a Traditional School Management System' : 'Pas un Système de Gestion Scolaire Classique'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Unlike heavy institutional school software, INNOTECH REPETITION CENTER focuses exclusively on private repetition workflows, home tutoring, individual subject coaching, and transparent parent oversight.
          </p>
          <ul className="space-y-2 text-xs text-slate-200 font-medium pt-2">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Learners are records only (No student accounts or login complexity)
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Central Focus: Parent, Certified Tutor, Session Logs & Payments
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Real-time topic coverage & homework verification
            </li>
          </ul>
        </div>

        {/* Why Simple Procedural Architecture / No MVC Rule */}
        <div className="bg-[#0F172A] text-white rounded-2xl p-8 border border-white/10 space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-xl bg-[#F5B700]/20 text-[#F5B700] border border-[#F5B700]/40 flex items-center justify-center font-bold">
            <Cpu className="w-6 h-6 text-[#F5B700]" />
          </div>
          <h2 className="text-xl font-heading font-bold text-[#F5B700]">
            {lang === 'en' ? 'Simple Procedural Architecture (No MVC)' : 'Architecture Procédurale Simple (Sans MVC)'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            We explicitly avoid unnecessary MVC frameworks, bloated controllers, or heavy dependency containers. We use clean, modular procedural scripts, direct PDO prepared statements, and lightweight components.
          </p>

          <div className="bg-slate-900 p-4 rounded-xl border border-white/10 text-xs font-mono text-emerald-400 space-y-1">
            <p className="text-slate-400">// Central Relationship Model:</p>
            <p>CENTER → PARENT / TUTOR → LEARNER RECORD → REPETITION → SCHEDULE → SESSION → ATTENDANCE → FINANCE → COMMUNICATION → REPORTING</p>
          </div>
        </div>

      </div>

      {/* Target Audience Cards */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-heading text-white text-center">
          Who Is This Platform Built For?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-xl">
            <Users className="w-8 h-8 text-[#F5B700]" />
            <h3 className="font-heading font-bold text-base text-white">Families & Parents</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Track your child’s repetition sessions, review tutor session notes, verify attendance, and pay monthly fees with complete peace of mind.
            </p>
          </div>

          <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-xl">
            <Award className="w-8 h-8 text-emerald-400" />
            <h3 className="font-heading font-bold text-base text-white">Certified Freelance Tutors</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Manage assigned students, record topics covered after each session, submit hours, and receive prompt monthly payouts.
            </p>
          </div>

          <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-xl">
            <Layers className="w-8 h-8 text-sky-400" />
            <h3 className="font-heading font-bold text-base text-white">Tutoring Organizations</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Scale private tutoring operations, match certified tutors to learner requests, track center revenues, and automate invoices.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
