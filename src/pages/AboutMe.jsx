import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone, Sparkles, Quote } from 'lucide-react';
import { personalInfo, stats, clients, testimonials } from '../data/portfolioData';

export default function AboutMe() {
  return (
    <section className="section">
      {/* Hero Intro */}
      <div style={{ marginBottom: 48, animation: 'fadeUp 0.6s ease both' }}>
        <div className="section-label">Hello & Welcome —</div>
        <h1 className="section-title">
          I'm {personalInfo.name.split(' ')[0]}{' '}
          <span className="highlight">{personalInfo.name.split(' ')[1]}</span>
        </h1>
        <p style={{ fontSize: '1.15rem', color: 'var(--accent-light)', fontWeight: 600, marginBottom: 16 }}>
          {personalInfo.title}
        </p>
        <p className="section-subtitle">
          {personalInfo.tagline}
        </p>

        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <Link to="/portfolio" className="btn btn-primary">
            Explore Portfolio <ArrowRight size={16} />
          </Link>
          <Link to="/contact" className="btn btn-outline">
            Get In Touch
          </Link>
        </div>
      </div>

      {/* Stats Counter Chips */}
      <div className="grid-2" style={{ gap: 14, marginBottom: 48 }}>
        {stats.map((item) => (
          <div key={item.label} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '20px 24px' }}>
            <div style={{
              fontSize: '2rem',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              color: 'var(--accent)',
              lineHeight: 1
            }}>
              {item.value}
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)' }}>{item.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Bio Card */}
      <div className="glass-card" style={{ marginBottom: 48 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          <Sparkles style={{ color: 'var(--accent)' }} size={22} />
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700 }}>About Me & Strategy</h3>
        </div>
        {personalInfo.bio.map((para, index) => (
          <p key={index} style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: index === 0 ? 16 : 0, fontSize: '0.96rem' }}>
            {para}
          </p>
        ))}
      </div>

      {/* Contact Quick Info Chips */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginBottom: 48 }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px' }}>
          <MapPin style={{ color: 'var(--accent)' }} size={20} />
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: 700 }}>Location</div>
            <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{personalInfo.location}</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px' }}>
          <Mail style={{ color: 'var(--accent)' }} size={20} />
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: 700 }}>Email</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, wordBreak: 'break-all' }}>{personalInfo.email}</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px' }}>
          <Phone style={{ color: 'var(--accent)' }} size={20} />
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: 700 }}>Phone</div>
            <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{personalInfo.phone}</div>
          </div>
        </div>
      </div>

      {/* Clients Worked With */}
      <div style={{ marginBottom: 48 }}>
        <div className="section-label" style={{ marginBottom: 16 }}>Trust & Collaborations</div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginBottom: 20 }}>
          Brands & Clients I've Worked With
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
          gap: 16
        }}>
          {clients.map((client) => (
            <div key={client.name} className="card" style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justify: 'center',
              padding: 16,
              textAlign: 'center'
            }}>
              <img
                src={client.logo}
                alt={client.name}
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 10,
                  objectFit: 'cover',
                  marginBottom: 8,
                  border: '1px solid var(--border)'
                }}
              />
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>{client.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Endorsements / Testimonials */}
      <div>
        <div className="section-label" style={{ marginBottom: 16 }}>Testimonials</div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginBottom: 20 }}>
          What Colleagues & Clients Say
        </h3>
        <div className="grid-2" style={{ gap: 20 }}>
          {testimonials.map((item) => (
            <div key={item.name} className="glass-card" style={{ position: 'relative' }}>
              <Quote style={{ position: 'absolute', top: 20, right: 20, color: 'var(--accent)', opacity: 0.2 }} size={32} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                <img src={item.avatar} alt={item.name} style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--accent)' }} />
                <div>
                  <h4 style={{ fontSize: '0.98rem', fontWeight: 700 }}>{item.name}</h4>
                  <p style={{ fontSize: '0.78rem', color: 'var(--accent-light)' }}>{item.role}</p>
                </div>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.65, fontStyle: 'italic' }}>
                "{item.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
