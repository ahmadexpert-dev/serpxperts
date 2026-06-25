import HeroCanvas from './HeroCanvas';
import StatCounter from './StatCounter';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-canvas-container">
        <HeroCanvas />
        <div className="hero-vignette"></div>
      </div>
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          <span className="badge-text">#1 Guest Posting Service</span>
        </div>
        <h1 className="hero-title">
          Link Building &amp; SEO Services with
          <br />
          <span className="hero-highlight">Premium Guest Posts</span>
        </h1>
        <p className="hero-subtitle">
          High-DA backlinks from real, authoritative sites. White-hat manual outreach that Google loves.
        </p>
        <div className="hero-actions">
          <a href="/#services" className="btn btn-primary btn-lg">
            Explore Our Services
          </a>
          <a href="/#process" className="btn btn-secondary btn-lg">
            See How It Works
          </a>
        </div>
        <div className="hero-stats">
          <StatCounter target={500} suffix="+" label="Sites in Network" />
          <div className="stat-divider"></div>
          <StatCounter target={12000} suffix="+" label="Links Placed" />
          <div className="stat-divider"></div>
          <StatCounter target={98} suffix="%" label="Client Retention" />
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <div className="scroll-line"></div>
        <span className="scroll-text">Scroll</span>
      </div>
    </section>
  );
}
