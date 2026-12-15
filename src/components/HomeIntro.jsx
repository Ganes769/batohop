import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const SLIDE_MS = 7000

const SLIDES = [
  { src: '/guide/everest.webp', place: 'Everest and the Khumbu Glacier', hop: 'ktm-everest', position: 'center 40%' },
  { src: '/guide/poonhill.webp', place: 'Dawn on Poon Hill', hop: 'pkr-poonhill', position: 'center 60%' },
  { src: '/guide/langtang.webp', place: 'The Langtang Valley', hop: 'ktm-langtang', position: 'center 35%' },
  { src: '/guide/abc.webp', place: 'Machhapuchhre, above the Annapurna Sanctuary', hop: 'pkr-abc', position: '70% center' },
]

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
  )
  useEffect(() => {
    const query = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!query) return
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

export default function HomeIntro() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const playing = !paused && !reducedMotion

  // A timeout per slide, so picking one by hand restarts its full duration.
  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % SLIDES.length), SLIDE_MS)
    return () => window.clearTimeout(timer)
  }, [active, playing])

  const slide = SLIDES[active]

  return (
    <section
      className={`intro${playing ? '' : ' is-paused'}`}
      aria-labelledby="intro-title"
      style={{ '--slide-ms': `${SLIDE_MS}ms` }}
    >
      <div className="intro-slides" aria-hidden="true">
        {SLIDES.map((item, index) => (
          <img
            key={item.src}
            className={`intro-slide${index === active ? ' is-active' : ''}`}
            src={item.src}
            alt=""
            style={{ objectPosition: item.position }}
            fetchPriority={index === 0 ? 'high' : 'low'}
            decoding="async"
          />
        ))}
      </div>

      <div className="wrap intro-inner">
        <h1 id="intro-title" className="intro-title">
          <span className="intro-line-mask">
            <span>Nepal, from</span>
          </span>
          <span className="intro-line-mask">
            <span>one place</span>
          </span>
          <span className="intro-line-mask">
            <span>to the next</span>
          </span>
        </h1>
        <p className="intro-lede">
          Routes between Kathmandu, Pokhara, Chitwan, Lumbini and the Himalaya,
          with the stops along the way and sample fares for every way to travel.
        </p>
        <div className="intro-actions">
          <Link className="btn btn-primary" to={{ pathname: '/', hash: 'plan-route' }}>
            Choose your route
          </Link>
          <Link className="btn btn-light" to={{ pathname: '/', hash: 'routes' }}>
            Browse all routes
          </Link>
        </div>
      </div>

      <div className="wrap intro-footer">
        <p className="intro-caption" aria-live="polite">
          <span key={slide.src} className="intro-caption-text">
            {slide.place}
          </span>
          <Link to={`/hops/${slide.hop}`}>See how to get there</Link>
        </p>

        <div className="intro-controls">
          <ol className="intro-progress">
            {SLIDES.map((item, index) => (
              <li key={item.src}>
                <button
                  type="button"
                  aria-label={`Show photo ${index + 1}: ${item.place}`}
                  aria-current={index === active ? 'true' : undefined}
                  onClick={() => setActive(index)}
                >
                  <span
                    key={index === active ? `run-${active}` : 'idle'}
                    className={`intro-progress-fill${
                      index < active ? ' is-done' : index === active ? ' is-running' : ''
                    }`}
                  />
                </button>
              </li>
            ))}
          </ol>
          {!reducedMotion ? (
            <button
              type="button"
              className="intro-pause"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3v14H7zM14 5h3v14h-3z" />}
              </svg>
            </button>
          ) : null}
        </div>
      </div>
    </section>
  )
}
