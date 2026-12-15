import { Link } from 'react-router-dom'
import PrayerFlags from './PrayerFlags'
import Wordmark from './Wordmark'

const LINKS = [
  { hash: 'routes', label: 'Routes' },
  { hash: 'places', label: 'Places' },
  { hash: 'money', label: 'Money' },
]

export default function Nav({ overlay = false }) {
  return (
    <header className={`site-header${overlay ? ' is-overlay' : ''}`}>
      <PrayerFlags />
      <nav className="nav wrap" aria-label="Main">
        <Wordmark />
        <ul className="nav-links">
          {LINKS.map((link) => (
            <li key={link.hash}>
              <Link to={{ pathname: '/', hash: link.hash }}>{link.label}</Link>
            </li>
          ))}
        </ul>
        <Link className="btn btn-quiet nav-cta" to={{ pathname: '/', hash: 'plan' }}>
          Plan a trip
        </Link>
      </nav>
    </header>
  )
}
