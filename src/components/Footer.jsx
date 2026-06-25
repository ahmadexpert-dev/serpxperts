import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-grid">
        <div className="footer-col footer-brand">
          <Link to="/" className="logo" style={{ marginBottom: '1rem' }} aria-label="SERPXperts Home">
            <div className="logo-mark" style={{ width: 36, height: 36, fontSize: '1.2rem' }}>
              ⚡
            </div>
            <span className="logo-text">
              <span>SERP</span>Xperts
            </span>
          </Link>
          <p className="footer-desc">Visibility Amplified</p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <a
              href="https://twitter.com/serpxperts"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ padding: '0.5rem', width: 40, height: 40 }}
              aria-label="Twitter"
            >
              𝕏
            </a>
            <a
              href="https://linkedin.com/company/serpxperts"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ padding: '0.5rem', width: 40, height: 40 }}
              aria-label="Linkedin"
            >
              in
            </a>
            <a
              href="https://facebook.com/serpxperts"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ padding: '0.5rem', width: 40, height: 40 }}
              aria-label="Facebook"
            >
              f
            </a>
            <a
              href="mailto:support@serpxperts.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ padding: '0.5rem', width: 40, height: 40 }}
              aria-label="Email"
            >
              ✉
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Services</h4>
          <ul className="footer-links">
            <li><a href="/#services">Guest Posting</a></li>
            <li><a href="/#services">Link Insertion</a></li>
            <li><a href="/#services">Article Writing</a></li>
            <li><a href="/#services">Digital PR</a></li>
            <li><a href="/#services">Local SEO</a></li>
            <li><a href="/#services">Link Audit</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Company</h4>
          <ul className="footer-links">
            <li><a href="/#hero">Home</a></li>
            <li><a href="/#process">Process</a></li>
            <li><a href="/#pricing">Pricing</a></li>
            <li><a href="/#faq">FAQ</a></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Contact</h4>
          <ul className="footer-links">
            <li><a href="mailto:support@serpxperts.com">support@serpxperts.com</a></li>
            <li><a href="/#contact">Send Message</a></li>
          </ul>
          <div style={{ marginTop: '1.5rem' }}>
            <h4 className="footer-title">Trust</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-3)' }}>✓ White-Hat Only</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-3)' }}>✓ NDA Available</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-3)' }}>✓ Live URL Reports</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-3)' }}>✓ Permanent Links</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="footer-bottom">
          <div className="footer-copy">© 2026 SERPXperts · All rights reserved · Visibility Amplified</div>
          <div className="footer-status">Systems Operational</div>
        </div>
      </div>
    </footer>
  );
}
