import axios from 'axios'

// ---------------------------------------------------------------------------
// Client Axios centralizzato per la Top Stories API del New York Times.
// Tutte le chiamate passano da qui: un solo punto per baseURL e api-key.
// ---------------------------------------------------------------------------

const API_KEY = import.meta.env.VITE_NYT_API_KEY

// Istanza Axios con configurazione condivisa.
const nytClient = axios.create({
  baseURL: 'https://api.nytimes.com/svc/topstories/v2',
  timeout: 10000,
})

// Aggiunge automaticamente la api-key a ogni richiesta tramite interceptor,
// cosi' non dobbiamo ripeterla in ogni chiamata.
nytClient.interceptors.request.use((config) => {
  config.params = { ...config.params, 'api-key': API_KEY }
  return config
})

// Comodo per l'interfaccia: sapere se la chiave e' stata configurata.
export const hasApiKey = Boolean(API_KEY)

/**
 * Scarica gli articoli "top stories" di una sezione.
 * @param {string} section - slug della sezione (es. "home", "world").
 * @returns {Promise<Array>} lista di articoli gia' normalizzati.
 */
export async function getTopStories(section = 'home') {
  const { data } = await nytClient.get(`/${section}.json`)
  // data.results e' l'array grezzo restituito dal NYT.
  return (data.results || []).map(normalizeArticle)
}

// ---------------------------------------------------------------------------
// Helper di normalizzazione: trasformiamo la risposta grezza del NYT in un
// oggetto piu' semplice e stabile da usare nei componenti.
// ---------------------------------------------------------------------------

let uidCounter = 0

function normalizeArticle(raw) {
  return {
    // La stessa notizia puo' comparire in piu' sezioni: creiamo un id univoco
    // combinando l'url con un contatore, per usarlo come "key" in React.
    id: `${raw.url || 'article'}-${uidCounter++}`,
    title: raw.title,
    abstract: raw.abstract,
    url: raw.url,
    section: raw.section,
    subsection: raw.subsection,
    byline: raw.byline, // es. "By Jane Doe"
    publishedDate: raw.published_date,
    image: pickImage(raw.multimedia),
  }
}

/**
 * Estrae un'immagine dall'array "multimedia".
 * Il formato del NYT e' cambiato nel tempo, quindi gestiamo piu' varianti
 * e restituiamo un oggetto { url, caption } oppure null se non c'e' immagine.
 */
function pickImage(multimedia) {
  if (!multimedia) return null

  // Variante attuale: array di crop con proprieta' "format".
  if (Array.isArray(multimedia) && multimedia.length > 0) {
    const byFormat = (fmt) => multimedia.find((m) => m.format === fmt)
    const chosen =
      byFormat('superJumbo') ||
      byFormat('Large') ||
      byFormat('threeByTwoSmallAt2X') ||
      multimedia.find((m) => m.url) ||
      multimedia[0]
    if (chosen && chosen.url) {
      return { url: chosen.url, caption: chosen.caption || '' }
    }
  }

  // Variante alternativa: oggetto con "default"/"thumbnail".
  if (multimedia.default && multimedia.default.url) {
    return { url: multimedia.default.url, caption: multimedia.caption || '' }
  }

  return null
}
