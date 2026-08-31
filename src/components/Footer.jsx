import { formatLongDate } from '../utils/formatDate'
import SentryTestButton from './SentryTestButton'
import './Footer.css'

// Piede pagina con disclaimer: chiarisce che si tratta di un progetto
// didattico non affiliato al New York Times.
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="site-footer__logo">The New York Times</p>
        <p className="site-footer__disclaimer">
          Progetto didattico realizzato in React — non affiliato al New York
          Times. I contenuti provengono dalla Top Stories API ufficiale e
          appartengono ai rispettivi autori.
        </p>
        <p className="site-footer__meta">
          © {new Date().getFullYear()} · {formatLongDate()}
        </p>
        <SentryTestButton />
      </div>
    </footer>
  )
}
