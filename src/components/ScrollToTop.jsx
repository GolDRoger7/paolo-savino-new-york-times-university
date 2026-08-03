import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Piccola utility di React Router: ogni volta che cambia la rotta
// riporta la pagina in cima. Non renderizza nulla.
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
