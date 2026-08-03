// Elenco delle sezioni mostrate nella barra di navigazione.
// "slug" e' il valore accettato dalla Top Stories API del NYT,
// "label" e' il testo mostrato all'utente.
// Riferimento sezioni valide: https://developer.nytimes.com/docs/top-stories-product/1/overview
export const SECTIONS = [
  { slug: 'home', label: 'Home' },
  { slug: 'world', label: 'World' },
  { slug: 'us', label: 'U.S.' },
  { slug: 'politics', label: 'Politics' },
  { slug: 'business', label: 'Business' },
  { slug: 'technology', label: 'Technology' },
  { slug: 'science', label: 'Science' },
  { slug: 'health', label: 'Health' },
  { slug: 'sports', label: 'Sports' },
  { slug: 'arts', label: 'Arts' },
  { slug: 'books', label: 'Books' },
  { slug: 'travel', label: 'Travel' },
  { slug: 'opinion', label: 'Opinion' },
]

// Ritorna la label leggibile a partire dallo slug (fallback: lo slug stesso).
export function labelForSection(slug) {
  const found = SECTIONS.find((s) => s.slug === slug)
  return found ? found.label : slug
}
