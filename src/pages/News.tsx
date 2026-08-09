import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { BookOpen, Calendar, ArrowRight } from 'lucide-react';

interface NewsProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const News: React.FC<NewsProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);

  const articles = [
    {
      id: 1,
      titleEn: '5 Proven Methods to Improve High-School Math Retention',
      titleFr: '5 Méthodes Prouvées pour Améliorer la Rétention en Mathématiques',
      category: 'Pedagogy',
      date: '2026-08-02',
      excerptEn: 'Discover structured repetition techniques that help learners build problem-solving confidence and exam readiness.',
      excerptFr: 'Découvrez des techniques de répétition structurées qui aident les apprenants à développer leur confiance.'
    },
    {
      id: 2,
      titleEn: 'Digital Repetition Tools: Combining Offline Practice with Online Guidance',
      titleFr: 'Outils de Répétition Numérique : Associer Pratique Physique et Guidage en Ligne',
      category: 'Technology',
      date: '2026-07-20',
      excerptEn: 'How ITECHS REPCEN blends personalized tutor attention with structured session logs in our procedural workspace.',
      excerptFr: 'Comment ITECHS REPCEN associe l\'attention personnalisée du répétiteur et les fiches de suivi.'
    },
    {
      id: 3,
      titleEn: 'Preparing for Official Examinations in Secondary School',
      titleFr: 'Préparation aux Examens Officiels du Secondaire',
      category: 'Exam Strategy',
      date: '2026-07-05',
      excerptEn: 'Key revision schedules and time-allocation advice for candidates preparing for GCE and Baccalaureate examinations.',
      excerptFr: 'Conseils d\'organisation et plannings de révision pour les candidats aux examens officiels.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {t.nav.news}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
          {lang === 'en' ? 'Pedagogy & Educational Articles' : 'Articles Pédagogiques & Actualités'}
        </h1>
        <p className="text-slate-400 text-sm sm:text-base">
          Insights on private tutoring techniques, subject mastery, and effective revision strategies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((art) => (
          <div key={art.id} className="bg-[#1E293B] rounded-2xl border border-white/10 p-6 space-y-4 shadow-xl flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 font-bold px-2.5 py-0.5 rounded-full">
                  {art.category}
                </span>
                <span className="text-slate-400 font-mono flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {art.date}
                </span>
              </div>
              <h3 className="font-heading font-bold text-lg text-white">
                {lang === 'en' ? art.titleEn : art.titleFr}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {lang === 'en' ? art.excerptEn : art.excerptFr}
              </p>
            </div>
            <button className="text-xs font-bold text-[#F5B700] hover:text-amber-300 transition-colors inline-flex items-center gap-1">
              <span>Read Full Article</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
