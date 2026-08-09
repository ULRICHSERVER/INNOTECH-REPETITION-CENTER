import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { DollarSign, Award, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

interface EarningsProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const Earnings: React.FC<EarningsProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="bg-[#123B6D] text-white rounded-3xl p-8 sm:p-12 space-y-4 shadow-xl border-b-8 border-[#18A558]">
        <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold text-[#18A558]">
          <DollarSign className="w-4 h-4 text-[#18A558]" />
          <span>Tutor & Partner Earnings Model</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-heading">
          {t.nav.earnings}
        </h1>
        <p className="text-slate-200 text-sm sm:text-base max-w-3xl leading-relaxed">
          Transparent, reliable financial compensation for certified tutors and affiliate partners. Earn predictably by doing what you love: helping learners grow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-xl">
          <DollarSign className="w-8 h-8 text-emerald-400" />
          <h3 className="font-heading font-bold text-base text-white">Competitive Hourly Rates</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Tutors earn up to 75% of package revenue per student, with bonuses for exam class results and high parent satisfaction ratings.
          </p>
        </div>

        <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-xl">
          <ShieldCheck className="w-8 h-8 text-[#F5B700]" />
          <h3 className="font-heading font-bold text-base text-white">Guaranteed Center Payouts</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Never chase individual parents for tuition fees. All parent payments are collected by the center, guaranteeing prompt tutor disbursement on the 30th of each month.
          </p>
        </div>

        <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-xl">
          <Award className="w-8 h-8 text-[#F5B700]" />
          <h3 className="font-heading font-bold text-base text-white">Affiliate Referral Bonuses</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Earn 5,000 XAF for every family or student referred to the center upon active repetition contract signing.
          </p>
        </div>

      </div>

      <div className="bg-[#1E293B] rounded-2xl p-8 border border-white/10 shadow-2xl space-y-4">
        <h2 className="text-xl font-heading font-bold text-white">Become a Certified Tutor Today</h2>
        <p className="text-xs text-slate-300 leading-relaxed">
          Submit your teaching credentials, subject specialties, and availability to start receiving matched repetition requests.
        </p>
        <button
          onClick={() => navigate('/contact')}
          className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-xl transition-colors text-sm shadow-md inline-flex items-center gap-2 border border-emerald-500"
        >
          <span>Apply as Repetition Tutor</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
