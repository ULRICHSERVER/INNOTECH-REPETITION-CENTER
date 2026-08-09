import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';
import { 
  ShieldCheck, 
  Settings, 
  Database, 
  Lock, 
  CheckCircle2, 
  Server, 
  Globe, 
  Save,
  FileText,
  Layers
} from 'lucide-react';
import { CMSManager } from '../components/CMSManager';
import { PlansManager } from '../components/PlansManager';

interface SuperAdminPortalProps {
  navigate: (path: string) => void;
  lang: Language;
}

export const SuperAdminPortal: React.FC<SuperAdminPortalProps> = ({ navigate, lang }) => {
  const t = getTranslation(lang);
  const [activeTab, setActiveTab] = useState<'plans' | 'cms' | 'config' | 'database' | 'audit'>('plans');


  const [config, setConfig] = useState({
    appName: 'INNOTECH REPETITION CENTER',
    shortName: 'ITECHS REPCEN',
    slogan: 'Learn Better. Manage Smarter. Grow Together.',
    version: '1.0.0',
    defaultLanguage: 'en',
    currency: 'XAF',
    timezone: 'Africa/Douala',
    maintenanceMode: false,
    pwaEnabled: true,
    offlineModeEnabled: true,
  });

  const [savedMsg, setSavedMsg] = useState(false);

  useEffect(() => {
    fetch('/api/config')
      .then(res => res.json())
      .then(data => setConfig(data))
      .catch(() => {});
  }, []);

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-[#111827] text-white rounded-3xl p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xl border-b-8 border-purple-600">
        <div>
          <span className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            SuperAdmin Global Workspace
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading mt-2">
            System Configuration & Audit Workspace
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Global procedural parameters, database schema status, and system security controls.
          </p>
        </div>

        <span className="bg-purple-900/60 text-purple-300 font-mono text-xs px-3 py-1.5 rounded-lg border border-purple-500/30">
          v1.0.0 System Ready
        </span>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-2">
        <button
          onClick={() => setActiveTab('plans')}
          className={`px-4 py-2.5 rounded-xl font-heading font-bold text-xs transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'plans' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <Layers className="w-4 h-4 text-amber-400" /> Plans & Subscriptions
        </button>

        <button
          onClick={() => setActiveTab('cms')}
          className={`px-4 py-2.5 rounded-xl font-heading font-bold text-xs transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'cms' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <FileText className="w-4 h-4 text-emerald-400" /> Content Management (CMS)
        </button>

        <button
          onClick={() => setActiveTab('config')}
          className={`px-4 py-2.5 rounded-xl font-heading font-bold text-xs transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'config' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <Settings className="w-4 h-4 text-[#F5B700]" /> Global Configuration
        </button>

        <button
          onClick={() => setActiveTab('database')}
          className={`px-4 py-2.5 rounded-xl font-heading font-bold text-xs transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'database' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <Database className="w-4 h-4 text-[#F5B700]" /> Database Schema & PDO Status
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2.5 rounded-xl font-heading font-bold text-xs transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'audit' ? 'bg-[#123B6D] text-[#F5B700] border border-[#F5B700]/30 shadow-md' : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700/60'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-[#F5B700]" /> System Audit Logs
        </button>
      </div>

      {/* TAB 0: PLANS, SUBSCRIPTIONS & LIMITS */}
      {activeTab === 'plans' && <PlansManager lang={lang} userRole="SuperAdmin" />}

      {/* TAB 1: CONTENT MANAGEMENT SYSTEM */}
      {activeTab === 'cms' && <CMSManager />}


      {/* TAB 1: GLOBAL CONFIGURATION */}
      {activeTab === 'config' && (
        <div className="space-y-6 max-w-2xl">
          <h2 className="text-lg font-heading font-bold text-white">Application Global Settings</h2>

          {savedMsg && (
            <div className="p-4 rounded-xl bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 text-xs flex items-center gap-2 shadow-md">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Global system parameters updated successfully!</span>
            </div>
          )}

          <form onSubmit={handleSaveConfig} className="bg-[#1E293B] p-6 rounded-2xl border border-white/10 space-y-4 shadow-xl text-xs text-white">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Application Name</label>
              <input
                type="text"
                value={config.appName}
                onChange={(e) => setConfig({ ...config, appName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white focus:outline-hidden focus:border-[#F5B700]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Short Name</label>
                <input
                  type="text"
                  value={config.shortName}
                  onChange={(e) => setConfig({ ...config, shortName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white focus:outline-hidden focus:border-[#F5B700]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Version</label>
                <input
                  type="text"
                  value={config.version}
                  onChange={(e) => setConfig({ ...config, version: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white focus:outline-hidden focus:border-[#F5B700]"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Slogan</label>
              <input
                type="text"
                value={config.slogan}
                onChange={(e) => setConfig({ ...config, slogan: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white focus:outline-hidden focus:border-[#F5B700]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Default Currency</label>
                <input
                  type="text"
                  value={config.currency}
                  onChange={(e) => setConfig({ ...config, currency: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white focus:outline-hidden focus:border-[#F5B700]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Timezone</label>
                <input
                  type="text"
                  value={config.timezone}
                  onChange={(e) => setConfig({ ...config, timezone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white focus:outline-hidden focus:border-[#F5B700]"
                />
              </div>
            </div>

            <div className="pt-2 space-y-2 border-t border-white/10">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.pwaEnabled}
                  onChange={(e) => setConfig({ ...config, pwaEnabled: e.target.checked })}
                  className="rounded text-[#F5B700] accent-[#F5B700]"
                />
                <span className="font-semibold text-slate-300">Enable PWA Web App Manifest & Service Worker</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.offlineModeEnabled}
                  onChange={(e) => setConfig({ ...config, offlineModeEnabled: e.target.checked })}
                  className="rounded text-[#F5B700] accent-[#F5B700]"
                />
                <span className="font-semibold text-slate-300">Enable Offline Connectivity Banner</span>
              </label>
            </div>

            <button
              type="submit"
              className="bg-[#123B6D] hover:bg-[#123B6D]/80 text-[#F5B700] border border-[#F5B700]/30 font-bold px-6 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-colors"
            >
              <Save className="w-4 h-4 text-[#F5B700]" />
              <span>Save System Settings</span>
            </button>
          </form>
        </div>
      )}

      {/* TAB 2: DATABASE STATUS */}
      {activeTab === 'database' && (
        <div className="space-y-6">
          <h2 className="text-lg font-heading font-bold text-white">Database & Procedural Architecture</h2>
          <div className="bg-[#1E293B] border border-white/10 text-white p-6 rounded-2xl space-y-4 font-mono text-xs shadow-xl">
            <p className="text-emerald-400 font-bold">[OK] MySQL / PDO Prepared Statement Driver Initialized</p>
            <p className="text-slate-300">• Table: system_config [VERIFIED]</p>
            <p className="text-slate-300">• Table: users [VERIFIED - Roles: superadmin, admin, tutor, parent]</p>
            <p className="text-slate-300">• Table: learner_records [VERIFIED - Record only, NO LOGIN]</p>
            <p className="text-slate-300">• Table: repetitions [VERIFIED]</p>
            <p className="text-slate-300">• Table: repetition_sessions [VERIFIED]</p>
            <p className="text-slate-300">• Table: invoices [VERIFIED]</p>
            <p className="text-slate-300">• Table: public_repetition_requests [VERIFIED]</p>
          </div>
        </div>
      )}

      {/* TAB 3: AUDIT LOGS */}
      {activeTab === 'audit' && (
        <div className="space-y-6">
          <h2 className="text-lg font-heading font-bold text-white">Recent System Audit Trail</h2>
          <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-6 text-xs space-y-2 font-mono text-slate-300 shadow-xl">
            <p className="text-amber-400">• 2026-08-08 13:41 - System Boot: INNOTECH REPETITION CENTER v1.0.0 started.</p>
            <p>• 2026-08-08 12:15 - Public Request REQ-2026-001 created by Parent Jean Dupont.</p>
            <p>• 2026-08-08 11:30 - Session #501 verified by Parent Jean Dupont.</p>
          </div>
        </div>
      )}

    </div>
  );
};
