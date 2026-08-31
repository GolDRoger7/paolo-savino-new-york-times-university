import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { NewsProvider } from './context/NewsContext'
import { initSentry } from './monitoring/sentry'
import App from './App.jsx'
import './index.css'

initSentry()

// Punto d'ingresso dell'app.
// - HashRouter: usa l'hash (#) nell'URL. E' la scelta piu' robusta per
//   GitHub Pages, perche' evita gli errori 404 al refresh delle sotto-rotte.
// - NewsProvider: rende disponibile lo stato globale delle notizie a tutta l'app.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <NewsProvider>
        <App />
      </NewsProvider>
    </HashRouter>
  </StrictMode>,
)
