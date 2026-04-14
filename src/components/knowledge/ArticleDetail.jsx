import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, Sparkles, Clock, BookOpen, User, Calendar, Tag } from 'lucide-react';
import SourceBadge from '../shared/SourceBadge';
import { useProgress } from '../../context/ProgressContext';
import knowledgeBase from '../../data/knowledgeBase.json';

export default function ArticleDetail() {
  const { articleId } = useParams();
  const navigate = useNavigate();
  const { markArticleRead, readArticles } = useProgress();

  const article = knowledgeBase.find((a) => a.id === articleId);
  const isRead = readArticles.includes(articleId);

  useEffect(() => {
    if (article && !isRead) markArticleRead(article.id);
  }, [article, isRead, markArticleRead]);

  if (!article) {
    return (
      <div className="article-detail">
        <button onClick={() => navigate('/knowledge')} className="article-back">
          <ArrowLeft size={16} /> Back to Knowledge Hub
        </button>
        <p style={{ color: 'var(--text-secondary)' }}>Article not found.</p>
      </div>
    );
  }

  const relatedArticles = knowledgeBase.filter((a) => article.relatedDocs.includes(a.id));

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="article-detail">
      <button onClick={() => navigate('/knowledge')} className="article-back">
        <ArrowLeft size={16} /> Back to Knowledge Hub
      </button>

      <div className="article-detail-badges">
        <SourceBadge type={article.type} />
        {article.ticketType && (
          <span className={`badge badge-priority-${article.priority?.toLowerCase() || 'low'}`}>
            {article.priority} · {article.ticketType}
          </span>
        )}
      </div>

      <h1>{article.title}</h1>

      <div className="article-detail-meta">
        {article.author && <span><User size={12} /> {article.author}</span>}
        {article.lastUpdated && <span><Calendar size={12} /> {article.lastUpdated}</span>}
        <span><Clock size={12} /> {article.readingTime} min read</span>
        <span><BookOpen size={12} /> {article.sourceId}</span>
      </div>

      {article.summary.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="ai-summary">
          <div className="ai-summary-header">
            <Sparkles size={14} style={{ color: 'var(--cyan)' }} />
            <span className="ai-summary-label">AI Summary</span>
          </div>
          <ul>
            {article.summary.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </motion.div>
      )}

      {article.labels.length > 0 && (
        <div className="article-labels">
          {article.labels.map((label) => (
            <span key={label} className="article-label"><Tag size={9} /> {label}</span>
          ))}
        </div>
      )}

      <div className="md-content">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.content}</ReactMarkdown>
      </div>

      {relatedArticles.length > 0 && (
        <div className="related-section">
          <h3>Related Documentation</h3>
          <div className="related-grid">
            {relatedArticles.map((related) => (
              <Link key={related.id} to={`/knowledge/${related.id}`} className="related-link">
                <SourceBadge type={related.type} />
                <div className="related-link-text">
                  <p className="related-link-title">{related.title}</p>
                  <p className="related-link-id">{related.sourceId}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
