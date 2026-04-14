import { Check, Lock, Clock, Loader2 } from 'lucide-react';

const STATUS_CONFIG = {
  completed: {
    icon: Check,
    className: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    ringClass: 'ring-emerald-500/30',
  },
  'in-progress': {
    icon: Loader2,
    className: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30 animate-pulse',
    ringClass: 'ring-cyan-500/30',
  },
  pending: {
    icon: Clock,
    className: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    ringClass: 'ring-amber-500/30',
  },
  locked: {
    icon: Lock,
    className: 'bg-slate-700/50 text-slate-500 border-slate-600/30',
    ringClass: 'ring-slate-600/30',
  },
};

export default function StatusIndicator({ status, size = 32 }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  const Icon = config.icon;
  const iconSize = Math.round(size * 0.45);

  return (
    <div
      className={`flex items-center justify-center rounded-full border ${config.className}`}
      style={{ width: size, height: size }}
    >
      <Icon size={iconSize} />
    </div>
  );
}
