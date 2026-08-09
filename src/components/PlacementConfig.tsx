import React, { useState, useEffect } from 'react';
import {
  Layout,
  Layers,
  Eye,
  EyeOff,
  Sliders,
  Users,
  FileText,
  CheckSquare,
  Square,
  Clock,
  Sparkles,
  Shield,
  RotateCcw,
  Save,
  Check,
  AlertCircle,
  HelpCircle,
  Settings,
  MapPin,
  Globe,
  Award,
  Zap,
  Filter,
  RefreshCw,
  Search,
  Monitor,
  Maximize2,
  Minimize2,
  ChevronRight,
  Info
} from 'lucide-react';
import {
  PlacementRuleConfig,
  AdPlacement,
  PageType,
  UserSegmentRole,
  UserPlanTier,
  UserEngagementSegment,
  PlacementFrequencyCap,
  PlacementPriorityStrategy,
  PlacementFallback,
  Advertisement
} from '../types';

const ALL_PAGE_TYPES: { id: PageType; label: string; desc: string }[] = [
  { id: 'Home', label: 'Home Page', desc: 'Main landing page & portal dashboard' },
  { id: 'News', label: 'News & Articles', desc: 'Repetition news and academic updates' },
  { id: 'Announcements', label: 'Announcements', desc: 'Official center notices & alerts' },
  { id: 'FAQs', label: 'FAQs & Support', desc: 'Help center & parent information' },
  { id: 'Services', label: 'Services Catalog', desc: 'Tutoring programs & course lists' },
  { id: 'IRC', label: 'IRC Portal', desc: 'Intech Repetition Center workspace' },
  { id: 'Plans', label: 'Plans & Pricing', desc: 'Subscription and payment pages' },
  { id: 'PublicPage', label: 'Public Info Pages', desc: 'Custom CMS public content pages' },
];

const ALL_USER_ROLES: { id: UserSegmentRole; label: string; desc: string }[] = [
  { id: 'Guest', label: 'Guests / Public', desc: 'Unauthenticated visitors' },
  { id: 'Student', label: 'Students', desc: 'Enrolled primary & secondary learners' },
  { id: 'Parent', label: 'Parents', desc: 'Guardian accounts paying for repetition' },
  { id: 'Tutor', label: 'Tutors & Teachers', desc: 'Academic tutors & instructors' },
  { id: 'CenterAdmin', label: 'Center Admins', desc: 'Repetition center branch managers' },
  { id: 'SystemAdmin', label: 'System Admins', desc: 'Platform super administrators' },
];

const ALL_PLAN_TIERS: { id: UserPlanTier; label: string; badge: string; desc: string }[] = [
  { id: 'Free', label: 'Free Tier', badge: 'bg-slate-700 text-slate-300', desc: 'Standard free account (Ads enabled)' },
  { id: 'Pro', label: 'Pro Plan', badge: 'bg-blue-900/60 text-blue-300 border border-blue-500/30', desc: 'Pro center tier (Selective ads)' },
  { id: 'Premium', label: 'Premium Plan', badge: 'bg-purple-900/60 text-purple-300 border border-purple-500/30', desc: 'Premium subscriber (Minimal ads)' },
  { id: 'Unlimited', label: 'Unlimited / Ad-Free', badge: 'bg-amber-900/60 text-amber-300 border border-amber-500/30', desc: 'Ad-free experience tier' },
];

const ALL_ENGAGEMENT_SEGMENTS: { id: UserEngagementSegment; label: string }[] = [
  { id: 'NewVisitor', label: 'New Visitors (<3 visits)' },
  { id: 'ActiveLearner', label: 'Active Learners' },
  { id: 'Inactive', label: 'Inactive / Dormant (>14 days)' },
  { id: 'HighIntent', label: 'High Intent / Enrollment Ready' },
];

const ALL_CITIES = ['Douala', 'Yaoundé', 'Bamenda', 'Bafoussam', 'Garoua', 'Maroua', 'Ngaoundéré'];

