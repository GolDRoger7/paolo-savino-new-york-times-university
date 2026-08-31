// Pulsante di servizio per verificare l'integrazione con Sentry: genera
// volontariamente un errore JS non gestito, tracciabile nella dashboard.
// Va usato una tantum durante il setup del monitoring, non e' una feature
// per gli utenti finali.
export default function SentryTestButton() {
  const handleClick = () => {
    throw new Error('Errore di test — verifica integrazione Sentry')
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="sentry-test-button"
      title="Genera un errore di test per verificare il monitoring Sentry"
    >
      Test monitoraggio errori
    </button>
  )
}
