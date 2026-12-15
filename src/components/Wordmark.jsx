import { Link } from 'react-router-dom'

export default function Wordmark() {
  return (
    <Link className="wordmark" to="/" aria-label="Baatohop home">
      <svg className="wordmark-mark" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M7 24C11 24 11 8 16 8s5 16 9 16" fill="none" />
        <circle cx="7" cy="24" r="3.2" />
        <circle cx="25" cy="24" r="3.2" />
      </svg>
      <span className="wordmark-text">Baatohop</span>
      <span className="wordmark-ne" lang="ne">
        बाटो
      </span>
    </Link>
  )
}
