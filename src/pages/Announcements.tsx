import React, { useEffect, useState } from 'react';
import { Language, Announcement } from '../types';
import { getTranslation } from '../i18n/translations';
import { Megaphone, Calendar, AlertCircle } from 'lucide-react';

interface AnnouncementsProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const Announcements: React.FC<AnnouncementsProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/announcements')
      .then(res => res.json())
      .then(data => {
        setAnnouncements(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load announcements:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {t.nav.announcements}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
          {lang === 'en' ? 'Official Center Announcements' : 'Annonces Officielles du Centre'}
        </h1>
        <p className="text-slate-400 text-sm sm:text-base">
          Official administrative notices, schedule updates, and center term dates.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400 font-medium">Loading announcements...</div>
      ) : (
        <div className="space-y-6 max-w-4xl mx-auto">
          {announcements.map((ann) => (
            <div 
              key={ann.id}
              className={`bg-[#1E293B] rounded-2xl p-6 border shadow-xl space-y-3 relative ${
                ann.important ? 'border-amber-500/40 border-l-8 border-l-[#F5B700]' : 'border-white/10 border-l-8 border-l-[#123B6D]'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Megaphone className="w-4 h-4 text-[#F5B700]" />
                  <span className="font-bold text-white">INNOTECH REPETITION CENTER ADMIN</span>
                  {ann.important && (
                    <span className="bg-amber-950/80 text-amber-300 font-bold px-2 py-0.5 rounded text-[10px] flex items-center gap-1 border border-amber-500/40">
                      <AlertCircle className="w-3 h-3 text-amber-400" /> Important Notice
                    </span>
                  )}
                </div>
                <span className="text-slate-400 font-mono">{ann.date}</span>
              </div>

              <h2 className="text-lg font-heading font-bold text-white">
                {lang === 'en' ? ann.titleEn : ann.titleFr}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {lang === 'en' ? ann.contentEn : ann.contentFr}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
