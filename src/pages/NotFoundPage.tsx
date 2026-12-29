import { Link } from 'react-router-dom'
import Shell from '../components/Shell'

export default function NotFoundPage() {
  return (
    <Shell>
      <section className="page-main">
        <div className="page-wrap">
          <p className="kicker">404</p>
          <h1 className="page-h1">This address has no page.</h1>
          <p className="page-lead">The home page, the notes, and the contact section are linked below.</p>
          <div className="hero-actions">
            <Link className="btn-primary" to="/">
              Go to the home page
            </Link>
            <Link className="text-link" to="/blog">
              Read the notes
            </Link>
            <Link className="text-link" to="/#contact">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  )
}
