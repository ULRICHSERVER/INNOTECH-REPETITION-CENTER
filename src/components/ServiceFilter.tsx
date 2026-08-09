import React from 'react';
import { Language } from '../types';
import { 
  Filter, 
  Search, 
  RotateCcw, 
  Laptop, 
  Home as HomeIcon, 
  BookOpen, 
  Layers, 
  DollarSign, 
  Sparkles,
  SlidersHorizontal,
  X
} from 'lucide-react';

export interface ServiceFilterState {
  category: string;
  subject: string;
  deliveryMode: 'All' | 'Physical' | 'Online' | 'Hybrid';
  searchQuery: string;
  maxPrice: number;
}

interface ServiceFilterProps {
  filterState: ServiceFilterState;
  setFilterState: React.Dispatch<React.SetStateAction<ServiceFilterState>>;
  availableSubjects: string[];
  totalResults: number;
  totalServicesCount: number;
  lang: Language;
  onReset: () => void;
}

export const ServiceFilter: React.FC<ServiceFilterProps> = ({
  filterState,
  setFilterState,
  availableSubjects,
  totalResults,
  totalServicesCount,
  lang,
  onReset
}) => {
  const isEnglish = lang === 'en';

  const categoryOptions = [
    { value: 'All', labelEn: 'All Academic Categories', labelFr: 'Toutes les catégories académiques' },
    { value: 'primary_anglophone', labelEn: 'Primary (Class 1-6 & SIL-CM2)', labelFr: 'Primaire (Class 1-6 & SIL-CM2)' },
    { value: 'secondary_anglophone', labelEn: 'Secondary STEM & Arts (GCE / BAC)', labelFr: 'Secondaire Scientifique & Littéraire (GCE / BAC)' },
    { value: 'university', labelEn: 'University & Competitive Exam Coaching', labelFr: 'Université & Concours Grandes Écoles' },
    { value: 'workers', labelEn: 'Workers, Adults & Language Courses', labelFr: 'Travailleurs, Adultes & Cours de Langues' }
  ];

  const deliveryModeOptions: { value: 'All' | 'Physical' | 'Online' | 'Hybrid'; labelEn: string; labelFr: string; icon: React.ReactNode }[] = [
    { value: 'All', labelEn: 'All Modes', labelFr: 'Tous les modes', icon: <SlidersHorizontal className="w-4 h-4" /> },
    { value: 'Physical', labelEn: 'Physical (Home/Center)', labelFr: 'Physique (Domicile/Centre)', icon: <HomeIcon className="w-4 h-4 text-blue-400" /> },
    { value: 'Online', labelEn: 'Online Digital', labelFr: 'En Ligne Virtuel', icon: <Laptop className="w-4 h-4 text-emerald-400" /> },
    { value: 'Hybrid', labelEn: 'Hybrid', labelFr: 'Hybride', icon: <Sparkles className="w-4 h-4 text-[#F5B700]" /> }
  ];

  const hasActiveFilters = 
    filterState.category !== 'All' ||
    filterState.subject !== 'All' ||
    filterState.deliveryMode !== 'All' ||
    filterState.searchQuery.trim() !== '' ||
    filterState.maxPrice < 100000;

  return (
    <div className="bg-[#1E293B] rounded-2xl border border-white/10 p-6 space-y-6 shadow-2xl text-xs text-white">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#123B6D] text-[#F5B700] flex items-center justify-center font-bold border border-[#F5B700]/30 shadow-xs">
            <Filter className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-heading font-extrabold text-white flex items-center gap-2">
              <span>{isEnglish ? 'Filter & Search Catalog Services' : 'Filtrer & Rechercher les Services'}</span>
            </h2>
            <p className="text-[11px] text-slate-400">
              {isEnglish 
                ? 'Filter by learning category, subject specialization, delivery mode, or budget.' 
                : 'Filtrez par catégorie d\'apprentissage, matière, mode de dispensation ou budget.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-full bg-slate-900 border border-white/10 font-mono text-[11px]">
            <span className="text-slate-400">{isEnglish ? 'Showing:' : 'Affichage:'} </span>
            <span className="text-[#F5B700] font-extrabold">{totalResults}</span>
            <span className="text-slate-500"> / {totalServicesCount}</span>
          </div>

          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-950/60 hover:bg-red-900/80 text-red-300 border border-red-500/40 font-semibold transition-colors cursor-pointer"
              title={isEnglish ? 'Reset all active filters' : 'Réinitialiser tous les filtres'}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isEnglish ? 'Reset Filters' : 'Réinitialiser'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Delivery Mode Quick Switcher Tabs */}
      <div className="space-y-2">
        <label className="block text-slate-300 font-semibold text-[11px] uppercase tracking-wider font-mono">
          {isEnglish ? '1. Select Delivery Mode' : '1. Sélectionner le Mode de Dispensation'}
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {deliveryModeOptions.map((mode) => {
            const isSelected = filterState.deliveryMode === mode.value;
            return (
              <button
                key={mode.value}
                onClick={() => setFilterState(prev => ({ ...prev, deliveryMode: mode.value }))}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#123B6D] text-[#F5B700] border-[#F5B700] shadow-md ring-2 ring-[#F5B700]/20'
                    : 'bg-slate-900/80 text-slate-300 border-white/10 hover:border-white/30 hover:bg-slate-800'
                }`}
              >
                {mode.icon}
                <span>{isEnglish ? mode.labelEn : mode.labelFr}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Multi-Filter Input Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-white/10">
        
        {/* Search Input */}
        <div className="space-y-1.5">
          <label className="block text-slate-300 font-semibold text-[11px]">
            {isEnglish ? 'Search Keyword' : 'Mot-clé de Recherche'}
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={filterState.searchQuery}
              onChange={(e) => setFilterState(prev => ({ ...prev, searchQuery: e.target.value }))}
              placeholder={isEnglish ? 'Subject, exam, level...' : 'Matière, examen, niveau...'}
              className="w-full pl-9 pr-8 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-hidden focus:border-[#F5B700] text-xs"
            />
            {filterState.searchQuery && (
              <button
                onClick={() => setFilterState(prev => ({ ...prev, searchQuery: '' }))}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          {/* Quick Search Term Chips */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[10px] text-slate-500">{isEnglish ? 'Try:' : 'Essayer:'}</span>
            {['Math', 'GCE', 'Primary', 'French', 'Polytechnique'].map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setFilterState(prev => ({ ...prev, searchQuery: term }))}
                className={`text-[10px] px-2 py-0.5 rounded-md border transition-colors cursor-pointer ${
                  filterState.searchQuery.toLowerCase().includes(term.toLowerCase())
                    ? 'bg-[#F5B700]/20 text-[#F5B700] border-[#F5B700]/50 font-bold'
                    : 'bg-slate-900 text-slate-400 border-white/5 hover:border-white/20 hover:text-slate-200'
                }`}
              >
                +{term}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="space-y-1.5">
          <label className="block text-slate-300 font-semibold text-[11px]">
            {isEnglish ? 'Academic Category' : 'Catégorie Académique'}
          </label>
          <div className="relative">
            <select
              value={filterState.category}
              onChange={(e) => setFilterState(prev => ({ ...prev, category: e.target.value }))}
              className="w-full px-3 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-white focus:outline-hidden focus:border-[#F5B700] text-xs cursor-pointer appearance-none pr-8"
            >
              {categoryOptions.map(cat => (
                <option key={cat.value} value={cat.value}>
                  {isEnglish ? cat.labelEn : cat.labelFr}
                </option>
              ))}
            </select>
            <Layers className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
          </div>
        </div>

        {/* Subject Filter */}
        <div className="space-y-1.5">
          <label className="block text-slate-300 font-semibold text-[11px]">
            {isEnglish ? 'Subject Specialization' : 'Spécialisation Matière'}
          </label>
          <div className="relative">
            <select
              value={filterState.subject}
              onChange={(e) => setFilterState(prev => ({ ...prev, subject: e.target.value }))}
              className="w-full px-3 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-white focus:outline-hidden focus:border-[#F5B700] text-xs cursor-pointer appearance-none pr-8"
            >
              <option value="All">{isEnglish ? 'All Subjects & Fields' : 'Toutes les matières'}</option>
              {availableSubjects.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
            <BookOpen className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
          </div>
        </div>

        {/* Price Filter Slider */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-slate-300 font-semibold">{isEnglish ? 'Max Monthly Budget' : 'Budget Max Mensuel'}</span>
            <span className="text-[#F5B700] font-mono font-extrabold">{filterState.maxPrice.toLocaleString()} FCFA</span>
          </div>
          <input
            type="range"
            min="20000"
            max="100000"
            step="5000"
            value={filterState.maxPrice}
            onChange={(e) => setFilterState(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
            className="w-full accent-[#F5B700] cursor-pointer mt-1"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>20,000 FCFA</span>
            <span>100,000 FCFA</span>
          </div>
        </div>

      </div>

      {/* Active Filter Pills Bar */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10 text-[11px]">
          <span className="text-slate-400 font-semibold">{isEnglish ? 'Active Filters:' : 'Filtres Actifs:'}</span>

          {filterState.deliveryMode !== 'All' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 font-bold">
              <span>Mode: {filterState.deliveryMode}</span>
              <button 
                onClick={() => setFilterState(prev => ({ ...prev, deliveryMode: 'All' }))}
                className="hover:text-white ml-1 font-bold"
              >
                ✕
              </button>
            </span>
          )}

          {filterState.category !== 'All' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800 text-sky-300 border border-sky-500/30 font-bold">
              <span>Category: {filterState.category}</span>
              <button 
                onClick={() => setFilterState(prev => ({ ...prev, category: 'All' }))}
                className="hover:text-white ml-1 font-bold"
              >
                ✕
              </button>
            </span>
          )}

          {filterState.subject !== 'All' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800 text-emerald-300 border border-emerald-500/30 font-bold">
              <span>Subject: {filterState.subject}</span>
              <button 
                onClick={() => setFilterState(prev => ({ ...prev, subject: 'All' }))}
                className="hover:text-white ml-1 font-bold"
              >
                ✕
              </button>
            </span>
          )}

          {filterState.searchQuery && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800 text-purple-300 border border-purple-500/30 font-bold">
              <span>Search: "{filterState.searchQuery}"</span>
              <button 
                onClick={() => setFilterState(prev => ({ ...prev, searchQuery: '' }))}
                className="hover:text-white ml-1 font-bold"
              >
                ✕
              </button>
            </span>
          )}

          {filterState.maxPrice < 100000 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800 text-[#F5B700] border border-[#F5B700]/30 font-bold">
              <span>Max: {filterState.maxPrice.toLocaleString()} FCFA</span>
              <button 
                onClick={() => setFilterState(prev => ({ ...prev, maxPrice: 100000 }))}
                className="hover:text-white ml-1 font-bold"
              >
                ✕
              </button>
            </span>
          )}
        </div>
      )}

    </div>
  );
};
