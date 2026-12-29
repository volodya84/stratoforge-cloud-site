import { Link } from 'react-router-dom'
import Shell from '../components/Shell'
import AssessmentSheet from '../components/AssessmentSheet'
import { posts, site } from '../content/site'

const work = [
  {
    title: 'Network security assessment',
    body: 'A written review of an AWS, Azure, or hybrid network. The packet is a current-state diagram, findings with a recommendation on each, and a remediation sequence.',
  },
  {
    title: 'Migration design and build',
    body: 'A defined set of workloads moves to AWS or Azure. Network, identity, DNS, and rollback are decided before cutover day, then built.',
  },
  {
    title: 'Palo Alto in the cloud',
    body: 'VM-Series placement, security policy, and the logging that shows which flows the firewall sees. Prisma Cloud joins the engagement when posture across accounts is in scope.',
  },
  {
    title: 'AI workload readiness',
    body: 'A review of identity, data paths, and network controls before an AI system is placed in the environment. Agent design and build is the work of StratoForge AI.',
  },
]

const steps = [
  {
    n: '01',
    kicker: 'Discovery',
    title: 'Map the environment',
    body: 'We write down the current network, the constraints, and the outcome this engagement has to produce.',
  },
  {
    n: '02',
    kicker: 'Design and build',
    title: 'Make the change',
    body: 'Architecture and implementation travel together, with the diagram and the change list kept current as the work proceeds.',
  },
  {
    n: '03',
    kicker: 'Handoff',
    title: 'Leave it runnable',
    body: 'Validation, a runbook, and a working session with the people who will operate the environment.',
  },
]

export default function HomePage() {
  return (
    <Shell>
      <section className="hero">
        <div className="hero-grid">
          <div>
            <p className="kicker">Infrastructure practice of III LLC</p>
            <h1 className="hero-title">AWS, Azure, and Palo Alto networks, handed over in writing.</h1>
            <p className="hero-sub">
              StratoForge Cloud designs and builds the network. An engagement ends with a diagram, a findings list, and infrastructure your operators can run.
            </p>
            <div className="hero-actions">
              <a className="btn-primary" href={site.phoneHref}>
                Call {site.phoneDisplay}
              </a>
              <a className="text-link" href={site.emailHref}>
                Email the practice
              </a>
            </div>
          </div>
          <AssessmentSheet />
        </div>
      </section>

      <section className="platforms" aria-label="Platforms in the practice">
        <div className="platforms-row">
          <span className="platforms-label">In the practice</span>
          <span>AWS</span>
          <span>Azure</span>
          <span>Palo Alto VM-Series</span>
          <span>Prisma Cloud</span>
          <span>Terraform</span>
        </div>
      </section>

      <section className="section" id="work">
        <div className="container">
          <div className="section-head">
            <p className="section-label">Work</p>
            <h2 className="section-title">Four engagements, each with a named deliverable.</h2>
            <p className="lede">
              Every engagement has a written scope. The sample sheet above is the shape of the assessment drawing. Your environment replaces the example addresses.
            </p>
          </div>
          <div className="spec">
            {work.map((item) => (
              <div className="spec-row" key={item.title}>
                <h3>{item.title}</h3>
                <p>
                  {item.body}
                  {item.title === 'AI workload readiness' && (
                    <>
                      {' '}
                      <a href={site.sisterHref} target="_blank" rel="noopener noreferrer">
                        Visit {site.sisterName}
                      </a>
                      .
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="engagements">
        <div className="container">
          <div className="section-head">
            <p className="section-label">Engagements</p>
            <h2 className="section-title">How a piece of work moves.</h2>
          </div>
          <ol className="rail">
            {steps.map((step) => (
              <li key={step.n}>
                <span className="rail-mark">{step.n}</span>
                <p className="rail-role">{step.kicker}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="practice">
        <div className="container split">
          <div>
            <p className="section-label">Practice</p>
            <h2 className="section-title">The infrastructure side of StratoForge.</h2>
            <p className="lede">
              StratoForge Cloud is operated by III LLC. The practice has about 19 years in network and cloud security, holds PCNSE and AWS Solutions Architect certifications, and is an AWS Certified Partner. Clients are served remotely across the United States.
            </p>
            <p className="lede">
              <Link to="/#contact">Talk with the practice</Link>
              {' '}or read the{' '}
              <Link to="/blog">notes</Link>.
            </p>
          </div>
          <aside className="sister">
            <p className="section-label">Sister practice</p>
            <h3>StratoForge AI</h3>
            <p>
              StratoForge AI builds agent systems for community banks, registered investment advisors, and medical practices. When the work is an agent, that engagement lives there.
            </p>
            <a className="text-link" href={site.sisterHref} target="_blank" rel="noopener noreferrer">
              Open stratoforge.ai
            </a>
          </aside>
        </div>
      </section>

      <section className="section section-alt" id="notes">
        <div className="container">
          <div className="section-head">
            <p className="section-label">Notes</p>
            <h2 className="section-title">Short notes from the same work.</h2>
          </div>
          <div className="note-list">
            {posts.map((post) => (
              <article key={post.slug} id={post.legacyId} className="note-row">
                <p className="note-kicker">{post.eyebrow}</p>
                <h3>
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="container contact-grid">
          <div>
            <p className="section-label">Contact</p>
            <h2 className="section-title">Call or email with the environment and the outcome.</h2>
            <p className="lede">We reply with a time to talk. The practice serves clients remotely across the United States.</p>
            <p className="lede">
              <a href={site.notesForm} target="_blank" rel="noopener noreferrer">
                Request the security notes
              </a>{' '}
              if you want a short read before the call. The form is how that packet is sent.
            </p>
          </div>
          <ul className="directory">
            <li>
              <span>Phone</span>
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
            </li>
            <li>
              <span>Email</span>
              <a href={site.emailHref}>{site.email}</a>
            </li>
            <li>
              <span>Chat</span>
              <a href={site.chatHref} target="_blank" rel="noopener noreferrer">Open the support chat</a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">StratoForge Cloud</a>
            </li>
            <li>
              <span>X</span>
              <a href={site.x} target="_blank" rel="noopener noreferrer">@StratoForge</a>
            </li>
          </ul>
        </div>
      </section>
    </Shell>
  )
}
