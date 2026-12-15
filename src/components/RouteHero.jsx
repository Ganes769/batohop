import { Link } from 'react-router-dom'
import { connectionsOf, findRoute, joinList, photoFor, placeById } from '../lib/routes'

function PlacePicker({ label, value, places, onChange }) {
  const current = placeById(places, value)
  return (
    <label className="picker">
      <span className="sr-only">{label}</span>
      <span className="picker-text" aria-hidden="true">
        {current?.name ?? 'Choose a place'}
        <svg className="picker-caret" viewBox="0 0 24 24">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {places.map((place) => (
          <option key={place.id} value={place.id}>
            {place.name}
          </option>
        ))}
      </select>
    </label>
  )
}

function RouteAnswer({ route, from, to, destinations, hops, onPick }) {
  if (from === to) {
    return <p className="answer-copy">Pick two different places to see the route.</p>
  }

  if (!route) {
    const fromPlace = placeById(destinations, from)
    const options = connectionsOf(hops, from)
      .map((id) => placeById(destinations, id))
      .filter(Boolean)
    return (
      <div className="answer">
        <p className="answer-copy">
          We haven’t written up this route yet. From {fromPlace?.name}, you can go to:
        </p>
        <div className="answer-alts">
          {options.map((place) => (
            <button key={place.id} type="button" className="chip" onClick={() => onPick(place.id)}>
              {place.name}
            </button>
          ))}
        </div>
      </div>
    )
  }

  const { hop } = route
  return (
    <div className="answer">
      <dl className="answer-facts">
        <div>
          <dt>Distance</dt>
          <dd>{hop.distance}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{hop.duration}</dd>
        </div>
      </dl>
      <p className="answer-modes">
        {hop.modes.length} ways to go: {joinList(hop.modes.map((mode) => mode.name.toLowerCase()))}.
      </p>
    </div>
  )
}

export default function RouteHero({ destinations, hops, from, to, onFrom, onTo, loading }) {
  const route = findRoute(hops, from, to)
  const toPlace = placeById(destinations, to)

  return (
    <section className="hero" id="plan-route" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-main">
          <h2 id="hero-title" className="hero-intro">
            Where are you going in Nepal?
          </h2>

          {loading ? (
            <p className="hero-sentence hero-sentence-loading" aria-live="polite">
              Loading places…
            </p>
          ) : (
            <div className="hero-sentence">
              <PlacePicker label="From" value={from} places={destinations} onChange={onFrom} />
              <span className="hero-to">
                <span className="hero-to-word">to</span>
                <PlacePicker label="To" value={to} places={destinations} onChange={onTo} />
              </span>
            </div>
          )}

          {!loading ? (
            <div aria-live="polite">
              <RouteAnswer
                route={route}
                from={from}
                to={to}
                destinations={destinations}
                hops={hops}
                onPick={onTo}
              />
            </div>
          ) : null}

          <div className="hero-actions">
            {route ? (
              <Link className="btn btn-primary" to={`/hops/${route.id}`}>
                See the full route
              </Link>
            ) : null}
            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => {
                onFrom(to)
                onTo(from)
              }}
              disabled={loading}
            >
              <svg className="btn-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7" />
              </svg>
              Swap direction
            </button>
          </div>
        </div>

        <figure className="hero-photo">
          {toPlace ? (
            <>
              <img
                key={toPlace.id}
                src={photoFor(toPlace)}
                alt={`${toPlace.name}, Nepal`}
                width="1100"
                height="825"
              />
              <figcaption>
                <strong>{toPlace.name}</strong>
                <span>{toPlace.kicker}</span>
              </figcaption>
            </>
          ) : null}
        </figure>
      </div>
    </section>
  )
}
