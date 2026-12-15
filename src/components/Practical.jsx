import { useEffect, useState } from 'react'
import { api } from '../api/client'

const CURRENCIES = [
  { code: 'USD', label: 'US dollars', key: 'usdToNpr' },
  { code: 'GBP', label: 'British pounds', key: 'gbpToNpr' },
]

const ESSENTIALS = [
  {
    title: 'Carry cash',
    detail: 'ATMs thin out after Pokhara. Tea houses and jeeps still prefer rupee notes.',
  },
  {
    title: 'Visa on arrival',
    detail:
      'Most passports get a Nepal visa when landing at Tribhuvan. Bring US dollars in cash and a passport photo.',
  },
  {
    title: 'Best months',
    detail:
      'October to November and March to April are best for highways, treks to ABC, and Lumbini.',
  },
  {
    title: 'Leave buffer days',
    detail:
      'Fog cancels domestic flights. Don’t book your international flight for the morning you come down from the mountains.',
  },
]

function formatNpr(value) {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value)
}

export default function Practical() {
  const [amount, setAmount] = useState('100')
  const [code, setCode] = useState('USD')
  const [rates, setRates] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true
    api
      .rates()
      .then((data) => {
        if (!active) return
        setRates(data)
        setStatus('ready')
      })
      .catch(() => active && setStatus('error'))
    return () => {
      active = false
    }
  }, [])

  const currency = CURRENCIES.find((item) => item.code === code)
  const rate = rates?.[currency.key]
  const value = Number.parseFloat(amount)
  const npr = rate && !Number.isNaN(value) ? value * rate : null

  return (
    <section className="section" id="money" aria-labelledby="money-title">
      <div className="wrap practical">
        <div className="converter">
          <h2 id="money-title">What it costs in rupees</h2>
          <p className="converter-lede">
            Fares on Baatohop are in Nepali rupees (NPR). Convert what you’re
            bringing.
          </p>

          <div className="converter-panel">
            <fieldset className="segmented">
              <legend className="sr-only">Currency</legend>
              {CURRENCIES.map((item) => (
                <label key={item.code}>
                  <input
                    type="radio"
                    name="currency"
                    value={item.code}
                    checked={code === item.code}
                    onChange={() => setCode(item.code)}
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </fieldset>

            <label className="converter-input">
              <span className="sr-only">Amount in {currency.label}</span>
              <span className="converter-symbol" aria-hidden="true">
                {code === 'USD' ? '$' : '£'}
              </span>
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
              />
            </label>

            <output className="converter-result" aria-live="polite">
              <span className="converter-npr">
                {npr != null ? formatNpr(npr) : '—'}
              </span>
              <span className="converter-unit">rupees</span>
            </output>

            <p className="converter-note">
              {status === 'loading' ? 'Loading today’s rates…' : null}
              {status === 'error'
                ? 'Rates aren’t available right now. Try again in a minute.'
                : null}
              {status === 'ready' && rate
                ? `1 ${code} is about ${formatNpr(rate)} rupees. ${
                    rates.source === 'sample'
                      ? 'These are sample rates, so check at the bank or exchange.'
                      : `Rates from ${rates.source}.`
                  }`
                : null}
            </p>
          </div>
        </div>

        <div className="essentials">
          <h2>Before you go</h2>
          <dl className="essentials-list">
            {ESSENTIALS.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
