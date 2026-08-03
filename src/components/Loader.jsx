import './Loader.css'

// Semplice indicatore di caricamento con testo opzionale.
export default function Loader({ label = 'Caricamento notizie…' }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__spinner" aria-hidden="true" />
      <span className="loader__label">{label}</span>
    </div>
  )
}
