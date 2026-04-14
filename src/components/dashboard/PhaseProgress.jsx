import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';

export default function PhaseProgress() {
  const { phaseProgress } = useProgress();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="card"
    >
      <h3 className="phase-bar-header">Onboarding Phases</h3>
      <div className="phase-bar-row">
        {phaseProgress.map((phase, i) => {
          const status = phase.isComplete ? 'done' : phase.completed > 0 ? 'active' : 'pending';
          return (
            <React.Fragment key={phase.id}>
              <div className="phase-bar-item">
                <div className={`phase-bar-node ${status}`}>
                  {phase.isComplete ? <Check size={14} /> : i + 1}
                </div>
                <span className={`phase-bar-name ${status}`}>{phase.title}</span>
                <span className="phase-bar-count">{phase.completed}/{phase.total}</span>
              </div>
              {i < phaseProgress.length - 1 && (
                <div className={`phase-bar-line ${phase.isComplete ? 'done' : 'pending'}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </motion.div>
  );
}
