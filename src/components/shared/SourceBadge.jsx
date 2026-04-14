const TYPE_MAP = {
  confluence_page: { className: 'badge-confluence', label: 'Confluence' },
  jira_ticket: { className: 'badge-jira', label: 'Jira' },
  github_repo: { className: 'badge-github', label: 'GitHub' },
  architecture_doc: { className: 'badge-architecture', label: 'Architecture' },
};

export default function SourceBadge({ type }) {
  const config = TYPE_MAP[type] || TYPE_MAP.confluence_page;
  return <span className={`badge ${config.className}`}>{config.label}</span>;
}
