import { Link } from 'react-router-dom'
import { PUBLIC_CHANNELS, site } from '../../data/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      <span>
        © {site.year} {site.name.toUpperCase()}
        {' · '}
        <Link to="/history">История</Link>
      </span>
      <nav className="footer-channels" aria-label="Площадки">
        {PUBLIC_CHANNELS.map((channel) => (
          <a key={channel.id} href={channel.url} target="_blank" rel="noreferrer">
            {channel.label}
          </a>
        ))}
      </nav>
      <span>{site.concept.toUpperCase()}</span>
    </footer>
  )
}
