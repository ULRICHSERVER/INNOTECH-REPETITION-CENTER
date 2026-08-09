import React, { useState, useMemo } from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { ServiceFilter, ServiceFilterState } from '../components/ServiceFilter';
import { 
  Home as HomeIcon, 
  Laptop, 
  CheckCircle2, 
  ArrowRight, 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  DollarSign, 
  Sparkles,
  HelpCircle,
  PhoneCall,
  MessageSquare,
  BookOpen,
  Award,
  Layers
} from 'lucide-react';

interface ServicesProps {
  navigate: (path: string) => void;
  lang: Language;
}

export interface ServiceItem {
  id: string;
  nameEn: string;
  nameFr: string;
  descriptionEn: string;
  descriptionFr: string;
  category: 'primary_anglophone' | 'primary_francophone' | 'secondary_anglophone' | 'secondary_francophone' | 'university' | 'workers';
  categoryLabelEn: string;
  categoryLabelFr: string;
  deliveryMode: 'Physical' | 'Online' | 'Hybrid';
  type: 'Individual' | 'Family' | 'Small-Group' | 'Exam-Prep' | 'Holiday' | 'Remedial' | 'IT-Language' | 'Intensive';
  subject: string;
  level: string;
  duration: string;
  priceXaf: number;
  packageType: 'Monthly' | 'Hourly' | 'Term';
  availability: 'Immediate' | 'Next Week' | 'Custom Schedule';
  locationOptions: string[];
  status: 'Active' | 'Popular' | 'Featured';
  featured: boolean;
  requirements: string;
}

