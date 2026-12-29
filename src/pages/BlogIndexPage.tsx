import { Link } from 'react-router-dom'
import Shell from '../components/Shell'
import { posts, site } from '../content/site'

export default function BlogIndexPage() {
  return (
    <Shell>
      <article className="page-main">
        <div className="page-wrap">
          <p className="kicker">Notes</p>
          <h1 className="page-h1">Field notes on the work.</h1>
          <p className="page-lead">
            Three short notes: what an assessment packet contains, where VM-Series sits in a VPC, and the list we use on cutover day.
          </p>
          <div className="note-list">
            {posts.map((post) => (
              <article key={post.slug} id={post.legacyId} className="note-row">
                <p className="note-kicker">
                  {post.eyebrow}
                  <span> · {post.date}</span>
                </p>
                <h2>
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.description}</p>
                <Link className="text-link" to={`/blog/${post.slug}`}>
                  Read the note
                </Link>
              </article>
            ))}
          </div>
          <p className="page-lead page-follow">
            <a href={site.notesForm} target="_blank" rel="noopener noreferrer">
              Request the security notes
            </a>
            , or <Link to="/#contact">contact the practice</Link>.
          </p>
        </div>
      </article>
    </Shell>
  )
}
