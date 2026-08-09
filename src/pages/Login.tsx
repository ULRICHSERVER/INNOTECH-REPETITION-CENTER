import React, { useState } from 'react';
import { Language, UserRole } from '../types';
import { getTranslation } from '../i18n/translations';
import { BookOpen, UserCheck, Lock, ShieldCheck, ArrowRight, UserX } from 'lucide-react';

interface LoginProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const Login: React.FC<LoginProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);
  const [selectedRole, setSelectedRole] = useState<UserRole>('parent');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole === 'parent') navigate('/parent');
    else if (selectedRole === 'tutor') navigate('/tutor');
    else if (selectedRole === 'admin') navigate('/admin');
    else if (selectedRole === 'superadmin') navigate('/superadmin');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 space-y-8">
      
      {/* Brand Icon */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-[#123B6D] text-white rounded-2xl flex items-center justify-center mx-auto shadow-xl border-2 border-[#F5B700]">
          <BookOpen className="w-8 h-8 text-[#F5B700]" />
        </div>
        <h1 className="text-2xl font-extrabold font-heading text-white">
          {t.appName}
        </h1>
        <p className="text-xs text-emerald-400 font-bold uppercase tracking-widest">
          Portal Access Gateway
        </p>
      </div>

      {/* Mandatory Learner Policy Notice */}
      <div className="bg-amber-950/60 border border-amber-500/30 rounded-2xl p-4 text-xs text-amber-200 space-y-1">
        <div className="flex items-center gap-1.5 font-bold text-amber-400">
          <UserX className="w-4 h-4 text-amber-400" />
          <span>Learner Policy Notice (v1.0.0)</span>
        </div>
        <p className="text-[11px] leading-relaxed text-slate-300">
          Learners do NOT have login accounts. Learner records, attendance, and progress logs are managed directly by authorized parents and center tutors.
        </p>
      </div>

      {/* Role Selection Switcher */}
      <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-2xl space-y-6">
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-300 uppercase">Select Your Access Role</label>
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setSelectedRole('parent')}
              className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${
                selectedRole === 'parent' ? 'bg-[#18A558] text-white border-[#18A558] font-bold shadow-md' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-white"></span>
              {t.common.parent}
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole('tutor')}
              className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${
                selectedRole === 'tutor' ? 'bg-[#F5B700] text-[#111827] border-[#F5B700] font-bold shadow-md' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#111827]"></span>
              {t.common.tutor}
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole('admin')}
              className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${
                selectedRole === 'admin' ? 'bg-[#123B6D] text-white border-[#123B6D] font-bold shadow-md' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#F5B700]"></span>
              Center {t.common.admin}
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole('superadmin')}
              className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${
                selectedRole === 'superadmin' ? 'bg-purple-700 text-white border-purple-700 font-bold shadow-md' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-300"></span>
              {t.common.superadmin}
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Email or Username</label>
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={`e.g. ${selectedRole}@innotech-repetition.com`}
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:border-[#F5B700]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#123B6D] hover:bg-[#123B6D]/80 text-white font-bold py-3 rounded-xl transition-all text-xs shadow-lg flex items-center justify-center gap-2 border border-[#F5B700]/30"
          >
            <UserCheck className="w-4 h-4 text-[#F5B700]" />
            <span>Enter {selectedRole.toUpperCase()} Portal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-2 text-center text-xs">
          <button
            onClick={() => navigate('/request-repetition')}
            className="text-[#F5B700] font-bold hover:underline"
          >
            Need a new repetition program? Submit a request →
          </button>
        </div>
      </div>

    </div>
  );
};
