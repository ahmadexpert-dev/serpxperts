import Reveal from './Reveal';

const PLANS = [
  {
    name: 'Starter',
    badge: 'Most Popular',
    price: 299,
    desc: 'Perfect for small businesses starting their SEO journey.',
    features: ['5 Guest Posts (DA 35+)', 'Original 800-word articles', '1 Niche Edit', 'Live URL Report', 'Email Support'],
    cta: 'Get Started',
    btnClass: 'btn-primary',
    featured: false,
  },
  {
    name: 'Professional',
    badge: 'Best Value',
    price: 599,
    desc: 'Serious link building for growing brands and agencies.',
    features: [
      '10 Guest Posts (DA 50+)',
      'Original 1000-word articles',
      '3 Niche Edits',
      'Dedicated Account Manager',
      'Priority Support',
      'Monthly Strategy Call',
    ],
    cta: 'Get Started',
    btnClass: 'btn-accent',
    featured: true,
  },
  {
    name: 'Enterprise',
    badge: 'Enterprise',
    price: 1299,
    desc: 'Full-scale outreach for enterprises and large agencies.',
    features: [
      '20 Guest Posts (DA 70+)',
      'Premium content + infographics',
      '5 Niche Edits',
      'Digital PR (2 placements)',
      'White-label reporting',
      '24/7 Priority Support',
    ],
    cta: 'Contact Sales',
    btnClass: 'btn-primary',
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="pricing-section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Investment</span>
          <h2 className="section-title">Pricing Plans</h2>
          <p className="section-desc">Transparent pricing. No hidden fees. Every link is permanent and dofollow.</p>
        </div>
        <div className="pricing-grid">
          {PLANS.map((plan) => (
            <Reveal
              as="div"
              className={`pricing-card ${plan.featured ? 'pricing-featured' : ''}`}
              key={plan.name}
            >
              <div className="pricing-badge">{plan.badge}</div>
              <h3 className="pricing-name">{plan.name}</h3>
              <div className="pricing-price">
                <span className="price-currency">$</span>
                <span className="price-value">{plan.price}</span>
                <span className="price-period">/month</span>
              </div>
              <p className="pricing-desc">{plan.desc}</p>
              <ul className="pricing-features">
                {plan.features.map((f) => (
                  <li key={f}>
                    <span className="check">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a href="/#contact" className={`btn ${plan.btnClass} btn-full`}>
                {plan.cta}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
