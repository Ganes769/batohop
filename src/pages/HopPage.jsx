import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Nav from '../components/Nav'
import HopResults from '../components/HopResults'
import Footer from '../components/Footer'
import { api } from '../api/client'
import { useCatalog } from '../api/useCatalog'
import { groupByOrigin, placeById } from '../lib/routes'

export default function HopPage() {
  const { hopId } = useParams()
  const { destinations, hops } = useCatalog()
  const [state, setState] = useState({ id: null, hop: null, status: 'loading' })

  useEffect(() => {
    let active = true
    api
      .hop(hopId)
      .then((hop) => active && setState({ id: hopId, hop, status: 'ready' }))
      .catch(() => active && setState({ id: hopId, hop: null, status: 'missing' }))
    return () => {
      active = false
    }
  }, [hopId])

  const status = state.id === hopId ? state.status : 'loading'
  const nameOf = (id) => placeById(destinations, id)?.name ?? id
  const pageTitle =
    status === 'ready' && state.hop
      ? `${nameOf(state.hop.from)} to ${nameOf(state.hop.to)} | Baatohop`
      : 'Baatohop'

  useEffect(() => {
    document.title = pageTitle
  }, [pageTitle])

  return (
    <div className="page">
      <Nav />
      <main id="main-content">
        {status === 'loading' ? (
          <div className="wrap route-pending">
            <p className="status" role="status">
              Loading the route…
            </p>
          </div>
        ) : null}

        {status === 'ready' ? (
          <HopResults key={hopId} hop={state.hop} destinations={destinations} />
        ) : null}

        {status === 'missing' ? (
          <div className="wrap route-pending">
            <h1 className="route-missing-title">We don’t have that route yet</h1>
            <p className="status">
              Pick one of the routes below, or choose two places on the home page.
            </p>
            <Link className="btn btn-primary" to="/">
              Choose two places
            </Link>
          </div>
        ) : null}

        <section className="section section-tint" aria-labelledby="more-title">
          <div className="wrap">
            <h2 id="more-title" className="more-title">
              Other routes
            </h2>
            <div className="more-groups">
              {groupByOrigin(hops).map((group) => (
                <div key={group.from}>
                  <h3 className="route-group-title">From {nameOf(group.from)}</h3>
                  <ul className="more-list">
                    {group.hops.map((item) => (
                      <li key={item.id}>
                        <Link
                          to={`/hops/${item.id}`}
                          aria-current={
                            hopId === item.id || hopId === `${item.id}-return`
                              ? 'page'
                              : undefined
                          }
                        >
                          {nameOf(item.to)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
