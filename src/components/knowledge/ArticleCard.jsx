import { motion } from 'framer-motion';
import { Clock, BookOpen, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SourceBadge from '../shared/SourceBadge';
import { useProgress } from '../../context/ProgressContext';

export default function ArticleCard({ article, index }) {
  const { readArticles } = useProgress();
  const isRead = readArticles.includes(article.id);

  const preview = article.content
    .replace(/^#.*$/gm, '')
    .replace(/\|.*\|/g, '')
    .replace(/[-*>]/g, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/\n+/g, ' ')
    .trim()
    .slice(0, 120);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link to={`/knowledge/${article.id}`} className="card article-card" style={{ display: 'block' }}>
        <div className="article-card-badges">
          <SourceBadge type={article.type} />
          {isRead && (
            <div className="article-card-read">
              <CheckCircle2 size={12} />
              <span>Read</span>
            </div>
          )}
        </div>
        <h3>{article.title}</h3>
        <p className="article-card-preview">{preview}...</p>
        <div className="article-card-meta">
          <span><Clock size={10} /> {article.readingTime} min read</span>
          <span><BookOpen size={10} /> {article.sourceId}</span>
        </div>
        {article.ticketType && (
          <div className="article-card-ticket">
            <span className={`badge badge-priority-${article.priority?.toLowerCase() || 'low'}`}>
              {article.priority}
            </span>
            <span>{article.ticketType} · {article.storyPoints} SP</span>
          </div>
        )}
      </Link>
    </motion.div>
  );
}
