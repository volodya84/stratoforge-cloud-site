import { Link } from 'react-router-dom'
import Shell from '../components/Shell'
import { site } from '../content/site'

export default function PrivacyPage() {
  return (
    <Shell>
      <article className="page-main">
        <div className="page-wrap legal">
          <h1 className="page-h1">Privacy Policy</h1>
          <p className="legal-meta">Effective date: December 7, 2026</p>
          <p>
            III LLC, doing business as StratoForge Cloud (“StratoForge Cloud,” “we,” “us,” or “our”), is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website{' '}
            <a href={site.url}>{site.url}</a> or use our services.
          </p>

          <h2>1. Information We Collect</h2>
          <h3>1.1 Information You Provide</h3>
          <p>When you contact us through forms, email, or phone, we may collect:</p>
          <ul>
            <li>Name and contact information (email address, phone number)</li>
            <li>Company name and business information</li>
            <li>Any other information you choose to provide in communications</li>
          </ul>
          <h3>1.2 Automatically Collected Information</h3>
          <p>When you visit our website, we may automatically collect:</p>
          <ul>
            <li>Device information (IP address, browser type, operating system)</li>
            <li>Usage data (pages visited, time spent, referral source)</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We use collected information to:</p>
          <ul>
            <li>Respond to inquiries and provide consulting services</li>
            <li>Send marketing communications (with your consent)</li>
            <li>Improve our website and services</li>
            <li>Comply with legal obligations</li>
            <li>Analyze website usage and performance</li>
          </ul>

          <h2>3. Information Sharing and Disclosure</h2>
          <p>We do not sell your personal information. We may share information with:</p>
          <ul>
            <li>
              <strong>Service Providers:</strong> Third-party vendors who help us operate our website and business (e.g., Vercel for hosting, Zoho Mail for email communications)
            </li>
            <li>
              <strong>Legal Requirements:</strong> When required by law or to protect our rights
            </li>
            <li>
              <strong>Business Transfers:</strong> In connection with any merger, sale of company assets, or acquisition
            </li>
          </ul>

          <h2>4. Cookies and Tracking Technologies</h2>
          <p>We use cookies and similar technologies to enhance your experience. You can control cookie settings through your browser. Types of cookies we use:</p>
          <ul>
            <li><strong>Essential Cookies:</strong> Required for website functionality</li>
            <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our site</li>
            <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements (if applicable)</li>
          </ul>

          <h2>5. Data Retention</h2>
          <p>
            We retain your personal information only as long as necessary for the purposes outlined in this Privacy Policy, or as required by law. When information is no longer needed, we securely delete or anonymize it.
          </p>

          <h2>6. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your information from unauthorized access, disclosure, alteration, or destruction. However, no internet transmission is completely secure, and we cannot guarantee absolute security.
          </p>

          <h2>7. Your Privacy Rights</h2>
          <p>Depending on your location, you may have the following rights:</p>
          <ul>
            <li><strong>Access:</strong> Request access to your personal information</li>
            <li><strong>Correction:</strong> Request correction of inaccurate information</li>
            <li><strong>Deletion:</strong> Request deletion of your personal information</li>
            <li><strong>Opt-Out:</strong> Opt out of marketing communications</li>
            <li><strong>Data Portability:</strong> Request a copy of your data in a portable format</li>
          </ul>
          <p>
            To exercise these rights, contact us at <a href={site.emailHref}>{site.email}</a>.
          </p>

          <h2>8. U.S. State Privacy Rights</h2>
          <p>
            Residents of California, Virginia, Colorado, Connecticut, and other U.S. states with comprehensive privacy laws have specific rights, including the right to know what personal information is collected, opt out of the sale of personal information (we do not sell personal information), and request deletion of personal information.
          </p>

          <h2>9. Children’s Privacy</h2>
          <p>Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children.</p>

          <h2>10. International Users</h2>
          <p>
            Our services are operated from the United States. If you are accessing our services from outside the United States, please be aware that your information may be transferred to, stored, and processed in the United States.
          </p>

          <h2>11. Changes to This Privacy Policy</h2>
          <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date.</p>

          <h2>12. Contact Us</h2>
          <p>If you have questions or concerns about this Privacy Policy, please contact us:</p>
          <p>
            <strong>{site.legalName}</strong>
            <br />
            Email: <a href={site.emailHref}>{site.email}</a>
            <br />
            Phone: <a href={site.phoneHref}>{site.phoneDisplay}</a>
          </p>
          <p className="page-follow">
            <Link to="/">Home</Link>
            <span aria-hidden="true"> · </span>
            <Link to="/terms">Terms of Service</Link>
          </p>
        </div>
      </article>
    </Shell>
  )
}
