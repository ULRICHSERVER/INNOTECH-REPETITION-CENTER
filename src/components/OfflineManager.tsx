// Offline-First Engine & Safe Synchronization Dashboard for ITECHS REPCEN
import React, { useState, useEffect } from 'react';
import { syncEngine } from '../lib/syncEngine';
import { offlineStore } from '../lib/offlineStore';
import { NetworkSyncStatus, QueuedSyncAction, SyncConflict, OfflineActionType, OfflineBootstrapData } from '../types';
import {
  Wifi,
  WifiOff,
  RefreshCw,
  Database,
  Layers,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  X,
  Plus,
  Trash2,
  FileText,
  DollarSign,
  UserCheck,
  Users,
  BookOpen,
  Calendar,
  Clock,
  MessageSquare,
  Activity,
  Sliders,
  ArrowRight,
  ShieldAlert,
  HelpCircle,
  Zap,
  Lock,
  Download
} from 'lucide-react';

interface OfflineManagerProps {
  onClose?: () => void;
}

export const OfflineManagerComponent: React.FC<OfflineManagerProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'cache' | 'queue' | 'conflicts' | 'finance_audit' | 'quick_actions'>('overview');
  const [status, setStatus] = useState<NetworkSyncStatus>(syncEngine.getStatus());
  const [queueLength, setQueueLength] = useState<number>(syncEngine.getQueueLength());
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(syncEngine.getLastSyncedAt());
  const [isSimulatedOffline, setIsSimulatedOffline] = useState<boolean>(syncEngine.isSimulatedOffline());
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncMessage, setSyncMessage] = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);

  const [queueItems, setQueueItems] = useState<QueuedSyncAction[]>([]);
  const [conflicts, setConflicts] = useState<SyncConflict[]>([]);
  const [cachedData, setCachedData] = useState<OfflineBootstrapData | null>(null);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);

  // Form states for Offline Quick Action Studio
  const [quickActionType, setQuickActionType] = useState<OfflineActionType>('add_learner');
  const [quickPayload, setQuickPayload] = useState<{ [key: string]: string }>({
    fullName: 'Jean-Paul Nsogo',
    grade: 'Form 5 (Science)',
    parentName: 'Marie Nsogo',
    phone: '+237 677 88 99 00',
    amount: '15000',
    description: 'BACC Repetition Fee Payment',
    subject: 'Mathematics',
    notes: 'Learner showed great progress in quadratic equations.'
  });

  useEffect(() => {
    const unsubscribe = syncEngine.subscribe((newStatus, newQueueLength, newLastSynced) => {
      setStatus(newStatus);
      setQueueLength(newQueueLength);
      setLastSyncedAt(newLastSynced);
      setIsSimulatedOffline(syncEngine.isSimulatedOffline());
    });

    loadData();

    return () => unsubscribe();
  }, []);

  const loadData = async () => {
    const queue = await offlineStore.getQueue();
    setQueueItems(queue);

    const con = await offlineStore.getConflicts();
    setConflicts(con);

    const cached = await syncEngine.getCachedData();
    setCachedData(cached);

    fetchAuditLogs();
  };

  const fetchAuditLogs = async () => {
    try {
      const res = await fetch('/api/sync/audit-logs');
      if (res.ok) {
        const json = await res.json();
        if (json.auditLogs) setAuditLogs(json.auditLogs);
      }
    } catch {
      // offline fallback
    }
  };

  const handleSimulatedOfflineToggle = () => {
    const nextVal = !isSimulatedOffline;
    syncEngine.setSimulatedOffline(nextVal);
    setIsSimulatedOffline(nextVal);
    setSyncMessage({
      text: nextVal ? 'Offline simulation mode enabled. App will queue all changes locally.' : 'Offline simulation disabled. Checking connection...',
      type: 'info'
    });
  };

  const handleManualSync = async () => {
    setIsSyncing(true);
    setSyncMessage({ text: 'Starting secure offline synchronization...', type: 'info' });

    const res = await syncEngine.triggerSync();
    setIsSyncing(false);

    if (res.success) {
      setSyncMessage({ text: res.message, type: 'success' });
    } else {
      setSyncMessage({ text: res.message, type: 'error' });
    }

    await loadData();
  };

  const handleDownloadSnapshot = async () => {
    setIsSyncing(true);
    const snap = await syncEngine.downloadBootstrapSnapshot();
    setIsSyncing(false);
    if (snap) {
      setCachedData(snap);
      setSyncMessage({ text: 'Master data snapshot cached successfully to IndexedDB.', type: 'success' });
    } else {
      setSyncMessage({ text: 'Failed to download data snapshot. Ensure server is online.', type: 'error' });
    }
  };

  const handleRemoveQueueItem = async (actionId: string) => {
    await offlineStore.removeActionFromQueue(actionId);
    setSyncMessage({ text: `Removed queued draft ${actionId}.`, type: 'info' });
    await loadData();
  };

  const handleResolveConflict = async (
    conflictId: string,
    strategy: 'Keep local' | 'Keep server' | 'Merge' | 'Ask authorized administrator'
  ) => {
    const success = await syncEngine.resolveConflict(conflictId, strategy);
    if (success) {
      setSyncMessage({ text: `Conflict resolved using strategy "${strategy}".`, type: 'success' });
    } else {
      setSyncMessage({ text: `Failed to submit conflict resolution.`, type: 'error' });
    }
    await loadData();
  };

  const handleEnqueueQuickAction = async (e: React.FormEvent) => {
    e.preventDefault();

    let payload: any = {};
    if (quickActionType === 'add_learner' || quickActionType === 'edit_learner') {
      payload = {
        fullName: quickPayload.fullName,
        gradeLevel: quickPayload.grade,
        parentName: quickPayload.parentName,
        phone: quickPayload.phone,
        status: 'Active'
      };
    } else if (quickActionType === 'add_payment' || quickActionType === 'add_expense') {
      payload = {
        amount: parseFloat(quickPayload.amount) || 10000,
        currency: 'XAF',
        paymentMethod: 'MTN Mobile Money',
        description: quickPayload.description,
        payerName: quickPayload.fullName,
        date: new Date().toISOString().substring(0, 10)
      };
    } else if (quickActionType === 'create_note') {
      payload = {
        title: `Observation Note for ${quickPayload.fullName}`,
        content: quickPayload.notes,
        subject: quickPayload.subject,
        author: 'Staff Tutor'
      };
    } else if (quickActionType === 'record_attendance') {
      payload = {
        learnerName: quickPayload.fullName,
        sessionName: `${quickPayload.subject} Revision Session`,
        status: 'Present',
        timeIn: '14:00',
        date: new Date().toISOString().substring(0, 10)
      };
    } else if (quickActionType === 'send_message') {
      payload = {
        recipientName: quickPayload.parentName,
        messageText: `Dear ${quickPayload.parentName}, learner ${quickPayload.fullName} attended today's session successfully.`,
        channel: 'SMS'
      };
    } else {
      payload = {
        ...quickPayload,
        createdAt: new Date().toISOString()
      };
    }

    await syncEngine.enqueueAction(quickActionType, payload, 'Portal User');
    setSyncMessage({
      text: `Queued offline action "${quickActionType}" successfully. Total queued: ${syncEngine.getQueueLength()}`,
      type: 'success'
    });
    await loadData();
  };

  return (
    <div className="bg-slate-950 text-slate-100 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden max-w-6xl mx-auto my-4">
      {/* HEADER BAR */}
      <div className="bg-slate-900/90 border-b border-slate-800 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-blue-600/20 rounded-2xl border border-blue-500/30 text-blue-400">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-heading font-bold text-white">
                ITECHS REPCEN Offline & Safe Sync Engine
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                PWA / IndexedDB
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Continuous offline operation, encrypted local cache, financial audit protection & conflict resolution
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Simulated Offline Toggle */}
          <button
            onClick={handleSimulatedOfflineToggle}
            className={`inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              isSimulatedOffline
                ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-lg shadow-amber-500/10'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
            }`}
          >
            {isSimulatedOffline ? <WifiOff className="w-4 h-4 text-amber-400" /> : <Wifi className="w-4 h-4 text-emerald-400" />}
            <span>{isSimulatedOffline ? 'Simulating Offline' : 'Network Active'}</span>
          </button>

          {/* Sync Button */}
          <button
            onClick={handleManualSync}
            disabled={isSyncing}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/20 active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* GLOBAL NOTIFICATION ALERT */}
      {syncMessage && (
        <div
          className={`px-6 py-3 border-b text-xs font-medium flex items-center justify-between ${
            syncMessage.type === 'success'
              ? 'bg-emerald-950/60 border-emerald-800/80 text-emerald-300'
              : syncMessage.type === 'error'
              ? 'bg-rose-950/60 border-rose-800/80 text-rose-300'
              : 'bg-blue-950/60 border-blue-800/80 text-blue-300'
          }`}
        >
          <div className="flex items-center space-x-2">
            {syncMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : syncMessage.type === 'error' ? (
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            ) : (
              <Zap className="w-4 h-4 text-blue-400" />
            )}
            <span>{syncMessage.text}</span>
          </div>
          <button onClick={() => setSyncMessage(null)} className="text-slate-400 hover:text-white">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* METRIC RIBBON */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 p-6 bg-slate-900/50 border-b border-slate-800 text-xs">
        <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-[11px]">Network Status</div>
            <div className="font-bold text-white text-sm mt-0.5 flex items-center space-x-1.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  status === 'Online' || status === 'Synced'
                    ? 'bg-emerald-500 shadow-emerald-500/50'
                    : status === 'Syncing'
                    ? 'bg-blue-500 animate-ping'
                    : 'bg-amber-500 animate-pulse'
                }`}
              />
              <span>{status}</span>
            </div>
          </div>
          <Activity className="w-5 h-5 text-slate-500" />
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-[11px]">Queued Offline Actions</div>
            <div className="font-bold text-amber-400 text-sm mt-0.5">
              {queueLength} {queueLength === 1 ? 'action' : 'actions'}
            </div>
          </div>
          <Layers className="w-5 h-5 text-amber-500" />
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-[11px]">Sync Conflicts</div>
            <div
              className={`font-bold text-sm mt-0.5 ${
                conflicts.length > 0 ? 'text-rose-400 animate-pulse' : 'text-slate-300'
              }`}
            >
              {conflicts.length} unresolved
            </div>
          </div>
          <ShieldAlert className="w-5 h-5 text-rose-500" />
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-[11px]">Last Synchronization</div>
            <div className="font-bold text-slate-200 text-xs mt-0.5">
              {lastSyncedAt || 'Not synced yet'}
            </div>
          </div>
          <Clock className="w-5 h-5 text-slate-500" />
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-[11px]">Device Identifier</div>
            <div className="font-mono text-[10px] font-bold text-blue-400 mt-0.5 truncate max-w-[100px]">
              {syncEngine.getDeviceId()}
            </div>
          </div>
          <Lock className="w-5 h-5 text-blue-500" />
        </div>
      </div>

      {/* NAVIGATION TABS */}
      <div className="flex items-center space-x-1 px-6 pt-4 border-b border-slate-800 overflow-x-auto text-xs font-semibold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center space-x-2 px-4 py-3 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'overview'
              ? 'border-blue-500 text-blue-400 bg-blue-500/10 rounded-t-xl'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Pipeline Architecture</span>
        </button>

        <button
          onClick={() => setActiveTab('cache')}
          className={`flex items-center space-x-2 px-4 py-3 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'cache'
              ? 'border-blue-500 text-blue-400 bg-blue-500/10 rounded-t-xl'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Cached Datasets</span>
        </button>

        <button
          onClick={() => setActiveTab('queue')}
          className={`flex items-center space-x-2 px-4 py-3 border-b-2 transition-all whitespace-nowrap cursor-pointer relative ${
            activeTab === 'queue'
              ? 'border-blue-500 text-blue-400 bg-blue-500/10 rounded-t-xl'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Sync Queue Inspector</span>
          {queueLength > 0 && (
            <span className="px-1.5 py-0.2 bg-amber-500 text-slate-950 font-bold rounded-full text-[10px]">
              {queueLength}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('conflicts')}
          className={`flex items-center space-x-2 px-4 py-3 border-b-2 transition-all whitespace-nowrap cursor-pointer relative ${
            activeTab === 'conflicts'
              ? 'border-blue-500 text-blue-400 bg-blue-500/10 rounded-t-xl'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Conflict Resolution</span>
          {conflicts.length > 0 && (
            <span className="px-1.5 py-0.2 bg-rose-500 text-white font-bold rounded-full text-[10px]">
              {conflicts.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('finance_audit')}
          className={`flex items-center space-x-2 px-4 py-3 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'finance_audit'
              ? 'border-blue-500 text-blue-400 bg-blue-500/10 rounded-t-xl'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>Financial Audit Protection</span>
        </button>

        <button
          onClick={() => setActiveTab('quick_actions')}
          className={`flex items-center space-x-2 px-4 py-3 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'quick_actions'
              ? 'border-blue-500 text-blue-400 bg-blue-500/10 rounded-t-xl'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>Offline Quick Actions</span>
        </button>
      </div>

      {/* TAB CONTENTS */}
      <div className="p-6">
        {/* TAB 1: PIPELINE OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-sm font-heading font-bold text-white mb-2 flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-blue-400" />
                <span>Offline Synchronization Pipeline Workflow</span>
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Guaranteed continuous operation for INNOTECH Repetition Center. All local mutations undergo client validation, nonced queuing, encrypted local caching, and server-side conflict resolution.
              </p>

              {/* FLOWCHART STAGE DIAGRAM */}
              <div className="grid grid-cols-1 md:grid-cols-9 gap-2 text-center text-xs font-semibold items-center">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                  <Database className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                  <div className="text-[11px] text-white">Offline Data</div>
                  <div className="text-[9px] text-slate-500">IndexedDB Cache</div>
                </div>

                <ArrowRight className="w-4 h-4 text-slate-600 mx-auto hidden md:block" />

                <div className="p-3 bg-slate-950 border border-amber-500/40 rounded-xl">
                  <Layers className="w-5 h-5 text-amber-400 mx-auto mb-1" />
                  <div className="text-[11px] text-amber-300">Sync Queue</div>
                  <div className="text-[9px] text-amber-500/80">Nonce Non-replay</div>
                </div>

                <ArrowRight className="w-4 h-4 text-slate-600 mx-auto hidden md:block" />

                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                  <Wifi className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                  <div className="text-[11px] text-white">Connection Detect</div>
                  <div className="text-[9px] text-slate-500">Heartbeat Ping</div>
                </div>

                <ArrowRight className="w-4 h-4 text-slate-600 mx-auto hidden md:block" />

                <div className="p-3 bg-slate-950 border border-blue-500/40 rounded-xl">
                  <ShieldCheck className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                  <div className="text-[11px] text-blue-300">Server Validation</div>
                  <div className="text-[9px] text-blue-500/80">Audit Protection</div>
                </div>

                <ArrowRight className="w-4 h-4 text-slate-600 mx-auto hidden md:block" />

                <div className="p-3 bg-slate-950 border border-purple-500/40 rounded-xl">
                  <ShieldAlert className="w-5 h-5 text-purple-400 mx-auto mb-1" />
                  <div className="text-[11px] text-purple-300">Conflict Engine</div>
                  <div className="text-[9px] text-purple-500/80">Version Check</div>
                </div>
              </div>
            </div>

            {/* KEY SECURITY & OFFLINE GUARANTEES */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <h4 className="font-heading font-bold text-white text-sm">Financial Protection</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Every offline payment or expense generates a cryptographic client audit hash (<code className="text-blue-300">FIN-AUDIT-...</code>). Financial items are never silently overwritten or lost.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <h4 className="font-heading font-bold text-white text-sm">Conflict Resolution Strategies</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Concurrent modifications track timestamp, user, device ID, and versioning. Choose between <code className="text-purple-300">Keep local</code>, <code className="text-purple-300">Keep server</code>, <code className="text-purple-300">Merge</code>, or <code className="text-purple-300">Ask administrator</code>.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <h4 className="font-heading font-bold text-white text-sm">Replay Attack Guard</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Unique action nonces (<code className="text-amber-300">actionId</code>) ensure offline queued requests are executed exactly once on the server, avoiding duplicate records upon reconnect.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CACHED OFFLINE DATASETS */}
        {activeTab === 'cache' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-heading font-bold text-white">IndexedDB Local Cache Overview</h3>
                <p className="text-xs text-slate-400">Master datasets synchronized locally for offline access</p>
              </div>

              <button
                onClick={handleDownloadSnapshot}
                disabled={isSyncing}
                className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-blue-400" />
                <span>Download Fresh Snapshot</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-slate-400 flex items-center space-x-1.5">
                  <UserCheck className="w-4 h-4 text-blue-400" />
                  <span>Learner Records</span>
                </div>
                <div className="text-lg font-bold text-white">{cachedData?.learners?.length || 0} cached</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-slate-400 flex items-center space-x-1.5">
                  <Users className="w-4 h-4 text-purple-400" />
                  <span>Parent Records</span>
                </div>
                <div className="text-lg font-bold text-white">{cachedData?.parents?.length || 0} cached</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-slate-400 flex items-center space-x-1.5">
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span>Repetition Units</span>
                </div>
                <div className="text-lg font-bold text-white">{cachedData?.repetitions?.length || 0} cached</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-slate-400 flex items-center space-x-1.5">
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>Schedules & Timetables</span>
                </div>
                <div className="text-lg font-bold text-white">{cachedData?.schedules?.length || 0} cached</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-slate-400 flex items-center space-x-1.5">
                  <Clock className="w-4 h-4 text-sky-400" />
                  <span>Teaching Sessions</span>
                </div>
                <div className="text-lg font-bold text-white">{cachedData?.sessions?.length || 0} cached</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-slate-400 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Attendance Logs</span>
                </div>
                <div className="text-lg font-bold text-white">{cachedData?.attendance?.length || 0} cached</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-slate-400 flex items-center space-x-1.5">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <span>Financial Payments</span>
                </div>
                <div className="text-lg font-bold text-white">{cachedData?.payments?.length || 0} cached</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-slate-400 flex items-center space-x-1.5">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  <span>Notes & Documents</span>
                </div>
                <div className="text-lg font-bold text-white">{cachedData?.notes?.length || 0} cached</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SYNC QUEUE INSPECTOR */}
        {activeTab === 'queue' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-heading font-bold text-white">Pending Offline Sync Queue</h3>
                <p className="text-xs text-slate-400">Actions recorded while offline awaiting upload upon connectivity</p>
              </div>

              {queueItems.length > 0 && (
                <button
                  onClick={handleManualSync}
                  className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md cursor-pointer"
                >
                  Upload All ({queueItems.length})
                </button>
              )}
            </div>

            {queueItems.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <div className="font-bold text-white text-sm">Sync Queue is Empty</div>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  All local changes have been synchronized with the master server. You can create offline test actions in the "Offline Quick Actions" tab!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {queueItems.map((item) => (
                  <div
                    key={item.actionId}
                    className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 rounded-md font-mono text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          {item.actionType}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          Nonce: {item.actionId}
                        </span>
                        {item.isFinancial && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1">
                            <DollarSign className="w-3 h-3 text-emerald-400" />
                            <span>Financial Guard</span>
                          </span>
                        )}
                      </div>

                      <div className="text-slate-200 font-mono text-[11px] bg-slate-950 p-2 rounded-xl border border-slate-800/80 overflow-x-auto">
                        {JSON.stringify(item.payload)}
                      </div>

                      <div className="flex items-center space-x-4 text-[10px] text-slate-400">
                        <span>User: {item.user}</span>
                        <span>Device: {item.deviceId}</span>
                        <span>Time: {new Date(item.timestamp).toLocaleTimeString()}</span>
                        {item.financialAuditHash && (
                          <span className="text-emerald-400 font-mono">
                            Proof: {item.financialAuditHash}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => handleRemoveQueueItem(item.actionId)}
                      className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 transition-all cursor-pointer self-start md:self-center"
                      title="Discard this queued action"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: CONFLICT RESOLUTION HUB */}
        {activeTab === 'conflicts' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-heading font-bold text-white">Version Conflict Resolution Engine</h3>
              <p className="text-xs text-slate-400">
                Review and resolve records modified concurrently across multiple devices
              </p>
            </div>

            {conflicts.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 space-y-2">
                <ShieldCheck className="w-10 h-10 text-blue-400 mx-auto" />
                <div className="font-bold text-white text-sm">No Active Sync Conflicts</div>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  All local data records match server versions seamlessly.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {conflicts.map((c) => (
                  <div key={c.id} className="p-5 rounded-2xl bg-slate-900 border border-rose-500/40 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="w-4 h-4 text-rose-400" />
                        <span className="font-bold text-white">{c.record}</span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] bg-rose-500/20 text-rose-300 font-mono">
                          Conflict ID: {c.id}
                        </span>
                      </div>

                      <div className="text-slate-400 text-[11px]">
                        Device: {c.deviceId} | User: {c.user}
                      </div>
                    </div>

                    {/* SIDE BY SIDE COMPARISON */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                        <div className="font-bold text-amber-400 mb-1 flex items-center space-x-1">
                          <span>Local Device Version (v{c.version})</span>
                        </div>
                        <pre className="text-[10px] text-slate-300 font-mono whitespace-pre-wrap">
                          {JSON.stringify(c.localData, null, 2)}
                        </pre>
                      </div>

                      <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                        <div className="font-bold text-blue-400 mb-1 flex items-center space-x-1">
                          <span>Server Master Version (v{(c.serverData?.version || 1)})</span>
                        </div>
                        <pre className="text-[10px] text-slate-300 font-mono whitespace-pre-wrap">
                          {JSON.stringify(c.serverData, null, 2)}
                        </pre>
                      </div>
                    </div>

                    {/* RESOLUTION STRATEGY BUTTONS */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
                      <span className="text-slate-400 font-medium mr-2">Resolve Conflict:</span>

                      <button
                        onClick={() => handleResolveConflict(c.id, 'Keep local')}
                        className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-semibold cursor-pointer"
                      >
                        Keep Local
                      </button>

                      <button
                        onClick={() => handleResolveConflict(c.id, 'Keep server')}
                        className="px-3 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 font-semibold cursor-pointer"
                      >
                        Keep Server
                      </button>

                      <button
                        onClick={() => handleResolveConflict(c.id, 'Merge')}
                        className="px-3 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 font-semibold cursor-pointer"
                      >
                        Merge Datasets
                      </button>

                      <button
                        onClick={() => handleResolveConflict(c.id, 'Ask authorized administrator')}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-semibold cursor-pointer"
                      >
                        Ask Administrator
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: FINANCIAL AUDIT LOG */}
        {activeTab === 'finance_audit' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-heading font-bold text-white">Financial Record Protection & Audit Log</h3>
              <p className="text-xs text-slate-400">
                Immutable cryptographic proof generated for offline fee payments & center expenses
              </p>
            </div>

            <div className="space-y-2">
              {auditLogs.length === 0 ? (
                <div className="p-8 text-center rounded-2xl bg-slate-900 border border-slate-800 text-slate-400">
                  No financial sync audit logs registered yet.
                </div>
              ) : (
                auditLogs.map((log) => (
                  <div key={log.id} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-1">
                      <div className="font-bold text-white flex items-center space-x-2">
                        <DollarSign className="w-4 h-4 text-emerald-400" />
                        <span>{log.details}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        Log ID: {log.id} | Action Nonce: {log.actionId}
                      </div>
                    </div>

                    <div className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg border border-emerald-500/20 self-start sm:self-center">
                      Verified
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 6: OFFLINE QUICK ACTIONS STUDIO */}
        {activeTab === 'quick_actions' && (
          <div className="space-y-4 max-w-2xl">
            <div>
              <h3 className="text-sm font-heading font-bold text-white">Offline Action Test Studio</h3>
              <p className="text-xs text-slate-400">
                Execute permitted offline actions to test offline caching and synchronization queueing
              </p>
            </div>

            <form onSubmit={handleEnqueueQuickAction} className="space-y-4 bg-slate-900 p-5 rounded-2xl border border-slate-800 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Permitted Offline Action Type</label>
                <select
                  value={quickActionType}
                  onChange={(e) => setQuickActionType(e.target.value as OfflineActionType)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="add_learner">Add Learner</option>
                  <option value="edit_learner">Edit Learner</option>
                  <option value="add_session">Add Teaching Session</option>
                  <option value="record_attendance">Record Attendance</option>
                  <option value="add_payment">Add Payment (Financial Guard)</option>
                  <option value="add_expense">Add Expense (Financial Guard)</option>
                  <option value="create_note">Create Observation Note</option>
                  <option value="update_schedule">Update Timetable Schedule</option>
                  <option value="send_message">Send Queued Message</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Learner / Contact Name</label>
                  <input
                    type="text"
                    value={quickPayload.fullName}
                    onChange={(e) => setQuickPayload({ ...quickPayload, fullName: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Parent / Representative</label>
                  <input
                    type="text"
                    value={quickPayload.parentName}
                    onChange={(e) => setQuickPayload({ ...quickPayload, parentName: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-blue-500"
                  />
                </div>

                {(quickActionType === 'add_payment' || quickActionType === 'add_expense') && (
                  <div>
                    <label className="block text-slate-400 mb-1">Transaction Amount (XAF)</label>
                    <input
                      type="number"
                      value={quickPayload.amount}
                      onChange={(e) => setQuickPayload({ ...quickPayload, amount: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-emerald-400 font-bold outline-none focus:border-emerald-500"
                      required
                    />
                  </div>
                )}

                {quickActionType === 'create_note' && (
                  <div className="sm:col-span-2">
                    <label className="block text-slate-400 mb-1">Observation Note Content</label>
                    <textarea
                      value={quickPayload.notes}
                      onChange={(e) => setQuickPayload({ ...quickPayload, notes: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-blue-500 h-20"
                    />
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-lg shadow-blue-600/20 cursor-pointer flex items-center justify-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Record Action to Offline Queue</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
