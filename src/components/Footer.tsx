import { Link } from 'react-router-dom'
import Logo from './Logo'
import { site } from '../content/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>Infrastructure practice of III LLC. AWS, Azure, and Palo Alto networks, handed over in writing.</p>
        </div>
        <div>
          <h2>On this site</h2>
          <ul>
            <li><Link to="/#work">Work</Link></li>
            <li><Link to="/#engagements">Engagements</Link></li>
            <li><Link to="/blog">Notes</Link></li>
            <li><Link to="/#practice">Practice</Link></li>
          </ul>
        </div>
        <div>
          <h2>Reach the practice</h2>
          <ul>
            <li><a href={site.phoneHref}>{site.phoneDisplay}</a></li>
            <li><a href={site.emailHref}>{site.email}</a></li>
            <li><a href={site.chatHref} target="_blank" rel="noopener noreferrer">Support chat</a></li>
            <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={site.x} target="_blank" rel="noopener noreferrer">X</a></li>
          </ul>
        </div>
        <div>
          <h2>Related</h2>
          <ul>
            <li><a href={site.sisterHref} target="_blank" rel="noopener noreferrer">{site.sisterName}</a></li>
            <li><Link to="/privacy">Privacy</Link></li>
            <li><Link to="/terms">Terms</Link></li>
          </ul>
        </div>
      </div>
      <p className="footer-base">© 2026 {site.legalName}. All rights reserved.</p>
    </footer>
  )
}
