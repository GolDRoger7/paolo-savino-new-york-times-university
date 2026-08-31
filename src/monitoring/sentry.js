import * as Sentry from '@sentry/react'

// Inizializza Sentry solo se e' stato configurato un DSN (env locale o
// GitHub Secrets in produzione). In sviluppo, se manca la variabile,
// l'app funziona comunque: il monitoring e' "opt-in", mai bloccante.
export function initSentry() {
  const dsn = import.meta.env.VITE_SENTRY_DSN

  if (!dsn) {
    return
  }

  Sentry.init({
    dsn,
    environment: import.meta.env.MODE,
    tracesSampleRate: 0.2,
  })
}
