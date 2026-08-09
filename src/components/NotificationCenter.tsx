import React, { useState, useEffect } from 'react';
import { Bell, CheckCheck, Trash2, ShieldAlert, Sparkles, X, MessageSquare, Calendar, DollarSign, Server, FileText } from 'lucide-react';
import { NotificationRecord, NotificationFilter, ChatRole } from '../types';

interface NotificationCenterProps {
  currentRole: ChatRole;
  isOpen: boolean;
  onClose: () => void;
  onUnreadCountChange?: (count: number) => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  currentRole,
  isOpen,
  onClose,
  onUnreadCountChange
}) => {
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);
  const [filter, setFilter] = useState<NotificationFilter>('All');
  const [loading, setLoading] = useState<boolean>(false);

  const fetchNotifications = () => {
    setLoading(true);
    fetch(`/api/notifications?role=${currentRole}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setNotifications(data);
          const unread = data.filter((n: NotificationRecord) => !n.isRead).length;
          if (onUnreadCountChange) onUnreadCountChange(unread);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load notifications:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (isOpen) {
      fetchNotifications();
    }
  }, [isOpen, currentRole]);

  const handleMarkAsRead = async (id: string, currentReadState: boolean) => {
    try {
      const res = await fetch(`/api/notifications/${id}/read`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isRead: !currentReadState })
      });
      if (res.ok) {
        fetchNotifications();
      }
    } catch (err) {
      console.error('Failed to mark notification state:', err);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      const res = await fetch('/api/notifications/read-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: currentRole })
      });
      if (res.ok) {
        fetchNotifications();
      }
    } catch (err) {
      console.error('Failed to mark all as read:', err);
    }
  };

  const handleDeleteNotification = async (id: string) => {
    try {
      const res = await fetch(`/api/notifications/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        fetchNotifications();
      }
    } catch (err) {
      console.error('Failed to delete notification:', err);
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'Unread') return !n.isRead;
    if (filter === 'Read') return n.isRead;
    if (filter === 'Important') return n.isImportant;
    return true;
  });

  if (!isOpen) return null;

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Message':
        return <MessageSquare className="w-4 h-4 text-sky-400" />;
      case 'Session':
        return <Calendar className="w-4 h-4 text-emerald-400" />;
      case 'Payment':
        return <DollarSign className="w-4 h-4 text-[#F5B700]" />;
      case 'System':
        return <Server className="w-4 h-4 text-rose-400" />;
      default:
        return <FileText className="w-4 h-4 text-indigo-400" />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-xs z-50 flex justify-end">
      <div className="bg-[#1E293B] border-l border-white/10 w-full max-w-md h-full flex flex-col shadow-2xl text-white text-xs animate-in slide-in-from-right duration-200">
        
        {/* Notification Header */}
        <div className="p-5 border-b border-white/10 bg-slate-900/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#123B6D] p-2 rounded-xl text-[#F5B700]">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading font-extrabold text-sm text-white flex items-center gap-2">
                Notification Center
                <span className="bg-[#18A558] text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {notifications.filter((n) => !n.isRead).length} Unread
                </span>
              </h2>
              <p className="text-[11px] text-slate-400">Role: {currentRole} Channel</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters & Batch Actions */}
        <div className="p-4 border-b border-white/10 bg-slate-900/40 flex items-center justify-between gap-2">
          <div className="flex gap-1 overflow-x-auto">
            {(['All', 'Unread', 'Read', 'Important'] as NotificationFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-xl font-bold text-[10px] uppercase transition-all cursor-pointer ${
                  filter === f
                    ? 'bg-[#18A558] text-white border border-emerald-400 shadow-sm'
                    : 'bg-slate-800 text-slate-400 hover:text-white border border-white/5'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            onClick={handleMarkAllAsRead}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-white/10 px-2.5 py-1.5 rounded-xl text-[10px] font-bold flex items-center gap-1 cursor-pointer shrink-0"
            title="Mark all notifications as read"
          >
            <CheckCheck className="w-3.5 h-3.5 text-emerald-400" /> Read All
          </button>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {loading ? (
            <div className="text-center py-10 text-slate-400 font-bold">
              Loading notifications...
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="text-center py-12 space-y-2 text-slate-400">
              <Sparkles className="w-8 h-8 text-slate-600 mx-auto" />
              <p className="font-bold text-slate-300">No notifications found</p>
              <p className="text-[11px] text-slate-500">You are all caught up for {filter.toLowerCase()} items.</p>
            </div>
          ) : (
            filteredNotifications.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-2xl border transition-all space-y-2 relative ${
                  !n.isRead
                    ? 'bg-slate-800/90 border-[#F5B700]/40 shadow-lg'
                    : 'bg-slate-900/60 border-white/5 text-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-slate-900 border border-white/10">
                      {getCategoryIcon(n.category)}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-xs flex items-center gap-1.5">
                        {n.title}
                        {n.isImportant && (
                          <span className="bg-rose-950 text-rose-300 border border-rose-500/40 text-[9px] font-extrabold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                            <ShieldAlert className="w-2.5 h-2.5" /> High Priority
                          </span>
                        )}
                      </h3>
                      <span className="text-[10px] text-slate-400 font-mono">{n.timestamp}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleMarkAsRead(n.id, n.isRead)}
                      className={`p-1 rounded-lg border cursor-pointer ${
                        n.isRead
                          ? 'text-slate-500 border-white/5 hover:text-emerald-400'
                          : 'text-emerald-400 border-emerald-500/30 bg-emerald-950/40'
                      }`}
                      title={n.isRead ? 'Mark as Unread' : 'Mark as Read'}
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteNotification(n.id)}
                      className="text-slate-500 hover:text-rose-400 p-1 rounded-lg border border-white/5 hover:bg-rose-950/40 cursor-pointer"
                      title="Delete Notification"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-slate-300 text-[11px] leading-relaxed">{n.message}</p>

                {/* Delivery Channels Badges */}
                <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[10px] text-slate-400 font-mono">
                  <span>Trigger: {n.trigger}</span>
                  <div className="flex gap-1">
                    {n.deliveryChannels?.map((ch) => (
                      <span key={ch} className="bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded-md border border-white/5 text-[9px]">
                        {ch}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-slate-900/90 text-center text-[10px] text-slate-400 font-mono">
          INNOTECH Notification Engine • Permissions Enforced
        </div>
      </div>
    </div>
  );
};
