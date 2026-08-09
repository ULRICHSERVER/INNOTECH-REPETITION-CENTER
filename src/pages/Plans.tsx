import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { CheckCircle2, ArrowRight, Award, ShieldCheck, Sparkles } from 'lucide-react';

interface PlansProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const Plans: React.FC<PlansProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);

  const packages = [
    {
      name: 'Standard Academic Support',
      nameFr: 'Accompagnement Scolaire Standard',
      hours: '4 Hours / Week (16 hrs/mo)',
      price: '45,000 XAF',
      priceUSD: '~ $75 / month',
      popular: false,
      features: [
        'Physical In-Person Home Sessions',
        '2 Core Subjects (e.g. Math & Physics)',
        'Signed Parent Attendance Notebook',
        'Monthly Digital Invoice & Receipts',
        'Verified Center Tutor Assignment'
      ]
    },
    {
      name: 'Exam Preparation Intensive',
      nameFr: 'Préparation Intensive aux Examens',
      hours: '6 Hours / Week (24 hrs/mo)',
      price: '65,000 XAF',
      priceUSD: '~ $105 / month',
      popular: true,
      features: [
        'Physical or Online Hybrid Sessions',
        '3 Key Exam Subjects + Past Papers',
        'Weekly Practice Tests & Corrections',
        'Detailed Progress Reports for Parents',
        'Priority Certified Senior Tutor'
      ]
    },
    {
      name: 'STEM Specialization Package',
      nameFr: 'Forfait Spécialisation STEM',
      hours: '8 Hours / Week (32 hrs/mo)',
      price: '85,000 XAF',
      priceUSD: '~ $140 / month',
      popular: false,
      features: [
        'Advanced Math, Physics, Chemistry & Biology',
        'Customized Speed Drills & Formula Sheets',
        '1-on-1 Dedicated Specialist Tutor',
        'Direct Center Coordinator Contact',
        'Full Session Logs & Homework Review'
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {t.nav.plans}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
          {lang === 'en' ? 'Transparent Repetition Packages' : 'Forfaits de Répétition Transparents'}
        </h1>
        <p className="text-slate-400 text-sm sm:text-base">
          No hidden fees. Simple monthly billing with verified session tracking and progress reporting.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {packages.map((pkg, idx) => (
          <div 
            key={idx}
            className={`bg-[#1E293B] rounded-3xl p-8 border-2 flex flex-col justify-between shadow-2xl relative ${
              pkg.popular ? 'border-[#F5B700] ring-4 ring-[#F5B700]/20' : 'border-white/10'
            }`}
          >
            {pkg.popular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#F5B700] text-[#111827] font-extrabold text-xs px-4 py-1 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Most Requested
              </span>
            )}

            <div className="space-y-6">
              <div>
                <h3 className="font-heading font-extrabold text-xl text-white">
                  {lang === 'en' ? pkg.name : pkg.nameFr}
                </h3>
                <p className="text-xs text-amber-400 font-semibold mt-1">{pkg.hours}</p>
              </div>

              <div className="bg-slate-900/60 p-4 rounded-2xl border border-white/10">
                <p className="text-3xl font-extrabold font-heading text-[#F5B700]">
                  {pkg.price}
                </p>
                <p className="text-xs text-slate-400 font-medium">{pkg.priceUSD}</p>
              </div>

              <ul className="space-y-3 text-xs text-slate-300">
                {pkg.features.map((feat, fidx) => (
                  <li key={fidx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => navigate('/request-repetition')}
              className={`w-full mt-8 py-3.5 rounded-xl font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 ${
                pkg.popular
                  ? 'bg-[#18A558] hover:bg-emerald-700 text-white border border-emerald-500'
                  : 'bg-[#123B6D] hover:bg-[#123B6D]/80 text-white border border-[#F5B700]/30'
              }`}
            >
              <span>Select Package</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
