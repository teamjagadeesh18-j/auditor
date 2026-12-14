import { Link } from 'react-router-dom';
import { formatArticleDate } from '../data/articles';
import './ArticleCard.css';

export function ArticleCard({ article }) {
  return (
    <Link to={`/insights/${article.slug}`} className="article-card on-light">
      <div className={`article-card__head article-card__head--${article.tone}`}>
        <span className="article-card__chip">{article.category}</span>
        <h3 className="article-card__title">{article.title}</h3>
      </div>

      <div className="article-card__body">
        <p className="article-card__excerpt">{article.excerpt}</p>
        <div className="article-card__meta">
          <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
          <span className="article-card__read">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{article.readMinutes} min read</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
