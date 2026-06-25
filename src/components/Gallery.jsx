import client1 from '../assets/images/client-1.jpg';
import client2 from '../assets/images/client-2.jpg';
import client3 from '../assets/images/client-3.jpg';
import client4 from '../assets/images/client-4.jpg';
import client5 from '../assets/images/client-5.jpg';
import client6 from '../assets/images/client-6.jpg';
import client7 from '../assets/images/client-7.jpg';
import client8 from '../assets/images/client-8.jpg';
import client9 from '../assets/images/client-9.jpg';
import client10 from '../assets/images/client-10.jpg';

const ITEMS = [
  { img: client1, category: 'SaaS', da: 'DA 62', alt: 'SaaS website backlink placement, Domain Authority 62' },
  { img: client2, category: 'Fashion', da: 'DA 58', alt: 'Fashion e-commerce website backlink placement, Domain Authority 58' },
  { img: client3, category: 'Fintech', da: 'DA 71', alt: 'Fintech website backlink placement, Domain Authority 71' },
  { img: client4, category: 'Health', da: 'DA 55', alt: 'Health and wellness website backlink placement, Domain Authority 55' },
  { img: client5, category: 'Real Estate', da: 'DA 64', alt: 'Real estate website backlink placement, Domain Authority 64' },
  { img: client6, category: 'Travel', da: 'DA 59', alt: 'Travel website backlink placement, Domain Authority 59' },
  { img: client7, category: 'B2B', da: 'DA 67', alt: 'B2B software website backlink placement, Domain Authority 67' },
  { img: client8, category: 'Education', da: 'DA 53', alt: 'Education website backlink placement, Domain Authority 53' },
  { img: client9, category: 'Food', da: 'DA 48', alt: 'Restaurant website backlink placement, Domain Authority 48' },
  { img: client10, category: 'Crypto', da: 'DA 61', alt: 'Crypto news website backlink placement, Domain Authority 61' },
];

export default function Gallery() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Our Network</span>
          <h2 className="section-title">Sites We Work With</h2>
          <p className="section-desc">A glimpse into the diverse, high-quality websites in our placement network.</p>
        </div>
      </div>
      <div className="gallery-carousel-wrapper">
        <div className="gallery-carousel">
          {doubled.map((item, i) => (
            <div className="carousel-item" key={i}>
              <img src={item.img} alt={item.alt} loading="lazy" />
              <div className="carousel-overlay">
                <span className="carousel-category">{item.category}</span>
                <span className="carousel-da">{item.da}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
