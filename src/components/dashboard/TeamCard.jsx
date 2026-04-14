import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

const TEAM = [
  { initials: 'SA', name: 'Sara Ali', role: 'AVP / Eng Manager', color: 'var(--green)', bg: 'var(--green-dim)' },
  { initials: 'ML', name: 'Marcus Lee', role: 'Staff Backend Engineer', color: 'var(--amber)', bg: 'var(--amber-dim)' },
  { initials: 'PW', name: 'Priya Wong', role: 'Backend Engineer', color: 'var(--blue)', bg: 'var(--blue-dim)' },
  { initials: 'RC', name: 'Rita Chen', role: 'Compliance Lead', color: 'var(--red)', bg: 'var(--red-dim)' },
];

export default function TeamCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="card team-card-wrapper"
    >
      <div className="team-card-header">
        <h3>Your team</h3>
      </div>
      <div className="team-list">
        {TEAM.map((member) => (
          <div key={member.initials} className="team-member">
            <div className="team-avatar" style={{ background: member.bg, color: member.color }}>
              {member.initials}
            </div>
            <div className="team-info">
              <div className="team-name">{member.name}</div>
              <div className="team-role">{member.role}</div>
            </div>
            <button className="team-chat-btn">
              <MessageSquare size={12} />
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
