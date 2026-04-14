import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, CheckSquare, Clock, Lock, Calendar, Users } from 'lucide-react';
import WelcomeHeader from './WelcomeHeader';
import ProgressRing from './ProgressRing';
import NextUpCard from './NextUpCard';
import PhaseProgress from './PhaseProgress';
import QuickStats from './QuickStats';
import TeamCard from './TeamCard';
import EmployeeIDCard from './EmployeeIDCard';
import { useProgress } from '../../context/ProgressContext';

export default function Dashboard() {
  const { progressPercent, completedCount, totalTasks } = useProgress();
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="dashboard"
    >
      <div className="dashboard-bg-glow" />

      <WelcomeHeader />

      <div className="dashboard-hero-actions">
        <button className="btn-primary" style={{ width: 'auto', padding: '10px 20px' }} onClick={() => navigate('/journey')}>
          <CheckSquare size={14} />
          View my tasks
        </button>
        <button className="btn-outline" style={{ width: 'auto', padding: '10px 20px' }} onClick={() => navigate('/ai-assistant')}>
          <MessageSquare size={14} />
          Ask AI a question
        </button>
      </div>

      <div className="dashboard-grid">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="card progress-card"
        >
          <ProgressRing percent={progressPercent} />
          <p>
            <strong>{completedCount}</strong> of <strong>{totalTasks}</strong> tasks complete
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <NextUpCard />
          <PhaseProgress />
        </div>
      </div>

      <QuickStats />

      <div className="dashboard-bottom-grid">
        <TeamCard />
        <EmployeeIDCard />
      </div>
    </motion.div>
  );
}
