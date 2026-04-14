import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useProgress } from '../../context/ProgressContext';

export default function NextUpCard() {
  const { nextTask } = useProgress();
  const navigate = useNavigate();

  if (!nextTask) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
        style={{ borderColor: 'rgba(16,185,129,0.3)', background: 'rgba(16,185,129,0.1)' }}
      >
        <div className="next-up-done">
          <Sparkles size={18} />
          <span>All Done!</span>
        </div>
        <p style={{ color: 'var(--text-secondary)' }}>
          You've completed all onboarding tasks. Welcome to the team!
        </p>
      </motion.div>
    );
  }

  const isAiAssist = nextTask.assistType === 'ai-assist' || nextTask.assistType === 'ai-guided';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <button className="card next-up-card" onClick={() => navigate('/journey')}>
        <div className="next-up-label">
          <div className="next-up-left">
            <span className="next-up-tag">Next Up</span>
            {isAiAssist && (
              <span className="badge badge-ai">
                <Sparkles size={10} />
                {nextTask.assistLabel}
              </span>
            )}
          </div>
          <ArrowRight size={16} className="next-up-arrow" />
        </div>
        <div className="next-up">
          <h3>{nextTask.title}</h3>
          <p>{nextTask.description}</p>
          <div className="next-up-time">
            <Clock size={12} />
            <span>~{nextTask.estimatedTime}</span>
          </div>
        </div>
      </button>
    </motion.div>
  );
}
