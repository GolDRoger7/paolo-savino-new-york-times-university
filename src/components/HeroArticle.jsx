import { formatArticleDate } from '../utils/formatDate'
import './HeroArticle.css'

// Articolo di apertura in evidenza: immagine grande a sinistra,
// titolo e testo a destra. E' il "lead" della home, stile prima pagina.
export default function HeroArticle({ article }) {
  if (!article) return null
  const { title, abstract, url, byline, image, publishedDate } = article

  return (
    <article className="hero">
      <a
        className="hero__link"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {image && (
          <div className="hero__media">
            <img src={image.url} alt={image.caption || title} />
          </div>
        )}
        <div className="hero__body">
          <h2 className="hero__title">{title}</h2>
          {abstract && <p className="hero__abstract">{abstract}</p>}
          <div className="hero__meta">
            {byline && <span className="hero__byline">{byline}</span>}
            {publishedDate && (
              <time dateTime={publishedDate}>
                {formatArticleDate(publishedDate)}
              </time>
            )}
          </div>
        </div>
      </a>
    </article>
  )
}
