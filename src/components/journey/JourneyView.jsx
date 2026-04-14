import { useState } from 'react';
import { motion } from 'framer-motion';
import { Map } from 'lucide-react';
import PhaseSection from './PhaseSection';
import TaskDrawer from './TaskDrawer';
import { PHASES } from '../../data/tasks';
import { useProgress } from '../../context/ProgressContext';

export default function JourneyView() {
  const [selectedTask, setSelectedTask] = useState(null);
  const { progressPercent } = useProgress();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="journey"
    >
      <div className="journey-header">
        <div>
          <div className="journey-title">
            <Map size={20} style={{ color: 'var(--green)' }} />
            <h1>Onboarding Journey</h1>
          </div>
          <p className="journey-subtitle">Complete tasks in order to progress through your onboarding</p>
        </div>
        <div className="journey-percent">
          <div className="journey-percent-value">{progressPercent}%</div>
          <div className="journey-percent-label">Overall Progress</div>
        </div>
      </div>

      <div className="journey-progress-bar">
        <motion.div
          className="journey-progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>

      <div>
        {PHASES.map((phase, i) => (
          <PhaseSection
            key={phase.id}
            phase={phase}
            phaseIndex={i}
            onOpenDrawer={setSelectedTask}
          />
        ))}
      </div>

      <TaskDrawer task={selectedTask} onClose={() => setSelectedTask(null)} />
    </motion.div>
  );
}
