import Wordmark from './Wordmark'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div>
          <Wordmark />
          <p className="footer-line">Nepal, from one place to the next.</p>
        </div>
        <p className="footer-note">
          Fares are sample 2026 figures. Reconfirm with the operator before you
          travel.
        </p>
      </div>
    </footer>
  )
}
