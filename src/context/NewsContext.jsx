import { createContext, useCallback, useContext, useReducer } from 'react'
import { getTopStories } from '../api/nytApi'

// ---------------------------------------------------------------------------
// Stato globale delle notizie (Context API + useReducer).
// Manteniamo una cache per sezione: ogni sezione ha i suoi articoli,
// il suo stato di caricamento e l'eventuale errore. Cosi' tornando su una
// sezione gia' vista non rifacciamo la chiamata all'API (che ha limiti d'uso).
// ---------------------------------------------------------------------------

const NewsContext = createContext(null)

const initialState = {
  // { [slug]: { articles: [], loading: bool, error: string|null, loadedAt: number } }
  bySection: {},
}

function newsReducer(state, action) {
  const { section } = action
  const current = state.bySection[section] || {}

  switch (action.type) {
    case 'FETCH_START':
      return {
        bySection: {
          ...state.bySection,
          [section]: { ...current, loading: true, error: null },
        },
      }
    case 'FETCH_SUCCESS':
      return {
        bySection: {
          ...state.bySection,
          [section]: {
            articles: action.articles,
            loading: false,
            error: null,
            loadedAt: Date.now(),
          },
        },
      }
    case 'FETCH_ERROR':
      return {
        bySection: {
          ...state.bySection,
          [section]: {
            ...current,
            articles: current.articles || [],
            loading: false,
            error: action.error,
          },
        },
      }
    default:
      return state
  }
}

export function NewsProvider({ children }) {
  const [state, dispatch] = useReducer(newsReducer, initialState)

  // Scarica una sezione. Se e' gia' in cache non rifa' la chiamata,
  // a meno che non venga passato { force: true }.
  const fetchSection = useCallback(
    async (section, { force = false } = {}) => {
      const cached = state.bySection[section]
      if (!force && cached && cached.articles && !cached.error) return

      dispatch({ type: 'FETCH_START', section })
      try {
        const articles = await getTopStories(section)
        dispatch({ type: 'FETCH_SUCCESS', section, articles })
      } catch (err) {
        dispatch({
          type: 'FETCH_ERROR',
          section,
          error: readableError(err),
        })
      }
    },
    [state.bySection],
  )

  // Ritorna sempre una forma normalizzata: articles e' garantito essere
  // un array anche mentre e' in corso il caricamento (evita crash su .length).
  const getSectionState = useCallback(
    (section) => {
      const s = state.bySection[section]
      return {
        articles: s?.articles || [],
        loading: s?.loading || false,
        error: s?.error || null,
      }
    },
    [state.bySection],
  )

  return (
    <NewsContext.Provider value={{ fetchSection, getSectionState }}>
      {children}
    </NewsContext.Provider>
  )
}

// Hook interno per accedere al context in modo sicuro.
export function useNewsContext() {
  const ctx = useContext(NewsContext)
  if (!ctx) {
    throw new Error('useNewsContext deve essere usato dentro <NewsProvider>')
  }
  return ctx
}

// Trasforma l'errore Axios in un messaggio comprensibile all'utente.
function readableError(err) {
  const status = err?.response?.status
  if (status === 401) return 'API key mancante o non valida.'
  if (status === 429) return 'Troppe richieste: attendi un minuto e riprova.'
  if (err?.code === 'ECONNABORTED') return 'La richiesta ha impiegato troppo tempo.'
  return 'Impossibile caricare le notizie in questo momento.'
}
