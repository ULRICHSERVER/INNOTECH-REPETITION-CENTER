import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { 
  BookOpen, 
  Users, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Laptop, 
  Home as HomeIcon,
  Clock,
  PhoneCall,
  DollarSign,
  FileText,
  Award,
  ChevronRight
} from 'lucide-react';

interface HomeProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const Home: React.FC<HomeProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);

  const steps = [
    { num: '1', title: t.howItWorks.step1Title, desc: t.howItWorks.step1Desc, icon: PhoneCall },
    { num: '2', title: t.howItWorks.step2Title, desc: t.howItWorks.step2Desc, icon: FileText },
    { num: '3', title: t.howItWorks.step3Title, desc: t.howItWorks.step3Desc, icon: Users },
    { num: '4', title: t.howItWorks.step4Title, desc: t.howItWorks.step4Desc, icon: HomeIcon },
    { num: '5', title: t.howItWorks.step5Title, desc: t.howItWorks.step5Desc, icon: Award },
    { num: '6', title: t.howItWorks.step6Title, desc: t.howItWorks.step6Desc, icon: Calendar },
    { num: '7', title: t.howItWorks.step7Title, desc: t.howItWorks.step7Desc, icon: Sparkles },
    { num: '8', title: t.howItWorks.step8Title, desc: t.howItWorks.step8Desc, icon: DollarSign },
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#123B6D] via-[#0d2a4f] to-[#111827] text-white pt-16 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#F5B700]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-12 w-80 h-80 bg-[#18A558]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-semibold text-[#F5B700]">
                <Sparkles className="w-4 h-4 text-[#F5B700]" />
                <span>{t.hero.welcomeBadge}</span>
              </div>

              {/* Main Heading */}
              <div className="space-y-2">
                <p className="text-sm font-bold uppercase tracking-widest text-emerald-400 font-heading">
                  {t.appName}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white leading-tight">
                  {t.hero.title}
                </h1>
              </div>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-body max-w-2xl">
                {t.hero.subtitle}
              </p>

              {/* Key Highlights Pill list */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs font-medium text-slate-300">
                <div className="flex items-center gap-2 bg-white/5 p-2 rounded-lg border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#18A558] shrink-0" />
                  <span>Certified Tutors</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 p-2 rounded-lg border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#18A558] shrink-0" />
                  <span>Parent Logs & Stats</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 p-2 rounded-lg border border-white/10 col-span-2 sm:col-span-1">
                  <CheckCircle2 className="w-4 h-4 text-[#F5B700] shrink-0" />
                  <span>No Student Login Needed</span>
                </div>
              </div>

              {/* Primary & Secondary Buttons as explicitly requested in Section 8 */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                {/* Primary Buttons */}
                <button
                  id="btn-hero-physical"
                  onClick={() => navigate('/physical-repetition')}
                  className="bg-[#123B6D] hover:bg-blue-900 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg border-2 border-[#F5B700] transition-all flex items-center gap-2 text-sm sm:text-base"
                >
                  <HomeIcon className="w-5 h-5 text-[#F5B700]" />
                  {t.hero.btnPhysical}
                </button>

                <button
                  id="btn-hero-online"
                  onClick={() => navigate('/online-repetition')}
                  className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg border border-emerald-500 transition-all flex items-center gap-2 text-sm sm:text-base"
                >
                  <Laptop className="w-5 h-5 text-emerald-200" />
                  {t.hero.btnOnline}
                </button>

                {/* Secondary Buttons */}
                <button
                  id="btn-hero-contact"
                  onClick={() => navigate('/contact')}
                  className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3.5 rounded-xl border border-white/30 transition-all text-sm"
                >
                  {t.hero.btnContact}
                </button>

                <button
                  id="btn-hero-request"
                  onClick={() => navigate('/request-repetition')}
                  className="bg-[#F5B700] hover:bg-amber-500 text-[#111827] font-bold px-5 py-3.5 rounded-xl shadow-md transition-all flex items-center gap-1.5 text-sm"
                >
                  {t.hero.btnRequest}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Hero Visual Card / Quick Overview */}
            <div className="lg:col-span-5">
              <div className="bg-[#1E293B] text-slate-100 rounded-2xl shadow-2xl p-6 sm:p-8 border border-[#F5B700]/40 space-y-6">
                
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#123B6D] text-[#F5B700] flex items-center justify-center font-bold border border-[#F5B700]/30">
                      <BookOpen className="w-5 h-5 text-[#F5B700]" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-base text-white">ITECHS REPCEN</h3>
                      <p className="text-xs text-slate-400">Center Overview v1.0.0</p>
                    </div>
                  </div>
                  <span className="bg-[#18A558]/20 text-emerald-400 font-bold text-xs px-2.5 py-1 rounded-full border border-[#18A558]/40">
                    Active Center
                  </span>
                </div>

                <div className="space-y-3 text-xs text-slate-300">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
                    <span className="font-semibold text-slate-300">Central Architecture</span>
                    <span className="font-mono bg-[#123B6D] text-[#F5B700] px-2 py-0.5 rounded font-bold">Simple Procedural</span>
                  </div>

                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
                    <span className="font-semibold text-slate-300">Learner Policy</span>
                    <span className="text-[#F5B700] font-bold">Records Only (No Login)</span>
                  </div>

                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
                    <span className="font-semibold text-slate-300">Available Portals</span>
                    <span className="text-emerald-400 font-bold">Parent / Tutor / Admin</span>
                  </div>
                </div>

                <div className="bg-[#123B6D]/60 text-white p-4 rounded-xl text-xs space-y-2 border border-[#123B6D]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#F5B700] uppercase tracking-wider">Fast Repetition Request</span>
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  </div>
                  <p className="text-slate-200">
                    Submit your learner details and preferred subjects in 2 minutes. We match certified tutors immediately.
                  </p>
                  <button
                    onClick={() => navigate('/request-repetition')}
                    className="w-full mt-2 bg-[#F5B700] hover:bg-amber-400 text-[#111827] font-bold py-2 rounded-lg text-center transition-colors shadow-md"
                  >
                    Start Request Wizard →
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHAT WE OFFER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
            {t.offer.title}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            {t.offer.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: PHYSICAL REPETITION */}
          <div className="bg-[#1E293B] rounded-2xl shadow-xl hover:shadow-2xl transition-all border border-white/10 p-8 space-y-5 flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-[#123B6D]"></div>
            
            <div className="space-y-4">
              <div className="w-14 h-14 bg-[#123B6D] rounded-2xl flex items-center justify-center text-[#F5B700] group-hover:bg-[#F5B700] group-hover:text-[#111827] transition-colors border border-[#F5B700]/30">
                <HomeIcon className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-white">
                {t.offer.card1Title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {t.offer.card1Desc}
              </p>

              <ul className="space-y-2 text-xs text-slate-300 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#18A558]" /> In-person home repetition with background-checked tutors
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#18A558]" /> Signed physical session logs & parent verification
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#18A558]" /> Ideal for exam preparation (GCE O/A Levels, BEPC, Probatoire, BAC)
                </li>
              </ul>
            </div>

            <button
              onClick={() => navigate('/physical-repetition')}
              className="mt-4 inline-flex items-center gap-2 text-[#F5B700] font-bold text-sm hover:text-white transition-colors"
            >
              <span>{t.offer.learnMore}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: ONLINE REPETITION */}
          <div className="bg-[#1E293B] rounded-2xl shadow-xl hover:shadow-2xl transition-all border border-white/10 p-8 space-y-5 flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-[#18A558]"></div>

            <div className="space-y-4">
              <div className="w-14 h-14 bg-[#18A558]/20 rounded-2xl flex items-center justify-center text-emerald-400 group-hover:bg-[#18A558] group-hover:text-white transition-colors border border-emerald-500/30">
                <Laptop className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-white">
                {t.offer.card2Title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {t.offer.card2Desc}
              </p>

              <ul className="space-y-2 text-xs text-slate-300 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#18A558]" /> Interactive digital whiteboards & live exercise solving
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#18A558]" /> Flexible time slots from home or travel
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#18A558]" /> Recorded session summaries and downloadable worksheets
                </li>
              </ul>
            </div>

            <button
              onClick={() => navigate('/online-repetition')}
              className="mt-4 inline-flex items-center gap-2 text-emerald-400 font-bold text-sm hover:text-white transition-colors"
            >
              <span>{t.offer.learnMore}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS SECTION (8 STEPS) */}
      <section className="bg-[#0F172A] py-16 px-4 sm:px-6 lg:px-8 border-y border-white/10">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Simple 8-Step Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              {t.howItWorks.title}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              {t.howItWorks.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div 
                  key={step.num}
                  className="bg-[#1E293B] rounded-2xl p-6 shadow-md border border-white/10 hover:border-[#F5B700]/40 transition-all space-y-3 relative group"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-full bg-[#123B6D] text-[#F5B700] font-heading font-extrabold text-sm flex items-center justify-center border border-[#F5B700]/30">
                      {step.num}
                    </span>
                    <Icon className="w-5 h-5 text-slate-400 group-hover:text-[#18A558] transition-colors" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-white pt-1">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Request Button Banner */}
          <div className="bg-[#123B6D] rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-white/10">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-xl font-heading font-bold text-[#F5B700]">
                Ready to find the ideal repetition tutor?
              </h3>
              <p className="text-sm text-slate-200">
                It takes under 3 minutes to submit a learner request. Our center coordinators review requests daily.
              </p>
            </div>
            <button
              onClick={() => navigate('/request-repetition')}
              className="bg-[#18A558] hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all text-sm whitespace-nowrap flex items-center gap-2 border border-emerald-500 shrink-0"
            >
              <span>Submit Learner Request</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* RECENT ANNOUNCEMENTS & NEWS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 className="text-2xl font-bold font-heading text-white">
              Center Announcements & Articles
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Official notices from INNOTECH REPETITION CENTER administration.
            </p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => navigate('/announcements')}
              className="text-xs font-bold text-slate-200 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
            >
              View All Notices
            </button>
            <button
              onClick={() => navigate('/news')}
              className="text-xs font-bold text-emerald-400 bg-[#18A558]/10 hover:bg-[#18A558]/20 px-3 py-1.5 rounded-lg border border-[#18A558]/30"
            >
              View Articles
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-md">
            <div className="flex items-center justify-between text-xs">
              <span className="bg-amber-500/20 text-amber-300 font-bold px-2.5 py-0.5 rounded-full border border-amber-500/30">
                Important Announcement
              </span>
              <span className="text-slate-400 font-mono">2026-08-01</span>
            </div>
            <h3 className="font-heading font-bold text-lg text-white">
              {lang === 'en' ? 'Start of Term 1 Intensive Tutoring Programs' : 'Début des Programmes d\'Accompagnement Intensif Trimestre 1'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {lang === 'en' 
                ? 'Registration is now open for in-person home repetitions and digital small group sessions across Douala and Yaoundé.' 
                : 'Les inscriptions sont ouvertes pour les répétitions à domicile et en ligne.'}
            </p>
          </div>

          <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-3 shadow-md">
            <div className="flex items-center justify-between text-xs">
              <span className="bg-blue-500/20 text-blue-300 font-bold px-2.5 py-0.5 rounded-full border border-blue-500/30">
                Pedagogy & STEM
              </span>
              <span className="text-slate-400 font-mono">2026-08-02</span>
            </div>
            <h3 className="font-heading font-bold text-lg text-white">
              {lang === 'en' ? '5 Proven Methods to Improve High-School Math Retention' : '5 Méthodes Prouvées pour Améliorer la Rétention en Mathématiques'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {lang === 'en'
                ? 'Discover structured repetition techniques that help learners build problem-solving confidence.'
                : 'Découvrez des techniques de répétition structurées qui aident les apprenants à développer leur confiance.'}
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
