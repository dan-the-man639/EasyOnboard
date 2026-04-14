import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map, BookOpen, MessageSquare, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import { useProgress } from '../../context/ProgressContext';

const NAV_ITEMS = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/ai-assistant', icon: MessageSquare, label: 'AI Assistant', badge: 'New' },
  { to: '/journey', icon: Map, label: 'Task Flow' },
  { to: '/knowledge', icon: BookOpen, label: 'Knowledge Hub' },
];

export default function Sidebar() {
  const { resetProgress } = useProgress();

  return (
    <motion.aside
      initial={{ x: -60 }}
      animate={{ x: 0 }}
      className="sidebar"
    >
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">TD</div>
        <span className="sidebar-logo-text">EasyOnBoard</span>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ to, icon: Icon, label, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={20} />
            <span className="sidebar-link-label">{label}</span>
            {badge && <span className="sidebar-badge">{badge}</span>}
          </NavLink>
        ))}
      </nav>

      <button onClick={resetProgress} className="sidebar-reset" title="Reset Progress">
        <RotateCcw size={18} />
        <span className="sidebar-reset-label">Reset Demo</span>
      </button>
    </motion.aside>
  );
}
