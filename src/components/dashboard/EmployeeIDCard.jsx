import { motion } from 'framer-motion';

export default function EmployeeIDCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="id-card"
    >
      <div className="id-card-header">
        <div className="id-card-header-text">
          <div className="id-card-org">TD Wealth</div>
          <div className="id-card-title">Employee ID Card</div>
        </div>
        <div className="id-card-logo">TD</div>
      </div>

      <div className="id-card-body">
        <div className="id-card-avatar">JS</div>
        <div className="id-card-info">
          <div className="id-card-name">Jordan Smith</div>
          <div className="id-card-role-text">Backend Engineer</div>
          <div className="id-card-team">Payments Engineering · TD Wealth</div>
        </div>
      </div>

      <div className="id-card-divider" />

      <div className="id-card-details">
        <div className="id-card-field">
          <div className="id-card-field-label">Employee ID</div>
          <div className="id-card-field-value">TD-2025-4892</div>
        </div>
        <div className="id-card-field">
          <div className="id-card-field-label">Start Date</div>
          <div className="id-card-field-value">Apr 12, 2025</div>
        </div>
        <div className="id-card-field">
          <div className="id-card-field-label">Manager</div>
          <div className="id-card-field-value">Sara Ali</div>
        </div>
        <div className="id-card-field">
          <div className="id-card-field-label">Floor / Building</div>
          <div className="id-card-field-value">12F · TD Centre</div>
        </div>
      </div>

      <div className="id-card-footer">
        <span className="id-card-coop">Co-op · Winter 2025</span>
        <span className="id-card-status">Active</span>
      </div>
    </motion.div>
  );
}
