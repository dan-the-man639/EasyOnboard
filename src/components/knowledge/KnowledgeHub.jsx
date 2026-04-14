import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, GraduationCap, Monitor, Users, CheckCircle, ChevronDown, ChevronRight, MessageSquare, FileText, ArrowRight } from 'lucide-react';
import { KB_ENTRIES, KB_NAV_ITEMS, KB_RECENT, KB_CATEGORIES } from '../../data/knowledgeData';

function KBWelcome({ onSelect }) {
  const quickCards = [
    { id: 'cos', type: 'System', name: 'Client Onboarding System' },
    { id: 'pay-team', type: 'Team', name: 'Payments Engineering' },
    { id: 'kyc', type: 'Process', name: 'KYC Verification' },
    { id: 'deploy', type: 'Process', name: 'Release & Deployment' },
  ];

  return (
    <div className="kb-welcome-state">
      <div className="kb-welcome-icon-wrap">
        <GraduationCap size={28} />
      </div>
      <h2>What do you want to explore?</h2>
      <p>Browse systems, teams, and processes — or search for anything in the knowledge base.</p>
      <div className="kb-quick-grid">
        {quickCards.map((c) => (
          <button key={c.id} className="kb-quick-card" onClick={() => onSelect(c.id)}>
            <div className="kb-quick-type">{c.type}</div>
            <div className="kb-quick-name">{c.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function KBSection({ title, iconColor, icon, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="kb-section">
      <button className={`kb-sec-header ${open ? 'open' : ''}`} onClick={() => setOpen(!open)}>
        <div className="kb-sec-left">
          <div className="kb-sec-icon" style={{ background: `${iconColor}15`, color: iconColor }}>
            {icon}
          </div>
          <span className="kb-sec-title">{title}</span>
        </div>
        {open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
      </button>
      {open && <div className="kb-sec-body">{children}</div>}
    </div>
  );
}

function KBEntryView({ entry, onAskAI }) {
  const tagColorMap = {
    green: { bg: 'var(--green-dim)', color: 'var(--green)', border: 'rgba(16,185,129,0.3)' },
    blue: { bg: 'var(--blue-dim)', color: 'var(--blue)', border: 'var(--blue-border)' },
    amber: { bg: 'var(--amber-dim)', color: 'var(--amber)', border: 'var(--amber-border)' },
    gray: { bg: 'rgba(100,116,139,0.15)', color: 'var(--text-secondary)', border: 'rgba(100,116,139,0.3)' },
  };

  return (
    <div className="kb-entry">
      <div className="kb-entry-top">
        <div>
          <div className="kb-entry-tags">
            {entry.tags.map((t) => {
              const c = tagColorMap[t.color] || tagColorMap.gray;
              return (
                <span key={t.label} className="kb-tag" style={{ background: c.bg, color: c.color, borderColor: c.border }}>
                  {t.label}
                </span>
              );
            })}
          </div>
          <h1 className="kb-entry-title">{entry.title}</h1>
        </div>
        <button className="kb-ask-ai-btn" onClick={onAskAI}>
          <MessageSquare size={13} /> Ask AI about this
        </button>
      </div>
      <div className="kb-entry-summary">{entry.summary}</div>

      <KBSection title="How it works" iconColor="var(--green)" icon={<CheckCircle size={15} />}>
        <div className="kb-steps-list">
          {entry.steps.map((s) => (
            <div key={s.n} className="kb-step-item">
              <div className="kb-step-num">{s.n}</div>
              <div>
                <div className="kb-step-title">{s.title}</div>
                <div className="kb-step-desc">{s.desc}</div>
                <span className="kb-step-owner">{s.owner}</span>
              </div>
            </div>
          ))}
        </div>
      </KBSection>

      <KBSection title="Key terms & definitions" iconColor="var(--blue)" icon={<FileText size={15} />}>
        <div className="kb-defs-grid">
          {entry.definitions.map((d) => (
            <div key={d.term} className="kb-def-card">
              <div className="kb-def-term">{d.term}</div>
              <div className="kb-def-desc">{d.desc}</div>
            </div>
          ))}
        </div>
      </KBSection>

      <KBSection title="Related workflows" iconColor="var(--amber)" icon={<FileText size={15} />}>
        <div className="kb-wf-list">
          {entry.workflows.map((w) => (
            <div key={w.name} className="kb-wf-item">
              <CheckCircle size={14} style={{ color: 'var(--green)', flexShrink: 0 }} />
              <span className="kb-wf-name">{w.name}</span>
              <span className="kb-wf-meta">{w.meta}</span>
              <ArrowRight size={12} style={{ color: 'var(--text-faint)', flexShrink: 0 }} />
            </div>
          ))}
        </div>
      </KBSection>

      <KBSection title="Who to talk to" iconColor="var(--purple)" icon={<Users size={15} />}>
        <div className="kb-people-grid">
          {entry.people.map((p) => (
            <div key={p.name} className="kb-person-card">
              <div className="kb-person-avatar" style={{ background: p.bg, color: p.color }}>
                {p.initials}
              </div>
              <div>
                <div className="kb-person-name">{p.name}</div>
                <div className="kb-person-role">{p.role}</div>
                <span className="kb-person-when">{p.when}</span>
              </div>
            </div>
          ))}
        </div>
      </KBSection>

      <KBSection title="Dependencies & connections" iconColor="var(--red)" icon={<Monitor size={15} />}>
        <div className="kb-deps-grid">
          {entry.dependencies.map((d) => (
            <div key={d.name} className="kb-dep-card">
              <div className="kb-dep-top">
                <div className="kb-dep-dot" style={{ background: d.color }} />
                <div className="kb-dep-name">{d.name}</div>
              </div>
              <div className="kb-dep-desc">{d.desc}</div>
              <div className="kb-dep-type">{d.type}</div>
            </div>
          ))}
        </div>
      </KBSection>
    </div>
  );
}

export default function KnowledgeHub() {
  const [activeId, setActiveId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const navigate = useNavigate();

  const activeEntry = activeId ? KB_ENTRIES[activeId] : null;

  const filteredNav = useMemo(() => {
    return KB_NAV_ITEMS.map((section) => ({
      ...section,
      items: section.items.filter((item) => {
        const matchesSearch = !searchQuery || item.label.toLowerCase().includes(searchQuery.toLowerCase());
        const entry = KB_ENTRIES[item.id];
        const matchesFilter = activeFilter === 'all' || (entry && entry.catKey === activeFilter);
        return matchesSearch && matchesFilter;
      }),
    })).filter((section) => section.items.length > 0);
  }, [searchQuery, activeFilter]);

  const crumbParts = activeEntry
    ? ['Knowledge Hub', `${activeEntry.cat}s`, activeEntry.title]
    : ['Knowledge Hub'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="kb-page"
    >
      <div className="kb-layout">
        {/* Left nav */}
        <div className="kb-nav">
          <div className="kb-search-wrap">
            <div className="kb-search-box">
              <Search size={13} />
              <input
                placeholder="Search knowledge base..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="kb-nav-sections">
            {filteredNav.map((section) => (
              <div key={section.section}>
                <div className="kb-nav-section-label">{section.section}</div>
                {section.items.map((item) => (
                  <button
                    key={item.id}
                    className={`kb-nav-item ${activeId === item.id ? 'active' : ''}`}
                    onClick={() => setActiveId(item.id)}
                  >
                    <Monitor size={14} />
                    {item.label}
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div className="kb-nav-recents">
            <div className="kb-recents-label">Recently viewed</div>
            {KB_RECENT.map((r) => (
              <button key={r.id} className="kb-recent-item" onClick={() => setActiveId(r.id)}>
                <div className="kb-recent-dot" />
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right content */}
        <div className="kb-main">
          <div className="kb-topbar">
            <div className="kb-crumb">
              {crumbParts.map((part, i) => (
                <span key={i}>
                  {i > 0 && <span className="kb-crumb-sep">›</span>}
                  <span
                    className={i === crumbParts.length - 1 ? 'kb-crumb-active' : 'kb-crumb-link'}
                    onClick={i === 0 ? () => setActiveId(null) : undefined}
                  >
                    {part}
                  </span>
                </span>
              ))}
            </div>
            <div className="kb-filter-pills">
              {KB_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  className={`kb-fpill ${activeFilter === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveFilter(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="kb-content">
            {activeEntry ? (
              <KBEntryView
                entry={activeEntry}
                onAskAI={() => navigate('/ai-assistant')}
              />
            ) : (
              <KBWelcome onSelect={setActiveId} />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
