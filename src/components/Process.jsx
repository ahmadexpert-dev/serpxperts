import Reveal from './Reveal';

const STEPS = [
  {
    number: '01',
    title: 'Choose Your Package',
    desc: 'Select from our curated packages or request a custom strategy tailored to your niche, goals, and budget.',
    tags: ['Starter', 'Pro', 'Enterprise'],
  },
  {
    number: '02',
    title: 'We Handle Outreach',
    desc: 'Our team manually contacts site owners, negotiates placements, and creates original content with your links.',
    tags: ['Manual Outreach', 'Content Creation', 'Quality Control'],
  },
  {
    number: '03',
    title: 'You Watch Rankings Grow',
    desc: 'Receive live URL reports with DA metrics. Watch your organic traffic climb as authority flows to your site.',
    tags: ['Live Reports', 'DA Metrics', 'Rank Tracking'],
  },
];

export default function Process() {
  return (
    <section id="process" className="process-section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">How It Works</span>
          <h2 className="section-title">Our Process</h2>
          <p className="section-desc">Three simple steps to powerful backlinks and higher rankings.</p>
        </div>
        <div className="process-timeline">
          <div className="timeline-line"></div>
          {STEPS.map((step) => (
            <Reveal as="div" className="process-step" data-step={step.number} key={step.number}>
              <div className="step-number">{step.number}</div>
              <div className="step-content">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
                <div className="step-tags">
                  {step.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
