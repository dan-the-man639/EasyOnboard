import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, CheckCircle2, ExternalLink, ArrowRight, AlertCircle, FileText, Clock, Loader2 } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { useNavigate } from 'react-router-dom';

function AiAssistContent({ task, onComplete }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); setTimeout(() => onComplete(), 800); }, 1500);
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="drawer-success">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 10 }}>
          <CheckCircle2 size={56} style={{ color: 'var(--green)' }} />
        </motion.div>
        <h3>Request Submitted!</h3>
        <p>This task has been marked as complete.</p>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="drawer-ai-box" style={{ marginBottom: 16 }}>
        <div className="drawer-ai-row">
          <Sparkles size={14} style={{ color: 'var(--cyan)', marginTop: 2, flexShrink: 0 }} />
          <div>
            <p className="drawer-ai-label">What AI will do</p>
            <p className="drawer-ai-text">{task.details.aiAction}</p>
          </div>
        </div>
      </div>

      {task.details.formFields && (
        <div className="drawer-fields">
          <h4 className="drawer-fields-label">Pre-filled Request</h4>
          {task.details.formFields.map((field, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="drawer-field">
              <div className="drawer-field-top">
                <div>
                  <span className="drawer-field-type">{field.label}</span>
                  <p className="drawer-field-value">{field.value}</p>
                </div>
                <CheckCircle2 size={14} style={{ color: 'rgba(16,185,129,0.6)' }} />
              </div>
              {field.description && <p className="drawer-field-desc">{field.description}</p>}
            </motion.div>
          ))}
        </div>
      )}

      <button onClick={handleSubmit} disabled={loading} className="btn-primary" style={{ marginTop: 16 }}>
        {loading ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Processing...</> : <><CheckCircle2 size={16} /> Confirm & Submit</>}
      </button>
    </div>
  );
}

function GuidedContent({ task, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const steps = task.details.steps || [];

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(s => s + 1);
    else { setCompleted(true); setTimeout(() => onComplete(), 800); }
  };

  if (completed) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="drawer-success">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 10 }}>
          <CheckCircle2 size={56} style={{ color: 'var(--green)' }} />
        </motion.div>
        <h3>All Steps Complete!</h3>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="drawer-step-progress">
        <span>Step {currentStep + 1} of {steps.length}</span>
        <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
      </div>
      <div className="drawer-step-bar" style={{ marginTop: 4 }}>
        <motion.div className="drawer-step-fill" animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }} />
      </div>

      <div className="drawer-steps" style={{ marginTop: 16 }}>
        {steps.map((step, i) => {
          const stepStatus = i < currentStep ? 'done' : i === currentStep ? 'current' : '';
          const numStatus = i < currentStep ? 'done' : i === currentStep ? 'current' : 'pending';
          return (
            <motion.div key={i} initial={false} animate={{ opacity: i <= currentStep ? 1 : 0.4 }} className={`drawer-step ${stepStatus}`}>
              <div className={`drawer-step-num ${numStatus}`}>
                {i < currentStep ? <CheckCircle2 size={12} /> : i + 1}
              </div>
              <p className={i <= currentStep ? 'active' : 'inactive'}>{step}</p>
            </motion.div>
          );
        })}
      </div>

      <button onClick={handleNext} className="btn-primary" style={{ marginTop: 16 }}>
        {currentStep < steps.length - 1 ? <>Next Step <ArrowRight size={16} /></> : <><CheckCircle2 size={16} /> Mark Complete</>}
      </button>
    </div>
  );
}

