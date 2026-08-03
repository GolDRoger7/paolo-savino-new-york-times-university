import { formatArticleDate } from '../utils/formatDate'
import './ArticleCard.css'

// ---------------------------------------------------------------------------
// Card di un articolo, riutilizzata in tutta la griglia.
// variant:
//   "default" -> immagine + titolo + abstract
//   "text"    -> solo testo (usata nelle colonne laterali, stile NYT)
// L'intera card e' un link all'articolo originale sul sito del NYT.
// ---------------------------------------------------------------------------
export default function ArticleCard({ article, variant = 'default' }) {
  const { title, abstract, url, byline, image, publishedDate } = article
  const showImage = variant === 'default' && image

  return (
    <article className={`article-card article-card--${variant}`}>
      <a
        className="article-card__link"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {showImage && (
          <div className="article-card__media">
            <img
              src={image.url}
              alt={image.caption || title}
              loading="lazy"
            />
          </div>
        )}

        <div className="article-card__body">
          <h3 className="article-card__title">{title}</h3>
          {abstract && <p className="article-card__abstract">{abstract}</p>}

          <div className="article-card__meta">
            {byline && <span className="article-card__byline">{byline}</span>}
            {publishedDate && (
              <time className="article-card__date" dateTime={publishedDate}>
                {formatArticleDate(publishedDate)}
              </time>
            )}
          </div>
        </div>
      </a>
    </article>
  )
}
