/**
 * A thin lungta ribbon in the five-element order:
 * blue, white, red, green, yellow (sky, air, fire, water, earth).
 */
const COLORS = ['blue', 'white', 'red', 'green', 'yellow']

export default function PrayerFlags({ className = '' }) {
  return (
    <div className={`lungta${className ? ` ${className}` : ''}`} aria-hidden="true">
      {COLORS.map((color) => (
        <span key={color} className={`lungta-${color}`} />
      ))}
    </div>
  )
}
