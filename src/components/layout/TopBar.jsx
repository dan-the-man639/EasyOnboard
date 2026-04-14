import { Sparkles } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';

export default function TopBar() {
  const { userName, startDay } = useProgress();
  const initials = userName.split(' ').map(n => n[0]).join('');

  return (
    <header className="topbar">
      <div className="topbar-title">
        <Sparkles size={16} style={{ color: 'var(--green)' }} />
        <h1>EasyOnBoard — TD Wealth · Payments</h1>
      </div>
      <div className="topbar-right">
        <span className="topbar-pill">Day {startDay}</span>
        <span className="topbar-pill amber">5 tasks pending</span>
        <div className="topbar-divider" />
        <div className="topbar-user">
          <div className="topbar-avatar">{initials}</div>
          <span className="topbar-username">{userName}</span>
        </div>
      </div>
    </header>
  );
}
