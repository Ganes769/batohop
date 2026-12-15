import { Link } from 'react-router-dom'
import { groupByOrigin, placeById } from '../lib/routes'

export default function RouteIndex({ destinations, hops, loading }) {
  const groups = groupByOrigin(hops)

  return (
    <section className="section" id="routes" aria-labelledby="routes-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="routes-title">Every route we cover</h2>
          <p>
            Each one is written up with the stops along the way, what to do when
            you arrive, and sample fares for every way to travel. All of them
            work in reverse too.
          </p>
        </div>

        {loading ? <p className="status">Loading routes…</p> : null}

        <div className="route-groups">
          {groups.map((group) => (
            <div key={group.from} className="route-group">
              <h3 className="route-group-title">
                From {placeById(destinations, group.from)?.name ?? group.from}
              </h3>
              <ul className="route-list">
                {group.hops.map((hop) => (
                  <li key={hop.id}>
                    <Link className="route-row" to={`/hops/${hop.id}`}>
                      <span className="route-row-name">
                        {placeById(destinations, hop.to)?.name ?? hop.to}
                      </span>
                      <span className="route-row-time">{hop.duration}</span>
                      <span className="route-row-modes">
                        {hop.modes.length} ways to go
                      </span>
                      <svg className="route-row-arrow" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
