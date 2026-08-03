import { NavLink } from 'react-router-dom'
import { SECTIONS } from '../config/sections'
import './SectionNav.css'

// Barra orizzontale con le sezioni. Usa <NavLink> di React Router:
// la voce attiva riceve automaticamente la classe "active".
export default function SectionNav() {
  return (
    <nav className="section-nav" aria-label="Sezioni del giornale">
      <ul className="section-nav__list container">
        {SECTIONS.map(({ slug, label }) => (
          <li key={slug} className="section-nav__item">
            <NavLink
              to={slug === 'home' ? '/' : `/section/${slug}`}
              end={slug === 'home'}
              className={({ isActive }) =>
                'section-nav__link' + (isActive ? ' active' : '')
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
