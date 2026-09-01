import { ExternalLink } from 'lucide-react';
import { blogs } from '../data/portfolioData';

export default function Blog() {
  return (
    <section className="section">
      <div className="section-label">Publications —</div>
      <h1 className="section-title">
        Blog <span className="highlight">Posts</span>
      </h1>
      <p className="section-subtitle">
        In-depth articles covering SEO strategies, digital marketing, wellness guides, technical deep dives, and brand stories.
      </p>

      <div className="grid-2" style={{ gap: 24 }}>
        {blogs.map((post, index) => (
          <a
            key={index}
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            className="card"
            style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}
          >
            <div style={{ position: 'relative', width: '100%', height: 200, overflow: 'hidden', background: '#0a0a0f' }}>
              <img
                src={post.image}
                alt={post.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease'
                }}
                onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              />
              <div style={{
                position: 'absolute',
                bottom: 12,
                left: 12,
                background: 'rgba(0,0,0,0.85)',
                padding: '4px 12px',
                borderRadius: 100,
                fontSize: '0.72rem',
                fontWeight: 700,
                color: 'var(--accent-light)',
                border: '1px solid var(--border)'
              }}>
                {post.publisher}
              </div>
            </div>

            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.05rem',
                fontWeight: 700,
                color: 'var(--text)',
                lineHeight: 1.4,
                marginBottom: 12
              }}>
                {post.title}
              </h3>

              <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 600 }}>
                <span>Read Full Article</span>
                <ExternalLink size={14} />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