function SummaryContent({ task, onComplete }) {
  const navigate = useNavigate();
  return (
    <div>
      {task.details.aiAction && (
        <div className="drawer-ai-box" style={{ marginBottom: 16 }}>
          <div className="drawer-ai-row">
            <Sparkles size={14} style={{ color: 'var(--cyan)', marginTop: 2, flexShrink: 0 }} />
            <p className="drawer-ai-text">{task.details.aiAction}</p>
          </div>
        </div>
      )}
      {task.relatedArticle && (
        <button onClick={() => navigate(`/knowledge/${task.relatedArticle}`)} className="drawer-link-box" style={{ width: '100%', textAlign: 'left', marginBottom: 16 }}>
          <FileText size={18} style={{ color: 'var(--cyan)', flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <p className="drawer-link-text">View Full Article</p>
            <p className="drawer-link-url">Open in Knowledge Hub</p>
          </div>
          <ArrowRight size={14} style={{ color: 'var(--text-faint)' }} />
        </button>
      )}
      <button onClick={onComplete} className="btn-primary"><CheckCircle2 size={16} /> Mark as Read</button>
    </div>
  );
}

function LinkTrackContent({ task, onComplete }) {
  return (
    <div>
      <div className="drawer-warn-box" style={{ marginBottom: 16 }}>
        <div className="drawer-ai-row">
          <AlertCircle size={14} style={{ color: 'var(--amber)', marginTop: 2, flexShrink: 0 }} />
          <div>
            <p className="drawer-warn-label">Mandatory Training</p>
            <p className="drawer-ai-text">{task.details.whyItMatters}</p>
          </div>
        </div>
      </div>
      <a href={task.details.link} target="_blank" rel="noopener noreferrer" className="drawer-link-box" style={{ marginBottom: 16 }}>
        <ExternalLink size={18} style={{ color: 'var(--purple)' }} />
        <div>
          <p className="drawer-link-text">{task.details.linkLabel}</p>
          <p className="drawer-link-url">{task.details.link}</p>
        </div>
      </a>
      <button onClick={onComplete} className="btn-primary"><CheckCircle2 size={16} /> I've Completed This Training</button>
    </div>
  );
}

function ManualContent({ task, onComplete }) {
  return (
    <div>
      {task.details.steps && (
        <div className="drawer-steps">
          <h4 className="drawer-fields-label">Checklist</h4>
          {task.details.steps.map((step, i) => (
            <div key={i} className="drawer-step">
              <div className="drawer-step-num pending">{i + 1}</div>
              <p className="active">{step}</p>
            </div>
          ))}
        </div>
      )}
      <button onClick={onComplete} className="btn-primary" style={{ marginTop: 16 }}><CheckCircle2 size={16} /> Mark Complete</button>
    </div>
  );
}

export default function TaskDrawer({ task, onClose }) {
  const { completeTask, completedTasks, uncompleteTask } = useProgress();
  const isCompleted = task ? completedTasks.includes(task.id) : false;

  const handleComplete = () => {
    if (task) { completeTask(task.id); setTimeout(onClose, 300); }
  };

  const renderContent = () => {
    if (!task) return null;
    if (isCompleted) {
      return (
        <div>
          <div className="drawer-success">
            <CheckCircle2 size={48} style={{ color: 'var(--green)' }} />
            <h3>Completed</h3>
            <p>This task is already done.</p>
          </div>
          <button onClick={() => uncompleteTask(task.id)} className="btn-outline">Undo Completion</button>
        </div>
      );
    }
    switch (task.assistType) {
      case 'ai-assist': return <AiAssistContent task={task} onComplete={handleComplete} />;
      case 'ai-guided': return <GuidedContent task={task} onComplete={handleComplete} />;
      case 'ai-summary': return <SummaryContent task={task} onComplete={handleComplete} />;
      case 'link-track': return <LinkTrackContent task={task} onComplete={handleComplete} />;
      case 'guided': return <GuidedContent task={task} onComplete={handleComplete} />;
      default: return <ManualContent task={task} onComplete={handleComplete} />;
    }
  };

  return (
    <AnimatePresence>
      {task && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="drawer-overlay" onClick={onClose} />
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="drawer"
          >
            <div className="drawer-header">
              <div className="drawer-header-text">
                <h2>{task.title}</h2>
                <p>{task.description}</p>
              </div>
              <button onClick={onClose} className="drawer-close">
                <X size={16} style={{ color: 'var(--text-secondary)' }} />
              </button>
            </div>

            {task.details?.whyItMatters && (
              <div className="drawer-why">
                <p className="drawer-why-label">Why this matters</p>
                <p>{task.details.whyItMatters}</p>
              </div>
            )}

            <div className="drawer-time">
              <Clock size={12} /> Estimated time: ~{task.estimatedTime}
            </div>

            {renderContent()}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
