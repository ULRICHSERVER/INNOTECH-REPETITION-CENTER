// Header Network & Synchronization Status Badge Component
import React, { useState, useEffect } from 'react';
import { syncEngine } from '../lib/syncEngine';
import { NetworkSyncStatus } from '../types';
import { Wifi, WifiOff, RefreshCw, CheckCircle2, AlertTriangle, CloudOff, Layers } from 'lucide-react';

interface NetworkStatusBadgeProps {
  onClick?: () => void;
  className?: string;
}

export const NetworkStatusBadge: React.FC<NetworkStatusBadgeProps> = ({ onClick, className = '' }) => {
  const [status, setStatus] = useState<NetworkSyncStatus>(syncEngine.getStatus());
  const [queueLength, setQueueLength] = useState<number>(syncEngine.getQueueLength());
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(syncEngine.getLastSyncedAt());
  const [isSimulatedOffline, setIsSimulatedOffline] = useState<boolean>(syncEngine.isSimulatedOffline());

  useEffect(() => {
    const unsubscribe = syncEngine.subscribe((newStatus, newQueueLength, newLastSynced) => {
      setStatus(newStatus);
      setQueueLength(newQueueLength);
      setLastSyncedAt(newLastSynced);
      setIsSimulatedOffline(syncEngine.isSimulatedOffline());
    });

    return () => unsubscribe();
  }, []);

  const handleManualSync = (e: React.MouseEvent) => {
    e.stopPropagation();
    syncEngine.triggerSync();
  };

  const getStatusBadgeStyle = () => {
    switch (status) {
      case 'Online':
        return {
          bg: 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
          dot: 'bg-emerald-500 shadow-emerald-500/50',
          icon: <Wifi className="w-3.5 h-3.5 text-emerald-400" />,
          text: 'Online'
        };
      case 'Offline':
        return {
          bg: 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border-amber-500/30',
          dot: 'bg-amber-500 shadow-amber-500/50 animate-pulse',
          icon: <WifiOff className="w-3.5 h-3.5 text-amber-400" />,
          text: isSimulatedOffline ? 'Simulated Offline' : 'Offline'
        };
      case 'Syncing':
        return {
          bg: 'bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border-blue-500/30',
          dot: 'bg-blue-500 shadow-blue-500/50 animate-ping',
          icon: <RefreshCw className="w-3.5 h-3.5 text-blue-400 animate-spin" />,
          text: 'Syncing...'
        };
      case 'Synced':
        return {
          bg: 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
          dot: 'bg-emerald-400',
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />,
          text: 'Synced'
        };
      case 'Sync Failed':
        return {
          bg: 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border-rose-500/30',
          dot: 'bg-rose-500 shadow-rose-500/50',
          icon: <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />,
          text: 'Sync Failed'
        };
      case 'Pending Changes':
      default:
        return {
          bg: 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border-amber-500/30',
          dot: 'bg-amber-400 animate-pulse',
          icon: <Layers className="w-3.5 h-3.5 text-amber-400" />,
          text: 'Pending Changes'
        };
    }
  };

  const badgeStyle = getStatusBadgeStyle();

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer shadow-sm backdrop-blur-md select-none ${badgeStyle.bg} ${className}`}
      title="Click to open Offline & Synchronization Manager"
    >
      <div className="relative flex items-center justify-center">
        <span className={`w-2 h-2 rounded-full ${badgeStyle.dot}`} />
      </div>

      <div className="flex items-center space-x-1.5">
        {badgeStyle.icon}
        <span>{badgeStyle.text}</span>
      </div>

      {queueLength > 0 && (
        <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950 shadow-sm animate-pulse">
          {queueLength} queued
        </span>
      )}

      {status !== 'Syncing' && status !== 'Offline' && queueLength > 0 && (
        <button
          onClick={handleManualSync}
          className="p-1 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-all ml-1"
          title="Trigger sync now"
        >
          <RefreshCw className="w-3 h-3" />
        </button>
      )}
    </div>
  );
};
