export const CATEGORIES = [
  { id: 'all', label: 'All', icon: 'LayoutGrid' },
  { id: 'getting-started', label: 'Getting Started', icon: 'PlayCircle' },
  { id: 'architecture', label: 'Architecture & Systems', icon: 'Network' },
  { id: 'team-workflow', label: 'Team & Workflow', icon: 'Users' },
  { id: 'business-process', label: 'Business Process', icon: 'Workflow' },
  { id: 'compliance', label: 'Compliance', icon: 'ShieldCheck' },
];

export const SOURCE_COLORS = {
  confluence_page: { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30', label: 'Confluence' },
  jira_ticket: { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30', label: 'Jira' },
  github_repo: { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/30', label: 'GitHub' },
  architecture_doc: { bg: 'bg-cyan-500/20', text: 'text-cyan-400', border: 'border-cyan-500/30', label: 'Architecture' },
};

export function getSourceStyle(type) {
  return SOURCE_COLORS[type] || SOURCE_COLORS.confluence_page;
}
