import { Link } from 'react-router-dom'
import { formatLongDate } from '../utils/formatDate'
import './Header.css'

// Testata del giornale: data a sinistra, nome al centro (link alla home),
// piccola etichetta a destra che chiarisce che e' un progetto didattico.
export default function Header() {
  const today = formatLongDate()

  return (
    <header className="masthead">
      <div className="masthead__row container">
        <span className="masthead__date">{today}</span>

        <Link to="/" className="masthead__logo" aria-label="Torna alla home">
          The New York Times
        </Link>

        <span className="masthead__tag">React&nbsp;Clone</span>
      </div>
    </header>
  )
}
