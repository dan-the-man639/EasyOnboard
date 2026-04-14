import { motion } from 'framer-motion';
import { useProgress } from '../../context/ProgressContext';

export default function WelcomeHeader() {
  const { userName } = useProgress();
  const firstName = userName.split(' ')[0];

  return (
    <motion.div
      className="welcome"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1>Good afternoon, <span>{firstName}!</span></h1>
      <p>Welcome to Day 3! You've completed 5 tasks this week and Sara has been notified.</p>
    </motion.div>
  );
}
