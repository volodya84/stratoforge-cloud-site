import { Link } from 'react-router-dom'
import Shell from '../components/Shell'
import { site } from '../content/site'

export default function TermsPage() {
  return (
    <Shell>
      <article className="page-main">
        <div className="page-wrap legal">
          <h1 className="page-h1">Terms of Service</h1>
          <p className="legal-meta">Effective date: December 7, 2026</p>
          <p>
            These Terms of Service (“Terms”) govern your use of the website <a href={site.url}>{site.url}</a> and services provided by III LLC, doing business as StratoForge Cloud (“StratoForge Cloud,” “we,” “us,” or “our”). By accessing or using our website and services, you agree to be bound by these Terms.
          </p>

          <h2>1. Services</h2>
          <p>
            StratoForge Cloud provides business-to-business (B2B) cloud consulting, network security consulting, and AI consulting services. Specific service engagements are governed by separate statements of work (SOWs) or service agreements entered into between StratoForge Cloud and the client.
          </p>

          <h2>2. Use of Website</h2>
          <h3>2.1 Permitted Use</h3>
          <p>You may use our website for lawful purposes only. You agree not to:</p>
          <ul>
            <li>Violate any applicable laws or regulations</li>
            <li>Infringe on the intellectual property rights of StratoForge Cloud or third parties</li>
            <li>Transmit malicious code, viruses, or harmful content</li>
            <li>Attempt unauthorized access to our systems or networks</li>
            <li>Use automated tools (bots, scrapers) without our written permission</li>
          </ul>
          <h3>2.2 Account Security</h3>
          <p>
            If you create an account or access restricted areas, you are responsible for maintaining the confidentiality of your credentials and for all activities under your account.
          </p>

          <h2>3. Intellectual Property</h2>
          <p>
            All content on this website, including text, graphics, logos, images, and software, is the property of III LLC dba StratoForge Cloud or its licensors and is protected by U.S. and international copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works without our express written permission.
          </p>
          <p>Work product, deliverables, and intellectual property created under a service engagement are governed by the applicable SOW or service agreement.</p>

          <h2>4. Confidentiality</h2>
          <p>
            In the course of providing services, both parties may have access to confidential information. Confidentiality obligations are detailed in separate non-disclosure agreements (NDAs) or service agreements. Unless otherwise agreed in writing:
          </p>
          <ul>
            <li>Confidential information will be used solely for the purpose of the engagement</li>
            <li>Confidential information will not be disclosed to third parties without written consent</li>
            <li>Both parties will take reasonable measures to protect confidential information</li>
          </ul>

          <h2>5. Limitation of Liability</h2>
          <p className="legal-caps">
            TO THE MAXIMUM EXTENT PERMITTED BY LAW, STRATOFORGE CLOUD SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, OR BUSINESS INTERRUPTION, ARISING OUT OF OR RELATED TO:
          </p>
          <ul>
            <li>Your use of or inability to use our website or services</li>
            <li>Unauthorized access to or alteration of your data</li>
            <li>Any third-party content or conduct on our website</li>
          </ul>
          <p className="legal-caps">
            IN NO EVENT SHALL STRATOFORGE CLOUD’S TOTAL LIABILITY EXCEED THE AMOUNT PAID BY YOU TO STRATOFORGE CLOUD IN THE SIX (6) MONTHS PRECEDING THE CLAIM.
          </p>
          <p>
            Some jurisdictions do not allow the exclusion or limitation of liability for consequential or incidental damages, so the above limitation may not apply to you.
          </p>

          <h2>6. Disclaimers</h2>
          <p className="legal-caps">
            OUR WEBSITE AND SERVICES ARE PROVIDED “AS IS” AND “AS AVAILABLE” WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
          </p>
          <p>We do not warrant that:</p>
          <ul>
            <li>Our website will be uninterrupted, secure, or error-free</li>
            <li>Information provided is accurate, complete, or current</li>
            <li>Defects will be corrected</li>
          </ul>

          <h2>7. Indemnification</h2>
          <p>
            You agree to indemnify, defend, and hold harmless StratoForge Cloud, its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses arising out of or related to your use of our website or services, your violation of these Terms, or your violation of any rights of another.
          </p>

          <h2>8. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not responsible for the content, privacy practices, or availability of third-party sites. Access to third-party links is at your own risk.
          </p>

          <h2>9. Termination</h2>
          <p>
            We reserve the right to suspend or terminate your access to our website at any time, with or without notice, for any reason, including but not limited to violation of these Terms.
          </p>

          <h2>10. Governing Law and Dispute Resolution</h2>
          <p>
            These Terms are governed by the laws of the State of Wyoming, United States, without regard to its conflict of law provisions. Any disputes arising out of or related to these Terms or our services shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association, except where prohibited by law. You agree to waive any right to a jury trial.
          </p>
          <p>
            Either party may seek injunctive or other equitable relief in a court of competent jurisdiction to prevent the actual or threatened infringement, misappropriation, or violation of intellectual property rights or confidential information.
          </p>

          <h2>11. Changes to These Terms</h2>
          <p>
            We may update these Terms from time to time. Changes will be posted on this page with an updated effective date. Your continued use of our website after changes are posted constitutes your acceptance of the revised Terms.
          </p>

          <h2>12. Severability</h2>
          <p>
            If any provision of these Terms is found to be unlawful, void, or unenforceable, that provision shall be severed from these Terms and shall not affect the validity and enforceability of the remaining provisions.
          </p>

          <h2>13. Entire Agreement</h2>
          <p>
            These Terms, together with our Privacy Policy and any separate service agreements or SOWs, constitute the entire agreement between you and StratoForge Cloud regarding your use of our website and services.
          </p>

          <h2>14. Contact Us</h2>
          <p>If you have questions or concerns about these Terms, please contact us:</p>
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
            <Link to="/privacy">Privacy Policy</Link>
          </p>
        </div>
      </article>
    </Shell>
  )
}
