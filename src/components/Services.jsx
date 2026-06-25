import Reveal from './Reveal';

const SERVICES = [
  {
    title: 'Guest Posting',
    desc: 'Manual outreach to real blogs. Original content, contextual links, DA 35-70+ sites. Full transparency with live URLs.',
    features: ['DA 35 to 70+ sites', 'Original 800+ word articles', 'Contextual dofollow links', 'Permanent placements'],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="24" width="48" height="32" rx="2" stroke="currentColor" strokeWidth="3" />
        <path d="M20 24V16C20 11.5817 23.5817 8 28 8H36C40.4183 8 44 11.5817 44 16V24" stroke="currentColor" strokeWidth="3" />
        <circle cx="32" cy="40" r="6" stroke="currentColor" strokeWidth="3" />
        <path d="M32 34V30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Niche Edits',
    desc: 'Insert your link into existing aged content. Faster turnaround, proven rankings, established pages with existing authority.',
    features: ['Aged content (1+ years)', 'Existing traffic & rankings', 'Faster delivery (3-7 days)', 'Contextual relevance'],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 52L24 20L36 36L48 12L52 52H12Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="48" cy="12" r="4" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Blogger Outreach',
    desc: 'Full-scale outreach campaigns. We identify, negotiate, and secure placements on niche-relevant authority blogs.',
    features: ['End-to-end management', 'Custom site lists', 'Relationship building', 'Monthly reporting'],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 48L16 16L28 32L40 8L48 28L56 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="56" cy="20" r="4" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'SEO Content',
    desc: 'Expert-written, SEO-optimized articles that rank. Keyword research, semantic optimization, and engaging copy included.',
    features: ['SEO-optimized writing', 'Keyword research', 'LSI & semantic SEO', 'Unlimited revisions'],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="8" width="48" height="48" rx="4" stroke="currentColor" strokeWidth="3" />
        <path d="M20 32H44" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M20 24H36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M20 40H40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Digital PR',
    desc: 'High-authority media placements on major news sites. Build brand credibility with powerful editorial links.',
    features: ['Major news sites', 'Brand mention campaigns', 'Press release distribution', 'Authority building'],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="3" />
        <path d="M32 12V20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M32 44V52" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M12 32H20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M44 32H52" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx="32" cy="32" r="6" stroke="currentColor" strokeWidth="3" />
      </svg>
    ),
  },
  {
    title: 'Link Audit',
    desc: 'Comprehensive backlink analysis. Identify toxic links, recover from penalties, build a clean profile.',
    features: ['Full backlink analysis', 'Toxic link identification', 'Disavow file creation', 'Recovery strategy'],
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 8L40 24H56L44 36L48 52L32 44L16 52L20 36L8 24H24L32 8Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">What We Do</span>
          <h2 className="section-title">Our Services</h2>
          <p className="section-desc">Premium off-page SEO services engineered to build authority and drive rankings.</p>
        </div>
        <div className="services-grid">
          {SERVICES.map((s) => (
            <Reveal as="div" className="service-card" tilt data-tilt key={s.title}>
              <div className="service-icon">{s.icon}</div>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
              <ul className="service-features">
                {s.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a href="/#contact" className="service-link">
                Get Started <span className="link-arrow">→</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