export const initialServicesData: ServiceItem[] = [
  {
    id: 'SRV-001',
    nameEn: 'Primary School Home Repetition (Class 1-6 & SIL-CM2)',
    nameFr: 'Répétition à Domicile Primaire (SIL à CM2 / Class 1-6)',
    descriptionEn: 'Daily or tri-weekly home tutoring focusing on reading fluency, foundational arithmetic, homework completion, and general academic support.',
    descriptionFr: 'Accompagnement quotidien ou tri-hebdomadaire axé sur la lecture, le calcul de base, les devoirs et l\'éveil académique.',
    category: 'primary_anglophone',
    categoryLabelEn: 'Primary Students (Anglophone & Francophone)',
    categoryLabelFr: 'Élèves du Primaire (Anglophone & Francophone)',
    deliveryMode: 'Physical',
    type: 'Individual',
    subject: 'General Academic Support & Literacy',
    level: 'Class 1 to Class 6 / SIL à CM2',
    duration: '2 Hours / Session (3x Weekly)',
    priceXaf: 35000,
    packageType: 'Monthly',
    availability: 'Immediate',
    locationOptions: ['Learner Home', 'Center', 'Parent Requested'],
    status: 'Featured',
    featured: true,
    requirements: 'Primary school textbooks and exercise notebook.'
  },
  {
    id: 'SRV-002',
    nameEn: 'Secondary STEM Mastery (Math, Physics, Chemistry)',
    nameFr: 'Excellence STEM Secondaire (Maths, PC, Biologie)',
    descriptionEn: 'Intensive problem-solving, formula applications, and exam preparation for Form 3 to Upper Sixth / 4ème à Terminale.',
    descriptionFr: 'Résolution intensive d\'exercices, maîtrise des formules et préparation BEPC, Probatoire, BAC & GCE O/A Levels.',
    category: 'secondary_anglophone',
    categoryLabelEn: 'Secondary STEM (GCE / BAC Track)',
    categoryLabelFr: 'Secondaire Scientifique (Filières Scientifiques)',
    deliveryMode: 'Physical',
    type: 'Exam-Prep',
    subject: 'Mathematics, Physics & Chemistry',
    level: 'Form 3-Upper 6th / 4ème à Terminale',
    duration: '2.5 Hours / Session (3x Weekly)',
    priceXaf: 45000,
    packageType: 'Monthly',
    availability: 'Immediate',
    locationOptions: ['Learner Home', 'Tutor Location', 'Center', 'Agreed Public Location'],
    status: 'Popular',
    featured: true,
    requirements: 'Scientific calculator, syllabus past questions.'
  },
  {
    id: 'SRV-003',
    nameEn: 'Interactive Live Digital Repetition Room',
    nameFr: 'Répétition Numérique en Ligne avec Tableau Interactif',
    descriptionEn: 'Flexible digital tutoring with real-time digital whiteboards, screen sharing, downloadable session PDF summaries, and online attendance.',
    descriptionFr: 'Répétition en ligne dynamique avec partage d\'écran, tableau blanc, fiches d\'exercices PDF et suivi d\'assiduité.',
    category: 'secondary_anglophone',
    categoryLabelEn: 'Digital Online Tutoring',
    categoryLabelFr: 'Accompagnement Virtuel en Ligne',
    deliveryMode: 'Online',
    type: 'Small-Group',
    subject: 'Mathematics, Sciences, Languages',
    level: 'Form 1-Upper 6th / 6ème à Terminale',
    duration: '1.5 Hours / Session (2x or 3x Weekly)',
    priceXaf: 28000,
    packageType: 'Monthly',
    availability: 'Immediate',
    locationOptions: ['Online Virtual Room (Session Link)', 'Parent Portal App'],
    status: 'Featured',
    featured: true,
    requirements: 'Smartphone or computer with internet connection.'
  },
  {
    id: 'SRV-004',
    nameEn: 'Bilingual Language Course & Adult Education',
    nameFr: 'Cours d\'Anglais & Français Professionnel pour Adultes',
    descriptionEn: 'Tailored French/English grammar, conversation practice, business writing, and certification prep (IELTS, TEF, TCF).',
    descriptionFr: 'Perfectionnement bilingue (Anglais/Français), rédaction professionnelle et préparation aux tests certifiants.',
    category: 'workers',
    categoryLabelEn: 'Workers & Professional Training',
    categoryLabelFr: 'Travailleurs & Formation Continue',
    deliveryMode: 'Hybrid',
    type: 'IT-Language',
    subject: 'English & French Languages',
    level: 'Beginner to Advanced / Adult Professional',
    duration: '2 Hours / Session (Flexible Schedule)',
    priceXaf: 50000,
    packageType: 'Monthly',
    availability: 'Immediate',
    locationOptions: ['Learner Home', 'Office', 'Online Virtual Room', 'Center'],
    status: 'Active',
    featured: false,
    requirements: 'Audio headset for online practice or printed module.'
  },
  {
    id: 'SRV-005',
    nameEn: 'University & Professional Competitive Exam Coaching',
    nameFr: 'Coaching Concours Grandes Écoles & Niveau Universitaire',
    descriptionEn: 'Rigorous preparatory coaching for Polytechnique, ENAM, FMSB, ENS, IDE, and University Levels 1-3.',
    descriptionFr: 'Préparation aux concours d\'entrée aux Grandes Écoles (Polytech, ENAM, FMSB, ENS) et niveau Licence/Master.',
    category: 'university',
    categoryLabelEn: 'University & Competitive Exams',
    categoryLabelFr: 'Université & Concours Administratifs/Grandes Écoles',
    deliveryMode: 'Physical',
    type: 'Intensive',
    subject: 'Advanced Mathematics, Logic, General Knowledge',
    level: 'University L1-L3 / Master / Candidates',
    duration: '3 Hours / Session (Weekend or Evening)',
    priceXaf: 60000,
    packageType: 'Monthly',
    availability: 'Next Week',
    locationOptions: ['Center', 'Agreed Custom Location', 'Online Room'],
    status: 'Popular',
    featured: true,
    requirements: 'Previous competitive exam past papers.'
  },
  {
    id: 'SRV-006',
    nameEn: 'Holiday & Remedial Revision Bootcamp',
    nameFr: 'Stage de Vacances & Remise à Niveau Intensive',
    descriptionEn: 'Structured holiday program to bridge academic gaps, revise preceding terms, and build a strong foundation for the upcoming academic year.',
    descriptionFr: 'Programme spécial de vacances pour combler les lacunes et aborder l\'année scolaire suivante avec sérénité.',
    category: 'secondary_anglophone',
    categoryLabelEn: 'Holiday & Remedial Programs',
    categoryLabelFr: 'Stages de Vacances & Rattrapage',
    deliveryMode: 'Physical',
    type: 'Holiday',
    subject: 'All Core Subjects',
    level: 'Primary to Secondary',
    duration: '4 Weeks Intensive Program',
    priceXaf: 40000,
    packageType: 'Term',
    availability: 'Custom Schedule',
    locationOptions: ['Learner Home', 'Center'],
    status: 'Active',
    featured: false,
    requirements: 'Previous school term report card for gap analysis.'
  }
];

