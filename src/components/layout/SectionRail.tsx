import { NavLink } from 'react-router-dom'
import { NAV, type NavItem } from '../../lib/routes'

export default function SectionRail({ current }: { current: NavItem }) {
  return (
    <nav className="section-rail" aria-label="Навигация по разделам">
      {NAV.map((item) => (
        <NavLink
          key={item.id}
          to={item.path}
          className={({ isActive }) => `section-rail-item ${isActive || current.id === item.id ? 'is-on' : ''}`}
          title={`${item.index} ${item.label}`}
        >
          <span>{item.index}</span>
          <em>{item.label}</em>
        </NavLink>
      ))}
    </nav>
  )
}
