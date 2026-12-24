import { Link, NavLink } from 'react-router-dom'
import { NAV, type NavItem } from '../../lib/routes'
import { PUBLIC_CHANNELS } from '../../data/site'
import Mark from '../brand/Mark'

type Props = {
  open: boolean
  current: NavItem
  onToggle: () => void
  onClose: () => void
}

export default function Navigation({ open, current, onToggle, onClose }: Props) {
  return (
    <>
      <header className="site-header">
        <NavLink className="brand" to="/" onClick={onClose}>
          <Mark size={26} />
          <span className="brand-name">
            PROJECT
            <br />
            STUDIO DESIGN
          </span>
        </NavLink>
        <div className="header-coord">
          PSD / {current.index} {current.label.toUpperCase()}
        </div>
        <button
          type="button"
          className={`menu-toggle ${open ? 'is-open' : ''}`}
          onClick={onToggle}
          aria-expanded={open}
          aria-controls="site-index"
          aria-label={open ? 'Закрыть навигацию' : 'Открыть навигацию'}
        >
          <span>{open ? 'ЗАКРЫТЬ' : 'МЕНЮ'}</span>
          <span className="menu-plus" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </header>

      <div id="site-index" className={`nav-overlay ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav className="nav-list" aria-label="Разделы">
          {NAV.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}
              onClick={onClose}
            >
              <span>{item.index}</span>
              <strong>{item.label}</strong>
              <em>{item.en}</em>
            </NavLink>
          ))}
        </nav>
        <aside className="nav-aside">
          <p>
            Сейчас: PSD / {current.index} {current.label}. {current.hint}. Experimental Digital
            Architecture — пространство дизайна, технологий и идей.
          </p>
          <Mark className="nav-mark" size="100%" tone="line" />
          <Link className="mono" to="/history" onClick={onClose}>
            История проекта →
          </Link>
          <div className="nav-channels">
            {PUBLIC_CHANNELS.map((channel) => (
              <a key={channel.id} href={channel.url} target="_blank" rel="noreferrer">
                {channel.label}
              </a>
            ))}
          </div>
          <div className="nav-foot">DESIGN · TECHNOLOGY · IDEAS</div>
        </aside>
      </div>
    </>
  )
}
