import { useNews } from '../hooks/useNews'
import { labelForSection } from '../config/sections'
import HeroArticle from './HeroArticle'
import ArticleCard from './ArticleCard'
import Loader from './Loader'
import ErrorMessage from './ErrorMessage'
import './SectionFeed.css'

// ---------------------------------------------------------------------------
// Cuore della pagina: dato uno slug di sezione, carica gli articoli e li
// dispone in stile prima pagina -> articolo di apertura + griglia principale
// + colonna laterale "In evidenza". Riutilizzato da Home e Section.
// ---------------------------------------------------------------------------
export default function SectionFeed({ section }) {
  const { articles, loading, error, refetch } = useNews(section)

  // Primo caricamento: nessun dato ancora in cache.
  if (loading && articles.length === 0) return <Loader />
  if (error && articles.length === 0) {
    return <ErrorMessage message={error} onRetry={refetch} />
  }
  if (articles.length === 0) {
    return <ErrorMessage message="Nessun articolo disponibile per questa sezione." />
  }

  // Suddividiamo gli articoli nelle varie zone della pagina.
  const [lead, ...rest] = articles
  const mainArticles = rest.slice(0, 8) // griglia con immagini
  const railArticles = rest.slice(8, 15) // colonna laterale (solo testo)

  return (
    <div className="feed">
      <HeroArticle article={lead} />

      <div className="feed__columns">
        <section className="feed__main" aria-label="Altre notizie">
          <div className="article-grid">
            {mainArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        {railArticles.length > 0 && (
          <aside className="feed__rail" aria-label="In evidenza">
            <h2 className="feed__rail-title">
              Altro da {labelForSection(section)}
            </h2>
            {railArticles.map((article) => (
              <ArticleCard key={article.id} article={article} variant="text" />
            ))}
          </aside>
        )}
      </div>
    </div>
  )
}