export const Services: React.FC<ServicesProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);

  const [filterState, setFilterState] = useState<ServiceFilterState>({
    category: 'All',
    subject: 'All',
    deliveryMode: 'All',
    searchQuery: '',
    maxPrice: 100000,
  });

  const [askingQuestionService, setAskingQuestionService] = useState<ServiceItem | null>(null);
  const [questionText, setQuestionText] = useState('');
  const [questionSubmitted, setQuestionSubmitted] = useState(false);

  // Extract unique subjects for subject filter
  const availableSubjects = useMemo(() => {
    const subjectsSet = new Set<string>();
    initialServicesData.forEach(item => {
      if (item.subject) {
        subjectsSet.add(item.subject);
      }
    });
    return Array.from(subjectsSet);
  }, []);

  const filteredServices = useMemo(() => {
    return initialServicesData.filter(service => {
      // Filter by Delivery Mode (Physical, Online, Hybrid, All)
      const matchesMode = 
        filterState.deliveryMode === 'All' || 
        service.deliveryMode === filterState.deliveryMode || 
        (filterState.deliveryMode === 'Hybrid' && service.deliveryMode === 'Hybrid');

      // Filter by Category
      const matchesCategory = 
        filterState.category === 'All' || 
        service.category === filterState.category;

      // Filter by Subject
      const matchesSubject = 
        filterState.subject === 'All' || 
        service.subject === filterState.subject;

      // Filter by Keyword Search Query
      const query = filterState.searchQuery.toLowerCase().trim();
      const matchesSearch = query === '' || 
        service.nameEn.toLowerCase().includes(query) ||
        service.nameFr.toLowerCase().includes(query) ||
        service.subject.toLowerCase().includes(query) ||
        service.level.toLowerCase().includes(query) ||
        service.type.toLowerCase().includes(query) ||
        service.descriptionEn.toLowerCase().includes(query) ||
        service.descriptionFr.toLowerCase().includes(query);

      // Filter by Max Price
      const matchesPrice = service.priceXaf <= filterState.maxPrice;

      return matchesMode && matchesCategory && matchesSubject && matchesSearch && matchesPrice;
    });
  }, [filterState]);

  const handleResetFilters = () => {
    setFilterState({
      category: 'All',
      subject: 'All',
      deliveryMode: 'All',
      searchQuery: '',
      maxPrice: 100000,
    });
  };

  const handleSendQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    setQuestionSubmitted(true);
    setTimeout(() => {
      setQuestionSubmitted(false);
      setAskingQuestionService(null);
      setQuestionText('');
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header Banner */}
      <div className="bg-[#123B6D] text-white rounded-3xl p-8 sm:p-12 space-y-4 shadow-2xl border-b-8 border-[#F5B700] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F5B700]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#F5B700] border border-[#F5B700]/30">
          <Sparkles className="w-4 h-4 text-[#F5B700]" />
          <span>Dynamic Service Discovery & Tutoring Catalog</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white">
          {lang === 'en' ? 'Our Tutoring & Repetition Services' : 'Nos Services de Répétition & Accompagnement'}
        </h1>
        <p className="text-slate-200 text-sm sm:text-base max-w-3xl leading-relaxed">
          Explore certified individual, family, small-group, and exam preparation programs across Cameroon. Select physical in-person home tutoring or flexible digital online sessions.
        </p>
      </div>

      {/* Top Experience Quick Route Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div 
          onClick={() => navigate('/physical-repetition')}
          className="bg-[#1E293B] rounded-2xl p-6 border-2 border-[#123B6D] hover:border-[#F5B700] shadow-xl space-y-4 cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#123B6D] text-[#F5B700] flex items-center justify-center font-bold border border-[#F5B700]/30">
                <HomeIcon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-heading font-extrabold text-white group-hover:text-[#F5B700] transition-colors">
                  {t.nav.physicalRepetition}
                </h2>
                <span className="text-xs text-slate-400">In-Person Home & Center Tutoring</span>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-[#F5B700] group-hover:translate-x-1 transition-transform" />
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Personalized in-person home tutoring with background-checked tutors, signed physical session logbooks, and verified safety.
          </p>
        </div>

        <div 
          onClick={() => navigate('/online-repetition')}
          className="bg-[#1E293B] rounded-2xl p-6 border-2 border-[#18A558]/50 hover:border-[#18A558] shadow-xl space-y-4 cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#18A558]/20 text-emerald-400 flex items-center justify-center font-bold border border-[#18A558]/30">
                <Laptop className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-heading font-extrabold text-white group-hover:text-emerald-400 transition-colors">
                  {t.nav.onlineRepetition}
                </h2>
                <span className="text-xs text-slate-400">Interactive Digital Virtual Rooms</span>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-emerald-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Live interactive digital whiteboards, screen sharing, downloadable PDF keys, and transparent parent session summaries.
          </p>
        </div>
      </div>

      {/* DYNAMIC SERVICE FILTER COMPONENT */}
      <ServiceFilter 
        filterState={filterState}
        setFilterState={setFilterState}
        availableSubjects={availableSubjects}
        totalResults={filteredServices.length}
        totalServicesCount={initialServicesData.length}
        lang={lang}
        onReset={handleResetFilters}
      />

      {/* CATALOG GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredServices.map((service) => (
          <div 
            key={service.id}
            className="bg-[#1E293B] rounded-2xl border border-white/10 p-6 space-y-5 flex flex-col justify-between shadow-xl hover:border-[#F5B700]/50 transition-all group"
          >
            <div className="space-y-4">
              
              {/* Badges */}
              <div className="flex items-center justify-between text-xs">
                <span className={`px-2.5 py-1 rounded-full font-bold border ${
                  service.deliveryMode === 'Physical' 
                    ? 'bg-blue-950/80 text-blue-300 border-blue-500/40'
                    : 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                }`}>
                  {service.deliveryMode === 'Physical' ? '🏠 Physical Home/Center' : '💻 Online Digital'}
                </span>

                <span className="bg-[#F5B700]/10 text-[#F5B700] px-2.5 py-0.5 rounded-full font-bold text-[11px] border border-[#F5B700]/30">
                  {service.type}
                </span>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="font-heading font-extrabold text-lg text-white group-hover:text-[#F5B700] transition-colors">
                  {lang === 'en' ? service.nameEn : service.nameFr}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {lang === 'en' ? service.descriptionEn : service.descriptionFr}
                </p>
              </div>

              {/* Service Details Pills */}
              <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-white/10 font-medium">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#F5B700] shrink-0" />
                  <span><strong>Subject:</strong> {service.subject}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span><strong>Level:</strong> {service.level}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-sky-400 shrink-0" />
                  <span><strong>Schedule:</strong> {service.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
                  <span><strong>Locations:</strong> {service.locationOptions.join(', ')}</span>
                </div>
              </div>

              {/* Price Tag */}
              <div className="p-3 bg-slate-900/80 rounded-xl border border-white/10 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">Rate / Package:</span>
                <span className="font-heading font-extrabold text-base text-[#F5B700]">
                  {service.priceXaf.toLocaleString()} FCFA <span className="text-xs text-slate-400 font-normal">/ {service.packageType}</span>
                </span>
              </div>

            </div>

            {/* ACTION BUTTONS: Request Repetition, Contact Us, Ask a Question */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              
              <button
                onClick={() => navigate('/request-repetition')}
                className="w-full bg-[#123B6D] hover:bg-[#123B6D]/80 text-[#F5B700] border border-[#F5B700]/30 font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 text-xs shadow-md"
              >
                <span>Request Repetition</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => navigate('/contact')}
                  className="bg-white/5 hover:bg-white/10 text-slate-300 font-semibold py-2 rounded-xl transition-colors flex items-center justify-center gap-1.5 text-xs border border-white/10"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Contact Us</span>
                </button>

                <button
                  onClick={() => setAskingQuestionService(service)}
                  className="bg-white/5 hover:bg-white/10 text-slate-300 font-semibold py-2 rounded-xl transition-colors flex items-center justify-center gap-1.5 text-xs border border-white/10"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-[#F5B700]" />
                  <span>Ask Question</span>
                </button>
              </div>

            </div>

          </div>
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-16 bg-[#1E293B] rounded-2xl border border-white/10 space-y-4 text-white">
          <BookOpen className="w-12 h-12 text-slate-500 mx-auto" />
          <h3 className="text-lg font-bold font-heading">No matching service packages found</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Try adjusting your search query, budget range, or delivery mode filter. Custom repetition packages are always available upon request.
          </p>
          <button
            onClick={handleResetFilters}
            className="bg-[#123B6D] hover:bg-[#123B6D]/80 text-[#F5B700] px-5 py-2.5 rounded-xl text-xs font-bold border border-[#F5B700]/30 transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* ASK A QUESTION MODAL */}
      {askingQuestionService && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl text-xs text-white">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-heading font-bold text-sm text-[#F5B700] flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#F5B700]" />
                <span>Ask Question regarding {askingQuestionService.nameEn}</span>
              </h3>
              <button 
                onClick={() => setAskingQuestionService(null)}
                className="text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            {questionSubmitted ? (
              <div className="p-4 rounded-xl bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 text-center space-y-2">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto" />
                <p className="font-bold">Question Submitted!</p>
                <p className="text-[11px] text-slate-300">Our repetition coordinator will reply via email or phone shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSendQuestion} className="space-y-4">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Your Question or Special Inquiry</label>
                  <textarea
                    rows={4}
                    value={questionText}
                    onChange={(e) => setQuestionText(e.target.value)}
                    placeholder="Ask about tutor availability, custom hours, or specific subjects..."
                    className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white placeholder-slate-500 focus:outline-hidden focus:border-[#F5B700]"
                    required
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setAskingQuestionService(null)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 font-bold flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#F5B700]" />
                    <span>Send Question</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
