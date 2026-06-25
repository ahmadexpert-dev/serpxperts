import { useState } from 'react';
import Reveal from './Reveal';

const FAQS = [
  {
    q: 'Are the links permanent?',
    a: 'Yes, all links we place are permanent. If any link is removed within 6 months, we replace it free of charge. We build relationships with site owners to ensure long-term stability of your placements.',
  },
  {
    q: 'How long until I see results?',
    a: "Most clients see ranking improvements within 4-8 weeks. However, SEO is a long-term game. The full impact of quality backlinks typically compounds over 3-6 months as Google recrawls and re-evaluates your site's authority.",
  },
  {
    q: 'Is this white-hat SEO?',
    a: 'Absolutely. We only use manual outreach to real, editorial websites. No PBNs, no automated tools, no spam. Every placement is on a site with real traffic and genuine editorial standards. Google compliant, always.',
  },
  {
    q: 'What niches do you work with?',
    a: 'We cover most niches including SaaS, E-commerce, Finance, Health, Real Estate, Travel, Technology, B2B services, and more. Contact us for specialized or restricted niches — we likely have relevant sites in our network.',
  },
  {
    q: 'Do you provide content?',
    a: "Yes, all packages include original content written by our in-house team. Articles are 800-1500+ words, SEO-optimized, and tailored to the target site's audience. You can also provide your own content if preferred.",
  },
  {
    q: 'What reports do I get?',
    a: 'Every order includes a detailed report with live URLs, domain authority scores, traffic estimates, anchor text used, and indexation status. Pro and Enterprise plans include monthly strategy reports and ranking tracking.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">FAQ</span>
          <h2 className="section-title">Common Questions</h2>
        </div>
        <div className="faq-grid">
          {FAQS.map((item, i) => {
            const isActive = openIndex === i;
            return (
              <Reveal as="div" className={`faq-item ${isActive ? 'active' : ''}`} key={item.q}>
                <button
                  className="faq-question"
                  aria-expanded={isActive}
                  onClick={() => setOpenIndex(isActive ? null : i)}
                >
                  <span>{item.q}</span>
                  <span className="faq-icon">+</span>
                </button>
                <div className="faq-answer">
                  <p>{item.a}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
