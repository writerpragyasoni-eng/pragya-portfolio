import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { portfolioItems, portfolioCategories } from '../data/portfolioData';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All"
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section className="section">
      <div className="section-label">Showcase —</div>
      <h1 className="section-title">
        Featured <span className="highlight">Portfolio</span>
      </h1>
      <p className="section-subtitle">
        Explore a curated selection of live brand websites, top viral social pins, YouTube video scripts, and long-form client projects.
      </p>

      {/* Filter Tabs */}
      <div className="filter-bar">
        {portfolioCategories.map(category => (
          <button
            key={category}
            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category} {category === "All" ? `(${portfolioItems.length})` : `(${portfolioItems.filter(i => i.category === category).length})`}
          </button>
        ))}
      </div>

      {/* Portfolio Grid */}
      <div className="grid-3" style={{ gap: 20 }}>
        {filteredItems.map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="card"
            style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}
          >
            <div style={{ position: 'relative', width: '100%', height: 180, overflow: 'hidden', background: '#0a0a0f' }}>
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease'
                }}
                onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              />
              <div style={{
                position: 'absolute',
                top: 10,
                right: 10,
                background: 'rgba(0,0,0,0.7)',
                backdropFilter: 'blur(4px)',
                width: 32,
                height: 32,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent)'
              }}>
                <ExternalLink size={14} />
              </div>
            </div>

            <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="tag">{item.category}</span>
              </div>

              <h4 style={{
                fontSize: '0.94rem',
                fontWeight: 700,
                color: 'var(--text)',
                lineHeight: 1.4,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}>
                {item.title}
              </h4>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
