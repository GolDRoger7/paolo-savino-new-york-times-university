import './ErrorMessage.css'

// Riquadro d'errore riutilizzabile con bottone "Riprova" opzionale.
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box" role="alert">
      <p className="error-box__text">{message}</p>
      {onRetry && (
        <button type="button" className="error-box__retry" onClick={onRetry}>
          Riprova
        </button>
      )}
    </div>
  )
}
