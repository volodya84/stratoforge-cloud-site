import type { ReactNode } from 'react'
import Nav from './Nav'
import Footer from './Footer'

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <Nav />
      <main id="content">{children}</main>
      <Footer />
    </div>
  )
}
