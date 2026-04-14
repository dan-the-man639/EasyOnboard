import { motion } from 'framer-motion';
import { CheckCircle2, Lock, Calendar, Users } from 'lucide-react';
import AnimatedCounter from '../shared/AnimatedCounter';
import { useProgress } from '../../context/ProgressContext';
import { TASKS } from '../../data/tasks';

export default function QuickStats() {
  const { completedCount } = useProgress();
  const pendingCount = TASKS.length - completedCount;

  const stats = [
    { label: 'Tasks complete', value: completedCount, total: TASKS.length, icon: CheckCircle2, color: 'green', delta: `${pendingCount} remaining this week`, deltaColor: 'var(--green)' },
    { label: 'Access pending', value: 2, icon: Lock, color: 'amber', delta: 'Awaiting approval', deltaColor: 'var(--amber)' },
    { label: 'Meetings today', value: 2, icon: Calendar, color: 'cyan', delta: 'Next at 2:30 PM', deltaColor: 'var(--green)' },
    { label: 'Team contacts', value: 4, icon: Users, color: 'green', delta: 'All available', deltaColor: 'var(--green)' },
  ];

  return (
    <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className="card"
          >
            <div className={`stat-icon ${stat.color}`}>
              <Icon size={18} />
            </div>
            <div className="stat-value">
              <AnimatedCounter value={stat.value} />
              {stat.total && (
                <span style={{ fontSize: 16, color: 'var(--text-faint)', fontWeight: 400 }}>
                  {' '}/{stat.total}
                </span>
              )}
            </div>
            <div className="stat-label">{stat.label}</div>
            <div style={{ fontSize: 11, marginTop: 6, color: stat.deltaColor, fontWeight: 500 }}>
              {stat.delta}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
