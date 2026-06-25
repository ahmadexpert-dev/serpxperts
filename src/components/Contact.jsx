import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    setTimeout(() => {
      setSending(false);
      setStatus('success');
      e.target.reset();
    }, 900);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-label">Get In Touch</span>
            <h2 className="section-title">Let's Build Your Authority</h2>
            <p className="contact-desc">
              Ready to dominate the SERPs? Tell us about your project and we'll craft a custom link building strategy.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <span className="contact-icon">✉</span>
                <span>support@serpxperts.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">◷</span>
                <span>Response within 4 hours</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">✓</span>
                <span>Free strategy consultation</span>
              </div>
            </div>
            <div className="trust-badges">
              <div className="trust-badge">
                <span className="trust-icon">🔒</span>
                <span>NDA Available</span>
              </div>
              <div className="trust-badge">
                <span className="trust-icon">⭐</span>
                <span>4.9/5 Rating</span>
              </div>
              <div className="trust-badge">
                <span className="trust-icon">🛡</span>
                <span>White-Hat Only</span>
              </div>
            </div>
          </div>
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contactName" className="form-label">
                    Name *
                  </label>
                  <input type="text" id="contactName" name="name" className="form-input" placeholder="Your name" required minLength={2} />
                </div>
                <div className="form-group">
                  <label htmlFor="contactEmail" className="form-label">
                    Email *
                  </label>
                  <input type="email" id="contactEmail" name="email" className="form-input" placeholder="you@company.com" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contactPhone" className="form-label">
                    Phone
                  </label>
                  <input type="tel" id="contactPhone" name="phone" className="form-input" placeholder="+1 (555) 000-0000" />
                </div>
                <div className="form-group">
                  <label htmlFor="contactService" className="form-label">
                    Service
                  </label>
                  <select id="contactService" name="service" className="form-input form-select" defaultValue="">
                    <option value="">Select a service</option>
                    <option value="guest-posting">Guest Posting</option>
                    <option value="niche-edits">Niche Edits</option>
                    <option value="blogger-outreach">Blogger Outreach</option>
                    <option value="seo-content">SEO Content</option>
                    <option value="digital-pr">Digital PR</option>
                    <option value="link-audit">Link Audit</option>
                    <option value="custom">Custom Package</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="contactWebsite" className="form-label">
                  Website
                </label>
                <input type="url" id="contactWebsite" name="website" className="form-input" placeholder="https://yourwebsite.com" />
              </div>
              <div className="form-group">
                <label htmlFor="contactMessage" className="form-label">
                  Message *
                </label>
                <textarea
                  id="contactMessage"
                  name="message"
                  className="form-input form-textarea"
                  placeholder="Tell us about your goals, target keywords, and timeline..."
                  required
                  minLength={10}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={sending}>
                {sending ? 'Sending...' : 'Send Message →'}
              </button>
              {status === 'success' && (
                <div className="form-status success">Message sent successfully! We'll reply within 24 hours.</div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
