import { Link } from 'react-router-dom'
import './NotFound.css'

// Pagina 404 per rotte inesistenti.
export default function NotFound() {
  return (
    <div className="page container notfound">
      <p className="notfound__code">404</p>
      <h1 className="notfound__title">Pagina non trovata</h1>
      <p className="notfound__text">
        La sezione che cerchi non esiste o è stata spostata.
      </p>
      <Link to="/" className="notfound__link">
        ← Torna alla home
      </Link>
    </div>
  )
}
