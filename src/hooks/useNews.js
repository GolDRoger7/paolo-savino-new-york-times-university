import { useEffect } from 'react'
import { useNewsContext } from '../context/NewsContext'

// ---------------------------------------------------------------------------
// Custom hook: incapsula la logica "dammi le notizie di questa sezione".
// Il componente che lo usa non deve sapere nulla di Context o fetch:
// chiede una sezione e riceve { articles, loading, error, refetch }.
// ---------------------------------------------------------------------------
export function useNews(section) {
  const { fetchSection, getSectionState } = useNewsContext()

  // Al montaggio (o quando cambia la sezione) avviamo il caricamento.
  useEffect(() => {
    fetchSection(section)
  }, [section, fetchSection])

  const { articles, loading, error } = getSectionState(section)

  return {
    articles,
    loading,
    error,
    // Ricarica forzando una nuova chiamata (usata dal bottone "Riprova").
    refetch: () => fetchSection(section, { force: true }),
  }
}
