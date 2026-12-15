import { useState } from 'react'

export default function PlanTrip({ hops = [] }) {
  const [sent, setSent] = useState(false)

  return (
    <section className="plan" id="plan" aria-labelledby="plan-title">
      <div className="wrap plan-inner">
        <div className="plan-copy">
          <h2 id="plan-title">Want us to plan it with you?</h2>
          <p>
            A jeep with stops in Chitwan, a guide to Annapurna Base Camp, a
            flight to Bhairahawa for Lumbini. Tell us the route and we’ll put the
            whole trip together with a real quote.
          </p>
        </div>

        {sent ? (
          <p className="plan-thanks" role="status">
            Thanks. We’ll reply by email with a route, a way to travel, and a
            quote.
          </p>
        ) : (
          <form
            className="plan-form"
            onSubmit={(event) => {
              event.preventDefault()
              setSent(true)
            }}
          >
            <label>
              <span>Your name</span>
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label className="plan-wide">
              <span>Route</span>
              <select name="hop" defaultValue="ktm-pkr">
                {hops.map((hop) => (
                  <option key={hop.id} value={hop.id}>
                    {hop.title.replace('→', 'to')}
                  </option>
                ))}
              </select>
            </label>
            <button className="btn btn-primary plan-wide" type="submit">
              Ask for a quote
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
