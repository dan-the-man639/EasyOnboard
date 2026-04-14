import * as LucideIcons from 'lucide-react';
import { CATEGORIES } from '../../data/categories';

export default function CategoryTabs({ activeCategory, onSelect }) {
  return (
    <div className="category-tabs">
      {CATEGORIES.map((cat) => {
        const Icon = LucideIcons[cat.icon] || LucideIcons.Circle;
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`category-tab ${isActive ? 'active' : ''}`}
          >
            <Icon size={14} />
            <span>{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}
