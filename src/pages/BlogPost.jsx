import { Link, useParams } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero-title">Article not found</h1>
          <Link to="/blog" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
            ← Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="blog-post-section">
      <div className="container blog-post-container">
        <Link to="/blog" className="service-link" style={{ marginBottom: '2rem', display: 'inline-flex' }}>
          ← Back to Blog
        </Link>
        <span className="carousel-category blog-category">{post.category}</span>
        <h1 className="blog-post-title">{post.title}</h1>
        <p className="blog-meta">{formatDate(post.date)} · {post.readTime}</p>
        <div className="blog-post-image">
          <img src={post.image} alt={post.title} />
        </div>
        <div className="blog-post-body">
          {post.content.map((block, i) =>
            block.startsWith('## ') ? (
              <h2 className="blog-post-heading" key={i}>
                {block.slice(3)}
              </h2>
            ) : (
              <p key={i}>{block}</p>
            )
          )}
        </div>
        <a href="/#contact" className="btn btn-primary btn-lg" style={{ marginTop: '2rem' }}>
          Get a Free Strategy Call
        </a>
      </div>
    </section>
  );
}
