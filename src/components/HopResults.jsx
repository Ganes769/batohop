import { useState } from 'react'
import { photoFor, placeById } from '../lib/routes'

const SECTIONS = [
  { id: 'along-the-way', label: 'Along the way' },
  { id: 'on-arrival', label: 'When you arrive' },
  { id: 'getting-there', label: 'Ways to go' },
]

function Fact({ children }) {
  return (
    <p className="fact">
      <span className="fact-label">Worth knowing</span>
      {children}
    </p>
  )
}

function ModeRow({ mode, open, onToggle }) {
  const panelId = `mode-${mode.id}`
  return (
    <li className={`mode${open ? ' is-open' : ''}`}>
      <h4 className="mode-heading">
        <button
          type="button"
          className="mode-toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="mode-name">
            {mode.name}
            <small>{mode.tag}</small>
          </span>
          <span className="mode-time">{mode.duration}</span>
          <span className="mode-price">
            {mode.price}
            <small>{mode.priceUsd}</small>
          </span>
          <svg className="mode-chevron" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </h4>
      <div className="mode-panel" id={panelId} hidden={!open}>
        <p className="mode-detail">{mode.detail}</p>
        <dl className="mode-meta">
          <div>
            <dt>Leaves from</dt>
            <dd>{mode.from}</dd>
          </div>
          <div>
            <dt>Arrives at</dt>
            <dd>{mode.to}</dd>
          </div>
          <div>
            <dt>Good for</dt>
            <dd>{mode.goodFor}</dd>
          </div>
        </dl>
        <div className="mode-lists">
          <div>
            <h5>Included</h5>
            <ul>
              {mode.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Budget extra for</h5>
            <ul>
              {mode.extras.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </li>
  )
}

export default function HopResults({ hop, destinations = [] }) {
  // Keyed by hop id in HopPage, so this resets when the route changes.
  const [openMode, setOpenMode] = useState(0)

  const fromPlace = placeById(destinations, hop.from)
  const toPlace = placeById(destinations, hop.to)
  const fromName = fromPlace?.name ?? hop.from
  const toName = toPlace?.name ?? hop.to

  return (
    <article className="route">
      <header className="route-hero">
        <div className="route-photos" aria-hidden="true">
          {[fromPlace, toPlace].map((place, index) =>
            place ? <img key={place.id + index} src={photoFor(place)} alt="" /> : <span key={index} />,
          )}
        </div>
        <div className="wrap route-title-wrap">
          <h1 className="route-title">
            <span>{fromName}</span>
            <span className="route-title-to">
              <span className="route-title-word">to</span> {toName}
            </span>
          </h1>
          {hop.reversed ? (
            <p className="route-reversed">Written up the other way round, with the stops in your order.</p>
          ) : null}
        </div>
      </header>

      <div className="wrap">
        <dl className="route-facts">
          <div>
            <dt>Distance</dt>
            <dd>{hop.distance}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{hop.duration}</dd>
          </div>
          <div>
            <dt>Best season</dt>
            <dd>{hop.bestSeason}</dd>
          </div>
          <div>
            <dt>Ways to go</dt>
            <dd>{hop.modes.length}</dd>
          </div>
        </dl>

        <p className="route-summary">{hop.summary}</p>

        <div className="route-body">
          <nav className="route-toc" aria-label="On this page">
            <ul>
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="route-content">
            <section id="along-the-way" aria-labelledby="along-title">
              <h2 id="along-title">Along the way</h2>
              <p className="route-lede">
                The stops between {fromName} and {toName}, in the order you reach them.
              </p>
              <ol className="stops">
                <li className="stop stop-end">
                  <span className="stop-pin" aria-hidden="true" />
                  <p className="stop-endname">Leave {fromName}</p>
                </li>
                {hop.alongTheWay.map((stop) => (
                  <li key={stop.name} className="stop">
                    <span className="stop-pin" aria-hidden="true" />
                    <p className="stop-when">{stop.when}</p>
                    <h3>{stop.name}</h3>
                    <p className="stop-detail">{stop.detail}</p>
                    {stop.do ? <p className="stop-do">{stop.do}</p> : null}
                    <ul className="stop-tags">
                      {stop.duration ? <li>{stop.duration}</li> : null}
                      {stop.cost ? <li>{stop.cost}</li> : null}
                    </ul>
                    {stop.fact ? <Fact>{stop.fact}</Fact> : null}
                  </li>
                ))}
                <li className="stop stop-end">
                  <span className="stop-pin" aria-hidden="true" />
                  <p className="stop-endname">Arrive in {toName}</p>
                </li>
              </ol>
            </section>

            <section id="on-arrival" aria-labelledby="arrival-title">
              <h2 id="arrival-title">When you arrive</h2>
              <p className="route-lede">Things worth doing in {toName}, with sample prices.</p>
              <ul className="arrival-list">
                {hop.atDestination.map((item) => {
                  const activity = typeof item === 'string' ? { name: item } : item
                  return (
                    <li key={activity.name} className="arrival">
                      <h3>{activity.name}</h3>
                      {activity.time || activity.price ? (
                        <p className="arrival-meta">
                          {activity.time ? <span>{activity.time}</span> : null}
                          {activity.price ? <span>{activity.price}</span> : null}
                        </p>
                      ) : null}
                      {activity.detail ? <p>{activity.detail}</p> : null}
                      {activity.fact ? <Fact>{activity.fact}</Fact> : null}
                    </li>
                  )
                })}
              </ul>
            </section>

            <section id="getting-there" aria-labelledby="modes-title">
              <h2 id="modes-title">Ways to go</h2>
              <p className="route-lede">
                Sample one-way prices. Open one for pickup points, what’s
                included, and what to budget extra for.
              </p>
              <div className="modes-head" aria-hidden="true">
                <span>How</span>
                <span>Time</span>
                <span>Price</span>
              </div>
              <ul className="modes">
                {hop.modes.map((mode, index) => (
                  <ModeRow
                    key={mode.id}
                    mode={mode}
                    open={openMode === index}
                    onToggle={() => setOpenMode(openMode === index ? -1 : index)}
                  />
                ))}
              </ul>
              {hop.notes ? <p className="route-notes">{hop.notes}</p> : null}
            </section>
          </div>
        </div>
      </div>
    </article>
  )
}
