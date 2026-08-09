import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { Users, Building2, Handshake, ShieldCheck, ArrowRight } from 'lucide-react';

interface PartnershipProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const Partnership: React.FC<PartnershipProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="bg-[#123B6D] text-white rounded-3xl p-8 sm:p-12 space-y-4 shadow-xl border-b-8 border-[#F5B700]">
        <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold text-[#F5B700]">
          <Handshake className="w-4 h-4 text-[#F5B700]" />
          <span>Center Growth & Affiliation</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-heading">
          {t.nav.partnership}
        </h1>
        <p className="text-slate-200 text-sm sm:text-base max-w-3xl leading-relaxed">
          Collaborate with INNOTECH REPETITION CENTER. We partner with individual tutors, local repetition centers, schools, and educational organizations to expand private tutoring access.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#1E293B] p-8 rounded-2xl border border-white/10 space-y-4 shadow-xl">
          <Building2 className="w-10 h-10 text-[#F5B700]" />
          <h2 className="text-xl font-heading font-bold text-white">For Local Repetition Centers</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Digitize your tutoring center operations, manage parent billing, assign verified tutors, and track learner progress using our light procedural workspace.
          </p>
        </div>

        <div className="bg-[#1E293B] p-8 rounded-2xl border border-white/10 space-y-4 shadow-xl">
          <Users className="w-10 h-10 text-emerald-400" />
          <h2 className="text-xl font-heading font-bold text-white">For Freelance Tutors & Educators</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Join our network of certified repetition tutors. Access vetted learner requests, receive automated session logs, and guaranteed monthly payouts.
          </p>
        </div>
      </div>

      <div className="bg-[#1E293B] p-8 rounded-2xl border border-white/10 text-center space-y-4 shadow-xl">
        <h2 className="text-xl font-heading font-bold text-white">Interested in Partnering With Us?</h2>
        <p className="text-xs text-slate-300 max-w-xl mx-auto">
          Contact our partnership coordinator to discuss center affiliation or tutor certification programs.
        </p>
        <button
          onClick={() => navigate('/contact')}
          className="bg-[#123B6D] hover:bg-[#123B6D]/80 text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors shadow-md border border-[#F5B700]/30"
        >
          Contact Partnership Team
        </button>
      </div>
    </div>
  );
};
