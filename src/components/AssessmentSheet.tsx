import { useState } from 'react'

type View = 'current' | 'proposed'

export default function AssessmentSheet() {
  const [view, setView] = useState<View>('current')
  const proposed = view === 'proposed'

  return (
    <figure className="sheet" id="sample">
      <div className="sheet-bar">
        <div>
          <p className="sheet-kicker">
            <span>StratoForge Cloud ·</span> <span>Assessment excerpt</span>
          </p>
          <p className="sheet-title">
            <span>Sheet 02 ·</span> <span>Trust boundaries</span>
          </p>
        </div>
        <span className="sheet-tag">Example</span>
      </div>

      <div className="sheet-meta">
        <span>Example environment</span>
        <span>us-east-1a</span>
        <span>VPC 10.0.0.0/16</span>
      </div>

      <div className="sheet-switch" role="group" aria-label="Assessment drawing">
        <button type="button" aria-pressed={!proposed} onClick={() => setView('current')}>
          Current
        </button>
        <button type="button" aria-pressed={proposed} onClick={() => setView('proposed')}>
          Proposed
        </button>
      </div>

      <div className="drawing" data-view={view}>
        <div className="zone">
          <span className="zone-k">Edge</span>
          <div className="nodes">
            <span className="node">Internet gateway</span>
            <span className="node">Application load balancer</span>
          </div>
        </div>

        <div className="spine" aria-hidden="true">
          <span>ingress</span>
        </div>

        <div className="vpc">
          <p className="vpc-label">VPC 10.0.0.0/16</p>

          <div className="zone zone-fw">
            <span className="zone-k">Inspection</span>
            <div className="nodes">
              <span className="node node-fw">Palo Alto VM-Series</span>
            </div>
          </div>

          <div className="spine spine-mid" aria-hidden="true">
            <span>{proposed ? 'inspected to app' : 'to app tier'}</span>
          </div>

          <div className="tiers">
            <span className="zone-k tier-app">App</span>
            <span className="node tier-app-node">10.0.2.0/24</span>
            <div className={proposed ? 'ew ew-live' : 'ew'}>
              <span>{proposed ? 'via VM-Series' : 'security group'}</span>
            </div>
            <span className="zone-k tier-data">Data</span>
            <span className="node tier-data-node">10.0.3.0/24</span>
          </div>

          <div className="zone zone-egress">
            <span className="zone-k">Egress</span>
            <div className="nodes">
              <span className="node">NAT gateway</span>
              <span className="node">S3 gateway endpoint</span>
            </div>
          </div>
        </div>

        <ul className="legend">
          <li><i className="swatch swatch-live" /> Inspected path</li>
          <li><i className="swatch swatch-sg" /> Security group</li>
        </ul>
      </div>

      <figcaption className="findings">
        <div>
          <p className="finding-label">Observation</p>
          <p>
            {proposed
              ? 'The proposed path sends app-to-data traffic through VM-Series, and the security group stays as the coarse allow-list.'
              : 'App-to-data traffic is permitted by a security group. VM-Series is on the ingress path. The east-west path is the security group alone.'}
          </p>
        </div>
        <div>
          <p className="finding-label">Recommendation</p>
          <p>
            Place VM-Series interfaces on the app and data tiers. Point those route tables at the firewall. Log every permitted flow.
          </p>
        </div>
      </figcaption>
      <p className="sheet-foot">Drawn for this page. A client assessment replaces these addresses with the live environment.</p>
    </figure>
  )
}
