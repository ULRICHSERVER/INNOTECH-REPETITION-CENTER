import React from 'react';

interface StatusBadgeProps {
  status: string;
  type?: 'default' | 'physical' | 'online' | 'success' | 'warning' | 'info' | 'danger';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, type = 'default' }) => {
  let styleClass = 'bg-white/10 text-slate-200 border-white/20';

  if (type === 'physical' || status === 'Physical') {
    styleClass = 'bg-[#123B6D]/80 text-[#F5B700] border-[#F5B700]/40';
  } else if (type === 'online' || status === 'Online') {
    styleClass = 'bg-amber-950/80 text-amber-300 border-amber-500/30';
  } else if (type === 'success' || status === 'active' || status === 'paid' || status === 'completed' || status === 'present') {
    styleClass = 'bg-[#18A558]/30 text-emerald-300 border-[#18A558]/50';
  } else if (type === 'warning' || status === 'Pending' || status === 'pending_tutor' || status === 'unpaid' || status === 'scheduled') {
    styleClass = 'bg-[#F5B700]/20 text-amber-300 border-[#F5B700]/50';
  } else if (type === 'danger' || status === 'cancelled' || status === 'absent' || status === 'overdue') {
    styleClass = 'bg-rose-950/80 text-rose-300 border-rose-500/40';
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styleClass}`}>
      {status}
    </span>
  );
};
