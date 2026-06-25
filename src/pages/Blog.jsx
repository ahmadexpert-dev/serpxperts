import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function Blog() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">The SERPXperts Blog</span>
          <h1 className="page-hero-title">Link Building &amp; SEO Insights</h1>
          <p className="page-hero-desc">
            Strategy notes from the team building backlinks for 500+ sites — guest posting, niche edits, audits, and everything in between.
          </p>
        </div>
      </section>

      <section className="blog-section">
        <div className="container">
          <div className="blog-grid">
            {blogPosts.map((post) => (
              <article className="blog-card" key={post.slug}>
                <Link to={`/blog/${post.slug}`} className="blog-card-image">
                  <img src={post.image} alt={post.title} loading="lazy" />
                </Link>
                <div className="blog-card-top">
                  <span className="carousel-category blog-category">{post.category}</span>
                  <span className="blog-meta">{formatDate(post.date)} · {post.readTime}</span>
                </div>
                <h2 className="blog-card-title">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="blog-card-excerpt">{post.excerpt}</p>
                <Link to={`/blog/${post.slug}`} className="service-link">
                  Read Article <span className="link-arrow">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
