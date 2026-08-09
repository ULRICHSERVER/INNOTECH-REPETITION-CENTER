import React, { useState, useEffect } from 'react';
import { Share2, Check, AlertCircle, Save, Phone, Mail, MessageSquare, Send, Globe, Radio } from 'lucide-react';
import { ExternalChannelConfig, ExternalChannelType } from '../types';

export const ExternalChannelsManager: React.FC = () => {
  const [channels, setChannels] = useState<ExternalChannelConfig[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingChannel, setEditingChannel] = useState<ExternalChannelConfig | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  const fetchChannels = () => {
    setLoading(true);
    fetch('/api/communication/external-channels')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setChannels(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load channels:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchChannels();
  }, []);

  const handleToggleChannel = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/communication/external-channels/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: !currentStatus })
      });
      if (res.ok) {
        setSuccessMsg('Channel status updated successfully');
        setTimeout(() => setSuccessMsg(''), 3000);
        fetchChannels();
      }
    } catch (err) {
      console.error('Failed to update channel:', err);
    }
  };

  const handleSaveChannelConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingChannel) return;

    try {
      const res = await fetch(`/api/communication/external-channels/${editingChannel.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingChannel)
      });
      if (res.ok) {
        setSuccessMsg(`Configuration for ${editingChannel.channel} saved.`);
        setTimeout(() => setSuccessMsg(''), 3000);
        setEditingChannel(null);
        fetchChannels();
      }
    } catch (err) {
      console.error('Failed to save channel config:', err);
    }
  };

  const getChannelIcon = (type: ExternalChannelType) => {
    switch (type) {
      case 'WhatsApp':
        return <MessageSquare className="w-5 h-5 text-emerald-400" />;
      case 'Phone':
        return <Phone className="w-5 h-5 text-amber-400" />;
      case 'Email':
        return <Mail className="w-5 h-5 text-sky-400" />;
      case 'SMS':
        return <Send className="w-5 h-5 text-indigo-400" />;
      case 'Telegram':
        return <Radio className="w-5 h-5 text-blue-400" />;
      default:
        return <Globe className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <div className="space-y-6 text-xs text-white">
      {/* Header Banner */}
      <div className="bg-[#1E293B] p-6 rounded-3xl border border-white/10 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-base font-heading font-extrabold text-white flex items-center gap-2">
            <Share2 className="w-5 h-5 text-[#F5B700]" /> SuperAdmin External Communication Channels Core
          </h2>
          <p className="text-slate-300 text-xs">Configure and govern automated multi-channel messaging (WhatsApp, SMS, Phone, Email, Telegram, Webhooks).</p>
        </div>
        {successMsg && (
          <div className="bg-emerald-950 border border-emerald-500 text-emerald-300 px-4 py-2 rounded-2xl font-bold flex items-center gap-2">
            <Check className="w-4 h-4" /> {successMsg}
          </div>
        )}
      </div>

      {/* Grid of Channels */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {channels.map((ch) => (
          <div
            key={ch.id}
            className={`p-6 rounded-3xl border transition-all space-y-4 shadow-xl relative ${
              ch.enabled
                ? 'bg-[#1E293B] border-emerald-500/40'
                : 'bg-slate-900/60 border-white/5 opacity-80'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-slate-900 border border-white/10">
                  {getChannelIcon(ch.channel)}
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-sm text-white">{ch.channel} Gateway</h3>
                  <p className="text-[10px] text-slate-400 font-mono">ID: {ch.id}</p>
                </div>
              </div>

              {/* Status Switch Toggle */}
              <button
                onClick={() => handleToggleChannel(ch.id, ch.enabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                  ch.enabled ? 'bg-[#18A558]' : 'bg-slate-800 border border-white/10'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    ch.enabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="space-y-2 bg-slate-900/80 p-3.5 rounded-2xl border border-white/5 font-mono text-[11px]">
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Provider Engine:</span>
                <span className="text-white font-semibold">{ch.provider}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Sender Identity:</span>
                <span className="text-amber-300">{ch.senderAddress || 'Default Center Pool'}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Auto-Sync Notifications:</span>
                <span className={ch.autoSyncNotifications ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
                  {ch.autoSyncNotifications ? 'ACTIVE' : 'INACTIVE'}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1">
              <span>Updated: {ch.lastUpdated}</span>
              <button
                onClick={() => setEditingChannel(ch)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 px-3 py-1.5 rounded-xl font-bold cursor-pointer"
              >
                Configure Settings
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL: EDIT CHANNEL CONFIG */}
      {editingChannel && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-white/10 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl text-white text-xs">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                {getChannelIcon(editingChannel.channel)}
                <h3 className="font-heading font-extrabold text-base text-white">
                  Configure {editingChannel.channel} Channel
                </h3>
              </div>
              <button onClick={() => setEditingChannel(null)} className="text-slate-400 hover:text-white font-bold text-lg">×</button>
            </div>

            <form onSubmit={handleSaveChannelConfig} className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Provider Engine Name *</label>
                <input
                  type="text"
                  required
                  value={editingChannel.provider}
                  onChange={(e) => setEditingChannel({ ...editingChannel, provider: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Sender Phone / Email / Bot ID</label>
                <input
                  type="text"
                  value={editingChannel.senderAddress || ''}
                  onChange={(e) => setEditingChannel({ ...editingChannel, senderAddress: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-amber-300 font-mono"
                  placeholder="e.g. +237 670 000 111 or notifications@innotech-repetition.com"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">API Secret Key / Access Token</label>
                <input
                  type="password"
                  value={editingChannel.apiKey || ''}
                  onChange={(e) => setEditingChannel({ ...editingChannel, apiKey: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white font-mono"
                  placeholder="••••••••••••••••••••••••••••"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Webhook Endpoint URL</label>
                <input
                  type="url"
                  value={editingChannel.webhookUrl || ''}
                  onChange={(e) => setEditingChannel({ ...editingChannel, webhookUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-sky-400 font-mono text-[11px]"
                  placeholder="https://api.innotech-repetition.com/webhook"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="autoSync"
                  checked={editingChannel.autoSyncNotifications}
                  onChange={(e) => setEditingChannel({ ...editingChannel, autoSyncNotifications: e.target.checked })}
                  className="w-4 h-4 rounded-md accent-[#18A558]"
                />
                <label htmlFor="autoSync" className="font-semibold text-slate-200">
                  Automatically broadcast system notifications to this channel
                </label>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setEditingChannel(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#18A558] text-white font-bold border border-emerald-500 hover:bg-emerald-700 cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" /> Save Configuration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
