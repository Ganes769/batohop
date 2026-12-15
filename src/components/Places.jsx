import { Link } from 'react-router-dom'
import { hopForPlace, photoFor } from '../lib/routes'

export default function Places({ destinations, hops }) {
  return (
    <section className="section section-tint" id="places" aria-labelledby="places-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="places-title">Ten places, from the Terai to the high Himalaya</h2>
          <p>
            Jungle in Chitwan, the Buddha’s birthplace at Lumbini, lakes in
            Pokhara, and base camps under Annapurna and Everest. Pick one to see
            how to get there.
          </p>
        </div>

        <ul className="place-grid">
          {destinations.map((place) => {
            const hop = hopForPlace(hops, place.id)
            const body = (
              <>
                <img
                  src={photoFor(place)}
                  alt=""
                  loading="lazy"
                  width="1100"
                  height="825"
                />
                <span className="place-name">{place.name}</span>
                <span className="place-region">{place.region}</span>
                <span className="place-kicker">{place.kicker}</span>
              </>
            )
            return (
              <li key={place.id} className="place">
                {hop ? (
                  <Link to={`/hops/${hop.id}`} className="place-link">
                    {body}
                  </Link>
                ) : (
                  <div className="place-link">{body}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
