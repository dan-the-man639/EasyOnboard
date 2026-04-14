import { motion } from 'framer-motion';
import { Check, Lock, Clock, Sparkles, ChevronRight, ExternalLink } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { isTaskUnlocked } from '../../data/tasks';

export default function TaskCard({ task, index, onOpenDrawer }) {
  const { completedTasks } = useProgress();
  const isCompleted = completedTasks.includes(task.id);
  const unlocked = isTaskUnlocked(task, completedTasks);
  const isNext = !isCompleted && unlocked;

  const status = isCompleted ? 'completed' : unlocked ? 'pending' : 'locked';
  const hasAiAssist = task.assistType === 'ai-assist' || task.assistType === 'ai-guided' || task.assistType === 'ai-summary';

  const StatusIcon = isCompleted ? Check : unlocked ? Clock : Lock;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 + index * 0.05, duration: 0.4 }}
      className="task-row"
    >
      <motion.div
        className={`task-node ${status} ${isNext ? 'next' : ''}`}
        animate={isNext ? {
          boxShadow: ['0 0 0px rgba(16,185,129,0)', '0 0 15px rgba(16,185,129,0.3)', '0 0 0px rgba(16,185,129,0)']
        } : {}}
        transition={isNext ? { duration: 2, repeat: Infinity, ease: 'easeInOut' } : {}}
      >
        <StatusIcon size={16} />
      </motion.div>

      <motion.div
        className={`task-card ${status}`}
        onClick={() => { if (status !== 'locked') onOpenDrawer(task); }}
        whileHover={status !== 'locked' ? { scale: 1.01 } : {}}
        whileTap={status !== 'locked' ? { scale: 0.99 } : {}}
      >
        <div className="task-card-top">
          <div className="task-card-main">
            <div className="task-card-badges">
              <h4 className={isCompleted ? 'done' : ''}>{task.title}</h4>
              {hasAiAssist && !isCompleted && (
                <span className="badge badge-ai">
                  <Sparkles size={9} />
                  {task.assistLabel}
                </span>
              )}
              {task.assistType === 'link-track' && !isCompleted && (
                <span className="badge badge-link">
                  <ExternalLink size={9} />
                  {task.assistLabel}
                </span>
              )}
            </div>
            <p>{task.description}</p>
            <div className="task-card-time">
              <Clock size={10} /> ~{task.estimatedTime}
            </div>
          </div>
          {status !== 'locked' && (
            <ChevronRight size={16} className="task-card-chevron" />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
