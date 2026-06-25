const ITEMS = [
  'DA 70+ Sites Available',
  '100% White Hat',
  'Permanent DoFollow Links',
  'Manual Outreach Only',
  'Real Editorial Sites',
  'Niche Relevant Placements',
  '48-Hour Turnaround',
  'Live URL Reports',
];

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <section className="marquee-section">
      <div className="marquee-track">
        <div className="marquee-content">
          {doubled.map((item, i) => (
            <span className="marquee-item" key={i}>
              <span className="marquee-dot"></span> {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
