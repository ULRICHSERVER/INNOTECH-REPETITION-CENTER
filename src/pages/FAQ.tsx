import React, { useState } from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { HelpCircle, ChevronDown, Search } from 'lucide-react';

interface FAQProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const FAQ: React.FC<FAQProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);
  const [searchTerm, setSearchTerm] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      qEn: 'Do students or learners have accounts to log into?',
      qFr: 'Les élèves ou apprenants ont-ils des comptes de connexion ?',
      aEn: 'No. In version 1.0.0, learners are records only under the parent’s profile. This eliminates password management issues for young students while keeping parents fully informed of every session.',
      aFr: 'Non. Dans la version 1.0.0, les apprenants sont uniquement des fiches sous le profil parent. Cela évite la gestion de mots de passe pour les jeunes élèves.'
    },
    {
      qEn: 'How are tutors selected and verified by the center?',
      qFr: 'Comment les répétiteurs sont-ils sélectionnés et vérifiés ?',
      aEn: 'All tutors undergo degree verification, background safety checks, pedagogical testing, and subject matter evaluations before assignment to any repetition request.',
      aFr: 'Tous les répétiteurs subissent une vérification de diplômes, des contrôles de sécurité, des tests pédagogiques et des évaluations par matière.'
    },
    {
      qEn: 'What is the difference between Physical and Online Repetition?',
      qFr: 'Quelle est la différence entre la Répétition Physique et en Ligne ?',
      aEn: 'Physical repetition takes place in person at your home with physical session notebooks. Online repetition uses interactive digital whiteboards and video guidance from anywhere.',
      aFr: 'La répétition physique a lieu en personne à votre domicile. La répétition en ligne utilise des tableaux numériques interactifs et du guidage vidéo.'
    },
    {
      qEn: 'How do parent payments and monthly invoices work?',
      qFr: 'Comment fonctionnent les paiements parents et la facturation mensuelle ?',
      aEn: 'Parents receive a digital invoice at the start of each month based on their chosen package. Payments can be completed online or at the center, with instant receipts.',
      aFr: 'Les parents reçoivent une facture numérique au début de chaque mois. Les paiements s\'effectuent en ligne ou au centre.'
    },
    {
      qEn: 'Can I request repetition for multiple children or subjects?',
      qFr: 'Puis-je demander des répétitions pour plusieurs enfants ou matières ?',
      aEn: 'Yes! Parents can create multiple learner records under a single parent account and request custom multi-subject packages.',
      aFr: 'Oui ! Les parents peuvent créer plusieurs fiches apprenants sous un seul compte parent et demander des forfaits multi-matières.'
    }
  ];

  const filteredFaqs = faqs.filter(f => 
    (lang === 'en' ? f.qEn : f.qFr).toLowerCase().includes(searchTerm.toLowerCase()) ||
    (lang === 'en' ? f.aEn : f.aFr).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-3">
        <span className="bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {t.nav.faq}
        </span>
        <h1 className="text-3xl font-extrabold font-heading text-white">
          {lang === 'en' ? 'Frequently Asked Questions' : 'Foire Aux Questions'}
        </h1>
        <p className="text-slate-400 text-sm">
          Everything you need to know about INNOTECH REPETITION CENTER private tutoring.
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={lang === 'en' ? 'Search questions...' : 'Rechercher une question...'}
          className="w-full pl-12 pr-4 py-3.5 bg-[#1E293B] rounded-2xl border border-white/10 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-hidden focus:border-[#F5B700] shadow-xl"
        />
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-4">
        {filteredFaqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              className="bg-[#1E293B] rounded-2xl border border-white/10 overflow-hidden shadow-xl transition-all"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full text-left p-5 flex items-center justify-between gap-4 font-heading font-bold text-white text-sm sm:text-base hover:bg-white/5"
              >
                <span className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#F5B700] shrink-0" />
                  {lang === 'en' ? faq.qEn : faq.qFr}
                </span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-[#F5B700]' : ''}`} />
              </button>

              {isOpen && (
                <div className="p-5 pt-0 text-xs sm:text-sm text-slate-300 border-t border-white/10 bg-slate-900/50 leading-relaxed">
                  {lang === 'en' ? faq.aEn : faq.aFr}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
