import { Target, PenTool, Search, Share2, CheckCircle2, ArrowRight } from 'lucide-react';
import { services } from '../data/portfolioData';
import { Link } from 'react-router-dom';

const iconMap = {
  Target: Target,
  PenTool: PenTool,
  Search: Search,
  Share2: Share2,
};

const deliverablesMap = {
  "content-strategy": [
    "Target Audience Persona Mapping",
    "Multi-Channel Editorial Calendar",
    "Content Gap & Competitor Audit",
    "Brand Voice & Tone Guidelines"
  ],
  "copywriting": [
    "High-Converting Landing Page Copy",
    "Email Nurture & Sales Drip Sequences",
    "Social Media & PPC Ad Copy",
    "Product Descriptions & Pitch Decks"
  ],
  "seo-blogs": [
    "Keyword Research & Search Intent Strategy",
    "Comprehensive Long-Form Articles (1500+ words)",
    "Meta Titles, Descriptions & On-Page SEO",
    "Internal Linking & Content Structuring"
  ],
  "social-media": [
    "Pinterest Pin Creation & SEO Optimization",
    "Quora Lead-Generation Answers",
    "Engaging Captions & Visual Direction",
    "Traffic & Conversion Analytics"
  ]
};

export default function Services() {
  return (
    <section className="section">
      <div className="section-label">Expertise —</div>
      <h1 className="section-title">
        Services I <span className="highlight">Offer</span>
      </h1>
      <p className="section-subtitle">
        Combining data-backed audience research with compelling storytelling to elevate brand presence and drive real business outcomes.
      </p>

      <div className="grid-2" style={{ gap: 24, marginBottom: 48 }}>
        {services.map((service) => {
          const IconComponent = iconMap[service.icon] || Target;
          const deliverables = deliverablesMap[service.id] || [];

          return (
            <div key={service.id} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: service.color + '1a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: service.color,
                marginBottom: 20,
                border: `1px solid ${service.color}33`
              }}>
                <IconComponent size={24} />
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, marginBottom: 12 }}>
                {service.title}
              </h3>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: 20 }}>
                {service.description}
              </p>

              <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border)', paddingTop: 16 }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--accent-light)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.08em', marginBottom: 10 }}>
                  Key Deliverables
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {deliverables.map((item) => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem', color: 'var(--text)' }}>
                      <CheckCircle2 size={14} style={{ color: service.color, flexShrink: 0 }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Banner */}
      <div className="glass-card" style={{
        background: 'linear-gradient(135deg, rgba(240, 165, 0, 0.1) 0%, rgba(255, 123, 0, 0.05) 100%)',
        border: '1px solid var(--border-lit)',
        textAlign: 'center',
        padding: '36px 24px'
      }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, marginBottom: 10 }}>
          Need Tailored Content for Your Brand?
        </h3>
        <p style={{ color: 'var(--text-muted)', maxWidth: 520, margin: '0 auto 20px', fontSize: '0.94rem' }}>
          Whether you need a full blog overhaul, viral Pinterest pins, or persuasive copy that converts visitors into customers, let's connect!
        </p>
        <Link to="/contact" className="btn btn-primary">
          Start a Conversation <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
