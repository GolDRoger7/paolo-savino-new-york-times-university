import { useParams } from 'react-router-dom'
import SectionFeed from '../components/SectionFeed'
import { SECTIONS, labelForSection } from '../config/sections'
import NotFound from './NotFound'
import './Section.css'

// Pagina di una singola sezione (es. /section/technology).
// Legge lo slug dalla URL con useParams e lo passa a SectionFeed.
export default function Section() {
  const { slug } = useParams()

  // Se lo slug non e' tra quelli previsti, mostriamo la pagina 404.
  const isValid = SECTIONS.some((s) => s.slug === slug)
  if (!isValid) return <NotFound />

  return (
    <div className="page container">
      <h1 className="section-title">{labelForSection(slug)}</h1>
      <SectionFeed section={slug} />
    </div>
  )
}
