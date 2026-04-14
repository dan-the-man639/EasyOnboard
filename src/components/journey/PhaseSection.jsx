import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import TaskCard from './TaskCard';
import { getTasksByPhase } from '../../data/tasks';
import { useProgress } from '../../context/ProgressContext';

export default function PhaseSection({ phase, phaseIndex, onOpenDrawer }) {
  const { completedTasks } = useProgress();
  const tasks = getTasksByPhase(phase.id);
  const completed = tasks.filter((t) => completedTasks.includes(t.id)).length;
  const isPhaseComplete = completed === tasks.length;
  const Icon = LucideIcons[phase.icon] || LucideIcons.Circle;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: phaseIndex * 0.15 }}
      className="phase-section"
    >
      <div className="phase-header">
        <motion.div
          className={`phase-icon ${isPhaseComplete ? 'done' : 'pending'}`}
          animate={isPhaseComplete ? {
            boxShadow: ['0 0 0px rgba(16,185,129,0)', '0 0 20px rgba(16,185,129,0.4)', '0 0 0px rgba(16,185,129,0)']
          } : {}}
          transition={isPhaseComplete ? { duration: 2, repeat: 2 } : {}}
        >
          <Icon size={20} />
        </motion.div>

        <div className="phase-header-text">
          <div className="phase-header-row">
            <h2>Phase {phaseIndex + 1}: {phase.title}</h2>
            <span className={isPhaseComplete ? 'badge-phase-done' : 'badge-phase-pending'}>
              {completed}/{tasks.length}
            </span>
          </div>
          <p className="phase-description">{phase.description}</p>
        </div>
      </div>

      <div className="phase-tasks">
        {tasks.map((task, i) => (
          <TaskCard key={task.id} task={task} index={i} onOpenDrawer={onOpenDrawer} />
        ))}
      </div>
    </motion.div>
  );
}
