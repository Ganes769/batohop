import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Nav from '../components/Nav'
import HomeIntro from '../components/HomeIntro'
import RouteHero from '../components/RouteHero'
import RouteIndex from '../components/RouteIndex'
import Places from '../components/Places'
import Practical from '../components/Practical'
import PlanTrip from '../components/PlanTrip'
import Footer from '../components/Footer'
import { useCatalog } from '../api/useCatalog'

export default function HomePage() {
  const { destinations, hops, loading, error } = useCatalog()
  const { hash } = useLocation()
  const [from, setFrom] = useState('kathmandu')
  const [to, setTo] = useState('pokhara')

  useEffect(() => {
    document.title = 'Baatohop: Nepal, from one place to the next'
  }, [])

  // Sections grow once the catalog arrives; re-align a deep link like /#plan.
  useEffect(() => {
    if (loading || !hash) return
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: 'start' })
  }, [loading, hash])

  return (
    <div className="page">
      <Nav overlay />
      <main id="main-content">
        <HomeIntro />
        {error ? (
          <div className="wrap">
            <p className="status status-error" role="alert">
              Places and routes didn’t load. Check your connection and refresh the page.
            </p>
          </div>
        ) : (
          <RouteHero
            destinations={destinations}
            hops={hops}
            from={from}
            to={to}
            onFrom={setFrom}
            onTo={setTo}
            loading={loading}
          />
        )}
        <RouteIndex destinations={destinations} hops={hops} loading={loading} />
        <Places destinations={destinations} hops={hops} />
        <Practical />
        <PlanTrip hops={hops} />
      </main>
      <Footer />
    </div>
  )
}