export const PlacementConfigComponent: React.FC = () => {
  const [configs, setConfigs] = useState<PlacementRuleConfig[]>([]);
  const [adsList, setAdsList] = useState<Advertisement[]>([]);
  const [selectedConfigId, setSelectedConfigId] = useState<string>('PLC-HEADER-01');
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Simulation State for Visibility Testing Engine
  const [simRole, setSimRole] = useState<UserSegmentRole>('Parent');
  const [simPlan, setSimPlan] = useState<UserPlanTier>('Free');
  const [simPage, setSimPage] = useState<PageType>('News');
  const [simCity, setSimCity] = useState<string>('Douala');
  const [simLanguage, setSimLanguage] = useState<'all' | 'en' | 'fr'>('en');

  const [viewMode, setViewMode] = useState<'editor' | 'simulator' | 'matrix'>('editor');

  useEffect(() => {
    fetchConfigsAndAds();
  }, []);

  const fetchConfigsAndAds = async () => {
    setLoading(true);
    try {
      const [resConfigs, resAds] = await Promise.all([
        fetch('/api/placement-configs'),
        fetch('/api/advertisements')
      ]);

      const dataConfigs = await resConfigs.json();
      const dataAds = await resAds.json();

      if (dataConfigs.success && Array.isArray(dataConfigs.placementConfigs)) {
        setConfigs(dataConfigs.placementConfigs);
        if (dataConfigs.placementConfigs.length > 0) {
          setSelectedConfigId(dataConfigs.placementConfigs[0].id);
        }
      }

      if (dataAds.success && Array.isArray(dataAds.advertisements)) {
        setAdsList(dataAds.advertisements);
      }
    } catch (err) {
      console.error('Failed to load placement configs:', err);
      setMessage({ text: 'Failed to connect to backend server.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const selectedConfig = configs.find(c => c.id === selectedConfigId) || configs[0];

  const updateSelectedConfig = (field: keyof PlacementRuleConfig, value: any) => {
    if (!selectedConfig) return;
    setConfigs(prev => prev.map(c => c.id === selectedConfig.id ? { ...c, [field]: value } : c));
  };

  const toggleArrayItem = <T,>(field: keyof PlacementRuleConfig, item: T) => {
    if (!selectedConfig) return;
    const currentArray = (selectedConfig[field] as T[]) || [];
    const exists = currentArray.includes(item);
    const updated = exists
      ? currentArray.filter(x => x !== item)
      : [...currentArray, item];
    updateSelectedConfig(field, updated);
  };

  const handleSaveConfig = async () => {
    if (!selectedConfig) return;
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/placement-configs/${selectedConfig.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(selectedConfig)
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ text: `Placement rule for "${selectedConfig.name}" updated successfully!`, type: 'success' });
      } else {
        setMessage({ text: data.message || 'Failed to update rule.', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'Network error saving placement configuration.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = async () => {
    if (!confirm('Are you sure you want to reset all advertisement placement rules to initial system defaults?')) return;
    setLoading(true);
    try {
      const res = await fetch('/api/placement-configs/reset', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setConfigs(data.placementConfigs);
        setMessage({ text: 'Placement configurations reset to default settings!', type: 'success' });
      }
    } catch (err) {
      setMessage({ text: 'Failed to reset placement configurations.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePlacementEnable = async (configId: string, currentStatus: boolean, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedConfigs = configs.map(c => c.id === configId ? { ...c, isEnabled: !currentStatus } : c);
    setConfigs(updatedConfigs);

    const targetConfig = updatedConfigs.find(c => c.id === configId);
    if (!targetConfig) return;

    try {
      await fetch(`/api/placement-configs/${configId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(targetConfig)
      });
    } catch (err) {
      console.error('Failed to sync toggle:', err);
    }
  };

  // --- VISIBILITY SIMULATOR LOGIC ---
  const evaluateSimulatedVisibility = (cfg: PlacementRuleConfig) => {
    const reasons: string[] = [];

    if (!cfg.isEnabled) {
      reasons.push('Placement Slot is currently Disabled globally.');
      return { isVisible: false, reasons, matchedAds: [] };
    }

    // Page check
    if (!cfg.targetPages.includes(simPage)) {
      reasons.push(`Page "${simPage}" is not in the allowed target pages (${cfg.targetPages.join(', ')}).`);
    }

    // Role check
    if (!cfg.allowedUserRoles.includes(simRole)) {
      reasons.push(`Role "${simRole}" is not allowed (${cfg.allowedUserRoles.join(', ')}).`);
    }

    // Plan check
    if (!cfg.allowedPlanTiers.includes(simPlan)) {
      reasons.push(`Plan Tier "${simPlan}" is excluded or has Ad-Free overrides (${cfg.allowedPlanTiers.join(', ')}).`);
    }

    // Language check
    if (cfg.allowedLanguages.length > 0 && !cfg.allowedLanguages.includes('all') && !cfg.allowedLanguages.includes(simLanguage)) {
      reasons.push(`Language "${simLanguage}" is not targeted.`);
    }

    // City check
    if (cfg.allowedCities && cfg.allowedCities.length > 0 && !cfg.allowedCities.includes(simCity)) {
      reasons.push(`City "${simCity}" is outside location scope (${cfg.allowedCities.join(', ')}).`);
    }

    const isVisible = reasons.length === 0;

    // Filter matching active ads for this placement
    const matchedAds = isVisible
      ? adsList.filter(ad => {
          if (ad.status !== 'Active') return false;
          if (ad.placement !== cfg.placement && !(cfg.placement === 'FooterBanner' && ad.placement === 'HeaderBanner')) return false;
          if (ad.targetAudience !== 'All' && ad.targetAudience !== `${simRole}s` && !ad.targetAudience.includes(simRole)) return false;
          if (ad.language !== 'all' && ad.language !== simLanguage) return false;
          if (ad.targetCities && ad.targetCities.length > 0 && !ad.targetCities.includes(simCity)) return false;
          return true;
        })
      : [];

    return { isVisible, reasons, matchedAds };
  };

  if (loading) {
    return (
      <div className="bg-[#121A2A] rounded-2xl p-12 text-center text-slate-300 border border-slate-800 flex flex-col items-center justify-center gap-3">
        <RefreshCw className="w-8 h-8 text-[#F5B700] animate-spin" />
        <p className="font-heading font-medium text-sm">Loading advertisement placement configurations & rules engine...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Banner & Mode Toggle */}
      <div className="bg-gradient-to-r from-[#0F2942] via-[#123B6D] to-[#1E293B] rounded-2xl p-6 border border-blue-500/20 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 text-[#F5B700] text-xs font-mono font-semibold uppercase tracking-wider border border-amber-500/30">
                CMS Ad Engine
              </span>
              <span className="text-slate-400 text-xs">v2.6 Multi-Segment Targeting</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-white flex items-center gap-2">
              <Layout className="w-6 h-6 text-[#F5B700]" /> Placement & Visibility Rules Manager
            </h2>
            <p className="text-slate-300 text-xs mt-1 max-w-2xl">
              Define exactly where advertisements appear, control user segment visibility, route path filtering, auto-rotation caps, and ad-free plan overrides.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-700/80">
            <button
              onClick={() => setViewMode('editor')}
              className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'editor'
                  ? 'bg-[#123B6D] text-[#F5B700] shadow-md border border-[#F5B700]/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" /> Rule Editor
            </button>
            <button
              onClick={() => setViewMode('simulator')}
              className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'simulator'
                  ? 'bg-[#123B6D] text-[#F5B700] shadow-md border border-[#F5B700]/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" /> Audience Simulator
            </button>
            <button
              onClick={() => setViewMode('matrix')}
              className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'matrix'
                  ? 'bg-[#123B6D] text-[#F5B700] shadow-md border border-[#F5B700]/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" /> Placement Map
            </button>
          </div>
        </div>
      </div>

      {message && (
        <div className={`p-4 rounded-xl text-xs font-medium flex items-center justify-between border ${
          message.type === 'success'
            ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
            : 'bg-red-950/60 border-red-500/40 text-red-300'
        }`}>
          <div className="flex items-center gap-2">
            {message.type === 'success' ? <Check className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4 text-red-400" />}
            <span>{message.text}</span>
          </div>
          <button onClick={() => setMessage(null)} className="text-slate-400 hover:text-white text-xs">Dismiss</button>
        </div>
      )}

      {/* VIEW 1: RULE EDITOR */}
      {viewMode === 'editor' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Placement Slot List */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
                Configured Placements ({configs.length})
              </h3>
              <button
                onClick={handleResetDefaults}
                className="text-[11px] font-medium text-slate-400 hover:text-amber-400 flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Reset Defaults
              </button>
            </div>

            <div className="space-y-2">
              {configs.map(cfg => {
                const isSelected = cfg.id === selectedConfigId;
                return (
                  <div
                    key={cfg.id}
                    onClick={() => setSelectedConfigId(cfg.id)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer relative ${
                      isSelected
                        ? 'bg-[#123B6D] border-[#F5B700]/50 shadow-lg'
                        : 'bg-[#121A2A] border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900/80 text-blue-300 border border-slate-700 inline-block mb-1">
                          {cfg.placement}
                        </span>
                        <h4 className="font-heading font-bold text-sm text-white">{cfg.name}</h4>
                      </div>
                      <button
                        onClick={(e) => handleTogglePlacementEnable(cfg.id, cfg.isEnabled, e)}
                        className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase transition-all flex items-center gap-1 cursor-pointer ${
                          cfg.isEnabled
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-slate-800 text-slate-500 border border-slate-700'
                        }`}
                        title={cfg.isEnabled ? 'Click to Disable' : 'Click to Enable'}
                      >
                        {cfg.isEnabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {cfg.isEnabled ? 'Active' : 'Off'}
                      </button>
                    </div>

                    <p className="text-slate-400 text-xs line-clamp-2 mb-3">{cfg.description}</p>

                    <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800/60">
                      <span className="flex items-center gap-1 text-slate-300">
                        <FileText className="w-3 h-3 text-blue-400" /> {cfg.targetPages.length} Pages
                      </span>
                      <span className="flex items-center gap-1 text-slate-300">
                        <Users className="w-3 h-3 text-purple-400" /> {cfg.allowedUserRoles.length} Roles
                      </span>
                      <span className="flex items-center gap-1 text-amber-300 font-mono">
                        {cfg.autoRotateIntervalSeconds > 0 ? `${cfg.autoRotateIntervalSeconds}s rotate` : 'Static'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Detailed Configuration Panel */}
          {selectedConfig && (
            <div className="lg:col-span-8 bg-[#121A2A] rounded-2xl p-6 border border-slate-800 space-y-6">
              {/* Header Title & Enable Toggle */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono font-bold text-[#F5B700] uppercase tracking-wider">
                      Rule ID: {selectedConfig.id}
                    </span>
                    <span className="text-slate-500 text-xs">• Slot: {selectedConfig.placement}</span>
                  </div>
                  <input
                    type="text"
                    value={selectedConfig.name}
                    onChange={(e) => updateSelectedConfig('name', e.target.value)}
                    className="text-lg font-heading font-bold text-white bg-slate-900/60 border border-slate-700/80 rounded-lg px-3 py-1 w-full focus:outline-none focus:border-[#F5B700]"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 cursor-pointer bg-slate-900/80 px-3 py-2 rounded-xl border border-slate-700">
                    <input
                      type="checkbox"
                      checked={selectedConfig.isEnabled}
                      onChange={(e) => updateSelectedConfig('isEnabled', e.target.checked)}
                      className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500"
                    />
                    <span className="text-xs font-heading font-bold text-slate-200">
                      {selectedConfig.isEnabled ? 'Placement Enabled' : 'Placement Disabled'}
                    </span>
                  </label>

                  <button
                    onClick={handleSaveConfig}
                    disabled={saving}
                    className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-heading font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    Save Rule Changes
                  </button>
                </div>
              </div>

              {/* SECTION 1: PAGE TYPE TARGETING */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <h4 className="font-heading font-bold text-sm text-white">1. Page Types Visibility Matrix</h4>
                  <span className="text-slate-400 text-xs">(Select which views can display this placement)</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {ALL_PAGE_TYPES.map(pg => {
                    const isChecked = selectedConfig.targetPages.includes(pg.id);
                    return (
                      <div
                        key={pg.id}
                        onClick={() => toggleArrayItem('targetPages', pg.id)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                          isChecked
                            ? 'bg-blue-950/40 border-blue-500/50 text-blue-200'
                            : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-heading font-bold text-xs text-white">{pg.label}</span>
                          {isChecked ? <CheckSquare className="w-4 h-4 text-blue-400" /> : <Square className="w-4 h-4 text-slate-600" />}
                        </div>
                        <p className="text-[10px] text-slate-400 leading-tight">{pg.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SECTION 2: USER SEGMENT TARGETING */}
              <div className="space-y-4 pt-4 border-t border-slate-800/80">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-400" />
                  <h4 className="font-heading font-bold text-sm text-white">2. User Segment Visibility Rules</h4>
                </div>

                {/* Role Matrix */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300 block">Target User Roles:</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {ALL_USER_ROLES.map(rl => {
                      const isChecked = selectedConfig.allowedUserRoles.includes(rl.id);
                      return (
                        <button
                          type="button"
                          key={rl.id}
                          onClick={() => toggleArrayItem('allowedUserRoles', rl.id)}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            isChecked
                              ? 'bg-purple-950/40 border-purple-500/50 text-purple-200'
                              : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-heading font-bold text-xs text-white">{rl.label}</span>
                            {isChecked ? <Check className="w-3.5 h-3.5 text-purple-400" /> : null}
                          </div>
                          <span className="text-[10px] text-slate-400 block mt-0.5">{rl.desc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Plan Tier Filtering */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300 block">
                    Subscription Plan Tier Overrides (Ad-Free Controls):
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {ALL_PLAN_TIERS.map(pl => {
                      const isChecked = selectedConfig.allowedPlanTiers.includes(pl.id);
                      return (
                        <button
                          type="button"
                          key={pl.id}
                          onClick={() => toggleArrayItem('allowedPlanTiers', pl.id)}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            isChecked
                              ? 'bg-amber-950/40 border-amber-500/50 text-amber-200'
                              : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${pl.badge}`}>{pl.label}</span>
                            {isChecked ? <Check className="w-3.5 h-3.5 text-amber-400" /> : null}
                          </div>
                          <span className="text-[10px] text-slate-400 block">{pl.desc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Geographic & Regional Targeting */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Regional City Filtering:
                    </label>
                    <div className="flex flex-wrap gap-1.5 p-2 bg-slate-900/60 rounded-xl border border-slate-800">
                      {ALL_CITIES.map(city => {
                        const isSelected = selectedConfig.allowedCities?.includes(city);
                        return (
                          <button
                            type="button"
                            key={city}
                            onClick={() => toggleArrayItem('allowedCities', city)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                              isSelected
                                ? 'bg-emerald-600 text-white font-bold'
                                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                            }`}
                          >
                            {city}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5 text-blue-400" /> Language Targeting:
                    </label>
                    <div className="flex items-center gap-2 p-2 bg-slate-900/60 rounded-xl border border-slate-800">
                      {(['all', 'en', 'fr'] as const).map(lang => {
                        const isSelected = selectedConfig.allowedLanguages?.includes(lang);
                        return (
                          <button
                            type="button"
                            key={lang}
                            onClick={() => toggleArrayItem('allowedLanguages', lang)}
                            className={`flex-1 py-1.5 rounded-lg text-xs font-heading font-bold cursor-pointer transition-all uppercase ${
                              isSelected
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                            }`}
                          >
                            {lang === 'all' ? 'All Languages' : lang === 'en' ? 'English' : 'Français'}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 3: ROTATION, DENSITY & FREQUENCY RULES */}
              <div className="space-y-4 pt-4 border-t border-slate-800/80">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <h4 className="font-heading font-bold text-sm text-white">3. Delivery, Frequency & Auto-Rotation</h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Max Ads Per Page */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 block">Max Ads Per Page Load:</label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={selectedConfig.maxAdsPerPage}
                      onChange={(e) => updateSelectedConfig('maxAdsPerPage', parseInt(e.target.value) || 1)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-[#F5B700]"
                    />
                    <span className="text-[10px] text-slate-400">Maximum ads allowed in this slot simultaneously</span>
                  </div>

                  {/* Auto Rotate Timer */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 block">Auto-Rotation Interval (Seconds):</label>
                    <input
                      type="number"
                      min={0}
                      max={120}
                      step={2}
                      value={selectedConfig.autoRotateIntervalSeconds}
                      onChange={(e) => updateSelectedConfig('autoRotateIntervalSeconds', parseInt(e.target.value) || 0)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-[#F5B700]"
                    />
                    <span className="text-[10px] text-slate-400">Set to 0 to disable auto-rotation (static ad display)</span>
                  </div>

                  {/* Frequency Cap */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 block">Frequency Cap:</label>
                    <select
                      value={selectedConfig.frequencyCap}
                      onChange={(e) => updateSelectedConfig('frequencyCap', e.target.value as PlacementFrequencyCap)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-[#F5B700]"
                    >
                      <option value="EveryPage">Every Page Reload</option>
                      <option value="OncePerSession">Once Per User Session</option>
                      <option value="OncePer24Hours">Once Per 24 Hours</option>
                      <option value="Max3PerDay">Max 3 Impressions Per Day</option>
                    </select>
                    <span className="text-[10px] text-slate-400">Controls impression repeat frequency per visitor</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {/* Priority Strategy */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 block">Priority Selection Strategy:</label>
                    <select
                      value={selectedConfig.priorityStrategy}
                      onChange={(e) => updateSelectedConfig('priorityStrategy', e.target.value as PlacementPriorityStrategy)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-[#F5B700]"
                    >
                      <option value="PriorityFirst">Featured & High Priority First</option>
                      <option value="HighestCTR">Highest CTR Performance First</option>
                      <option value="Random">Randomized Equal Weighting</option>
                      <option value="RoundRobin">Round Robin Equal Impression Distribution</option>
                    </select>
                  </div>

                  {/* Fallback Behavior */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 block">Fallback When No Ads Match:</label>
                    <select
                      value={selectedConfig.fallbackBehavior}
                      onChange={(e) => updateSelectedConfig('fallbackBehavior', e.target.value as PlacementFallback)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-[#F5B700]"
                    >
                      <option value="ShowDefaultPromo">Display INNOTECH Default House Promo</option>
                      <option value="CollapseSlot">Collapse Slot Completely (Zero Space)</option>
                      <option value="ShowCustomHTML">Show Custom Fallback Text Banner</option>
                    </select>
                  </div>
                </div>

                {selectedConfig.fallbackBehavior === 'ShowCustomHTML' && (
                  <div className="space-y-1.5 pt-2">
                    <label className="text-xs font-semibold text-slate-300 block">Custom Fallback Banner Message:</label>
                    <input
                      type="text"
                      value={selectedConfig.customFallbackText || ''}
                      onChange={(e) => updateSelectedConfig('customFallbackText', e.target.value)}
                      placeholder="e.g. Partner with INNOTECH Repetition Center today!"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-[#F5B700]"
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: AUDIENCE VISIBILITY SIMULATOR */}
      {viewMode === 'simulator' && (
        <div className="bg-[#121A2A] rounded-2xl p-6 border border-slate-800 space-y-6">
          <div>
            <h3 className="font-heading font-bold text-base text-white flex items-center gap-2">
              <Monitor className="w-5 h-5 text-[#F5B700]" /> Real-Time Placement Visibility Tester Engine
            </h3>
            <p className="text-slate-400 text-xs mt-1">
              Select user parameters below to simulate which placements are enabled and which live active advertisements will be served to that exact segment.
            </p>
          </div>

          {/* Controls Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-4 bg-slate-900/80 rounded-2xl border border-slate-800">
            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">User Role:</label>
              <select
                value={simRole}
                onChange={(e) => setSimRole(e.target.value as UserSegmentRole)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5 text-white text-xs"
              >
                {ALL_USER_ROLES.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">Plan Tier:</label>
              <select
                value={simPlan}
                onChange={(e) => setSimPlan(e.target.value as UserPlanTier)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5 text-white text-xs"
              >
                {ALL_PLAN_TIERS.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">Active Page:</label>
              <select
                value={simPage}
                onChange={(e) => setSimPage(e.target.value as PageType)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5 text-white text-xs"
              >
                {ALL_PAGE_TYPES.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">City / Region:</label>
              <select
                value={simCity}
                onChange={(e) => setSimCity(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5 text-white text-xs"
              >
                {ALL_CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">Language:</label>
              <select
                value={simLanguage}
                onChange={(e) => setSimLanguage(e.target.value as any)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5 text-white text-xs"
              >
                <option value="en">English (EN)</option>
                <option value="fr">French (FR)</option>
              </select>
            </div>
          </div>

          {/* Results per Placement Slot */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {configs.map(cfg => {
              const simResult = evaluateSimulatedVisibility(cfg);
              return (
                <div
                  key={cfg.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    simResult.isVisible
                      ? 'bg-slate-900/90 border-emerald-500/40'
                      : 'bg-slate-950/60 border-slate-800/80 opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-blue-300">
                      {cfg.placement}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase flex items-center gap-1 ${
                      simResult.isVisible ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {simResult.isVisible ? <Check className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {simResult.isVisible ? 'Visible' : 'Hidden'}
                    </span>
                  </div>

                  <h4 className="font-heading font-bold text-sm text-white mb-1">{cfg.name}</h4>

                  {simResult.isVisible ? (
                    <div className="space-y-2 mt-3">
                      <div className="text-[11px] text-emerald-300 font-medium bg-emerald-950/40 p-2 rounded-lg border border-emerald-500/20">
                        {simResult.matchedAds.length > 0
                          ? `✅ ${simResult.matchedAds.length} matching advertisement(s) ready to serve`
                          : `⚠️ Slot visible, but no matching campaign ad found. Will invoke fallback: ${cfg.fallbackBehavior}`}
                      </div>

                      {simResult.matchedAds.map(ad => (
                        <div key={ad.id} className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs">
                          <div className="font-bold text-amber-400">{ad.title}</div>
                          <div className="text-slate-400 text-[10px] mt-0.5">Audience: {ad.targetAudience} | Category: {ad.category}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-3 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 text-xs space-y-1">
                      <span className="font-semibold text-red-400 text-[11px] block">Blocked Reasons:</span>
                      {simResult.reasons.map((r, i) => (
                        <p key={i} className="text-[11px] text-slate-400 flex items-start gap-1">
                          • {r}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 3: PLACEMENT MAP & VISUAL LAYOUT SIMULATOR */}
      {viewMode === 'matrix' && (
        <div className="bg-[#121A2A] rounded-2xl p-6 border border-slate-800 space-y-6">
          <div>
            <h3 className="font-heading font-bold text-base text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-400" /> Interactive App Layout & Placement Map
            </h3>
            <p className="text-slate-400 text-xs mt-1">
              Visual architectural mock representing where each promotional slot is anchored within the website application hierarchy.
            </p>
          </div>

          <div className="max-w-4xl mx-auto p-6 bg-slate-950 rounded-3xl border border-slate-800 space-y-4 shadow-2xl relative">
            {/* Top Bar Strip Mock */}
            {configs.find(c => c.placement === 'TopBarStrip')?.isEnabled && (
              <div className="p-2.5 bg-gradient-to-r from-amber-600 to-red-600 rounded-xl text-white text-center text-xs font-bold shadow-md animate-pulse">
                [TOP BAR STRIP] High priority urgent announcement banner slot
              </div>
            )}

            {/* Header Navigation Mock */}
            <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#F5B700] text-slate-950 font-bold flex items-center justify-center text-xs">IN</div>
                <span className="font-heading font-bold text-sm text-white">INNOTECH Repetition Center Header</span>
              </div>
              <div className="flex gap-3 text-xs text-slate-400 font-medium">
                <span>News</span>
                <span>Announcements</span>
                <span>Services</span>
                <span>IRC Workspace</span>
              </div>
            </div>

            {/* Header Banner Placement Mock */}
            {configs.find(c => c.placement === 'HeaderBanner')?.isEnabled && (
              <div className="p-6 bg-blue-950/60 border-2 border-dashed border-blue-500/50 rounded-2xl text-center space-y-1">
                <span className="text-xs font-mono text-blue-400 uppercase font-bold">[HEADER BANNER PLACEMENT]</span>
                <p className="text-xs text-slate-300">Displays 16:9 Flyers, Promo Masterclasses & Bootcamps</p>
              </div>
            )}

            {/* Main Content & Sidebar Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Main Content Area */}
              <div className="md:col-span-2 space-y-4">
                <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 text-xs text-slate-400">
                  <h4 className="font-bold text-white text-sm mb-1">Primary Feed / Content Stream</h4>
                  <p>News articles, announcement cards, tutoring courses, and learning resources.</p>
                </div>

                {/* In-Feed Card Placement Mock */}
                {configs.find(c => c.placement === 'InFeedCard')?.isEnabled && (
                  <div className="p-4 bg-amber-950/40 border-2 border-dashed border-amber-500/50 rounded-2xl text-center">
                    <span className="text-xs font-mono text-amber-400 uppercase font-bold">[IN-FEED CARD PLACEMENT]</span>
                    <p className="text-xs text-slate-300">Blended native promo cards every 3-5 items</p>
                  </div>
                )}

                <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 text-xs text-slate-400">
                  <p>Additional academic list items & user commentary stream...</p>
                </div>
              </div>

              {/* Sidebar Area */}
              <div className="space-y-4">
                <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 text-xs text-slate-400">
                  <h4 className="font-bold text-white mb-1">Sidebar Navigation</h4>
                  <p>Search & filters</p>
                </div>

                {/* Sidebar Widget Placement Mock */}
                {configs.find(c => c.placement === 'SidebarWidget')?.isEnabled && (
                  <div className="p-5 bg-purple-950/40 border-2 border-dashed border-purple-500/50 rounded-2xl text-center space-y-1">
                    <span className="text-xs font-mono text-purple-400 uppercase font-bold">[SIDEBAR WIDGET]</span>
                    <p className="text-xs text-slate-300">Sticky promo card widget</p>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Popup Indicator */}
            {configs.find(c => c.placement === 'ModalPopup')?.isEnabled && (
              <div className="p-3 bg-purple-900/60 border border-purple-500/40 rounded-xl text-center text-xs text-purple-200 font-bold">
                ✨ Modal Popup Overlay Enabled (Triggers once per session on page entry)
              </div>
            )}

            {/* Footer Banner Placement Mock */}
            {configs.find(c => c.placement === 'FooterBanner')?.isEnabled && (
              <div className="p-4 bg-emerald-950/40 border-2 border-dashed border-emerald-500/50 rounded-2xl text-center">
                <span className="text-xs font-mono text-emerald-400 uppercase font-bold">[FOOTER SPONSORSHIP BANNER]</span>
                <p className="text-xs text-slate-300">Full width sponsor strip above footer credit</p>
              </div>
            )}

            {/* Footer Mock */}
            <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 text-center text-xs text-slate-500">
              © 2026 INNOTECH Repetition Center • Cameroon Academic Platform
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
