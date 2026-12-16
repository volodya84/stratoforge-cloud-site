import type { ReactElement } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Shell from '../components/Shell'
import { postBySlug, site, type PostSlug } from '../content/site'
import AssessmentBody from './posts/AssessmentBody'
import CutoverBody from './posts/CutoverBody'
import VmSeriesBody from './posts/VmSeriesBody'

const bodies: Record<PostSlug, () => ReactElement> = {
  'network-assessment': AssessmentBody,
  'vm-series-placement': VmSeriesBody,
  'migration-cutover': CutoverBody,
}

export default function BlogPostPage() {
  const { slug = '' } = useParams()
  const post = postBySlug(slug)
  if (!post) return <Navigate to="/blog" replace />
  const Body = bodies[post.slug]

  return (
    <Shell>
      <article className="page-main">
        <div className="page-wrap prose">
          <p className="kicker">{post.eyebrow}</p>
          <h1 className="page-h1">{post.title}</h1>
          <p className="legal-meta">{post.date} · StratoForge Cloud</p>
          <Body />
          <p className="page-follow">
            <Link to="/blog">All notes</Link>
            <span aria-hidden="true"> · </span>
            <a href={site.phoneHref}>Call {site.phoneDisplay}</a>
            <span aria-hidden="true"> · </span>
            <a href={site.emailHref}>{site.email}</a>
          </p>
        </div>
      </article>
    </Shell>
  )
}
