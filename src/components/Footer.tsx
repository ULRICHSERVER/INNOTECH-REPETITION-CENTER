import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { BookOpen, ShieldCheck, Mail, Phone, MapPin, Award } from 'lucide-react';

interface FooterProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);

  return (
    <footer className="bg-[#0F172A] text-slate-300 pt-12 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
              <div className="w-10 h-10 bg-[#123B6D] rounded-lg flex items-center justify-center text-white border border-[#F5B700]">
                <BookOpen className="w-6 h-6 text-[#F5B700]" />
              </div>
              <div>
                <span className="font-heading font-extrabold text-lg text-white tracking-tight">
                  INNOTECH
                </span>
                <span className="ml-1 bg-[#18A558] text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">
                  REPCEN
                </span>
              </div>
            </div>
            
            <p className="text-xs text-amber-400 font-semibold italic">
              "{t.slogan}"
            </p>

            <p className="text-xs text-slate-400 leading-relaxed">
              {t.tagline}. Private tutoring management platform for families, individual tutors, and structured centers.
            </p>

            <div className="inline-flex items-center gap-1.5 bg-slate-800/80 text-emerald-400 text-xs px-3 py-1.5 rounded-full border border-slate-700">
              <ShieldCheck className="w-4 h-4 text-[#18A558]" />
              Learners are records only. No student logins.
            </div>
          </div>

          {/* Public Services Links */}
          <div className="space-y-3">
            <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider text-[#F5B700]">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigate('/physical-repetition')} className="hover:text-white transition-colors">
                  • {t.nav.physicalRepetition}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/online-repetition')} className="hover:text-white transition-colors">
                  • {t.nav.onlineRepetition}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/plans')} className="hover:text-white transition-colors">
                  • {t.nav.plans}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/partnership')} className="hover:text-white transition-colors">
                  • {t.nav.partnership}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/earnings')} className="hover:text-white transition-colors">
                  • {t.nav.earnings}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/request-repetition')} className="hover:text-[#F5B700] text-emerald-400 font-semibold transition-colors flex items-center gap-1">
                  • {t.nav.requestRepetition} <Award className="w-3 h-3 text-[#F5B700]" />
                </button>
              </li>
            </ul>
          </div>

          {/* Portals Access */}
          <div className="space-y-3">
            <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider text-[#F5B700]">
              {t.footer.portals}
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigate('/parent')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#18A558]"></span>
                  {t.common.parent} Portal
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/tutor')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5B700]"></span>
                  {t.common.tutor} Portal
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/admin')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#123B6D]"></span>
                  Center {t.common.admin}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/superadmin')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                  {t.common.superadmin}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider text-[#F5B700]">
              {t.footer.contactInfo}
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F5B700] shrink-0 mt-0.5" />
                <span>Innotech Building, Tech Quarter, Douala / Yaoundé</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#18A558] shrink-0" />
                <span>+237 670 000 111 / +237 690 000 222</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>contact@innotech-repetition.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 INNOTECH REPETITION CENTER (ITECHS REPCEN). {t.footer.rights}</p>
          <div className="flex items-center space-x-4">
            <button onClick={() => navigate('/about')} className="hover:text-slate-300 transition-colors">
              About Architecture
            </button>
            <span>•</span>
            <button onClick={() => navigate('/faq')} className="hover:text-slate-300 transition-colors">
              FAQ
            </button>
            <span>•</span>
            <span className="bg-slate-800 text-slate-400 px-2 py-0.5 rounded text-[10px] font-mono border border-slate-700">
              v1.0.0
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
