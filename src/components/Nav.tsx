import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { site } from '../content/site'

const links = [
  { label: 'Work', to: '/#work' },
  { label: 'Engagements', to: '/#engagements' },
  { label: 'Notes', to: '/blog' },
  { label: 'Practice', to: '/#practice' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const close = () => setOpen(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
    <a className="skip" href="#content">
      Skip to content
    </a>
    <header className="nav">
      <div className="nav-inner">
        <Link className="brand-link" to="/" onClick={close} aria-label="StratoForge Cloud home">
          <Logo />
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={link.to === '/blog' && pathname.startsWith('/blog') ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="btn-primary" href={site.phoneHref}>
            Call {site.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            {open ? (
              <>
                <path d="M5 5l10 10" />
                <path d="M15 5L5 15" />
              </>
            ) : (
              <>
                <path d="M3 6h14" />
                <path d="M3 10h14" />
                <path d="M3 14h14" />
              </>
            )}
          </svg>
        </button>
      </div>
    </header>

      {open && (
        <nav id="mobile-menu" className="nav-menu" aria-label="Mobile">
          {links.map((link) => (
            <Link key={link.to} to={link.to} onClick={close}>
              {link.label}
            </Link>
          ))}
          <a className="btn-primary" href={site.phoneHref} onClick={close}>
            Call {site.phoneDisplay}
          </a>
        </nav>
      )}
    </>
  )
}
