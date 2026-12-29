import { Link } from 'react-router-dom'

export default function AssessmentBody() {
  return (
    <>
      <p>
        A network security assessment from this practice is a packet with four parts. The{' '}
        <Link to="/#sample">sample sheet on the homepage</Link> is the shape of the drawing. A client packet uses the live addresses, route tables, and account layout.
      </p>
      <h2>Current-state diagram</h2>
      <p>
        One drawing of how traffic actually moves: the edge, the inspection point if one exists, the application tier, the data tier, and egress. Identity paths that can reach those tiers are on the same sheet or the sheet beside it.
      </p>
      <h2>Findings</h2>
      <p>
        Each finding is an observation and a recommendation, written so an operator can act on it. The homepage sample is one finding: app-to-data traffic allowed by a security group, with VM-Series recommended on that path.
      </p>
      <h2>Remediation sequence</h2>
      <p>
        The findings are ordered. The sequence says what changes first, what depends on that change, and what can wait for a later window. It is the working list for the build, when the engagement continues past the assessment.
      </p>
      <h2>Runbook</h2>
      <p>
        The last part is for the people who will operate the environment: where the policy lives, which logs answer “which flow was permitted,” and who to call when a route changes. The runbook is part of the handoff, along with a working session.
      </p>
    </>
  )
}
