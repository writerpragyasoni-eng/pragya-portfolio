import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Hi Pragya,\n\n${formData.message}\n\nBest,\n${formData.name}\n${formData.email}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section className="section">
      <div className="section-label">Get In Touch —</div>
      <h1 className="section-title">
        Contact <span className="highlight">Me</span>
      </h1>
      <p className="section-subtitle">
        Have a content writing project, strategy role, or brand collaboration in mind? Feel free to reach out directly!
      </p>

      <div className="grid-2" style={{ gap: 28, marginBottom: 48 }}>
        {/* Contact Information & Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '20px 24px' }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'var(--accent-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent)',
              flexShrink: 0
            }}>
              <Mail size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: 700 }}>Email</div>
              <a href={`mailto:${personalInfo.email}`} style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--text)' }}>
                {personalInfo.email}
              </a>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '20px 24px' }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'var(--accent-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent)',
              flexShrink: 0
            }}>
              <Phone size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: 700 }}>Phone</div>
              <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--text)' }}>
                {personalInfo.phone}
              </a>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '20px 24px' }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'var(--accent-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent)',
              flexShrink: 0
            }}>
              <MapPin size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: 700 }}>Location</div>
              <div style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--text)' }}>
                {personalInfo.location}
              </div>
            </div>
          </div>

          {/* Interactive Map */}
          <div className="card" style={{ padding: 0, overflow: 'hidden', height: 200 }}>
            <iframe
              title="Pragya Soni Location Map"
              src="https://maps.google.com/maps?width=600&height=400&hl=en&q=Ambala%2C%20Haryana&t=m&z=11&ie=UTF8&iwloc=B&output=embed"
              style={{ width: '100%', height: '100%', border: 0, filter: 'grayscale(100%) invert(90%) contrast(120%)' }}
              loading="lazy"
            />
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass-card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginBottom: 20 }}>
            Send a Message
          </h3>

          {submitted ? (
            <div style={{
              background: 'rgba(52, 211, 153, 0.1)',
              border: '1px solid rgba(52, 211, 153, 0.3)',
              borderRadius: 'var(--radius-sm)',
              padding: 24,
              textAlign: 'center'
            }}>
              <CheckCircle2 size={40} style={{ color: '#34d399', margin: '0 auto 12px' }} />
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#34d399', marginBottom: 6 }}>
                Your Email Draft Is Ready
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Your email app should have opened with the message filled in. Review it, then press send.
              </p>
              <button
                className="btn btn-outline"
                style={{ marginTop: 16 }}
                onClick={() => setSubmitted(false)}
              >
                Edit Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6, fontWeight: 600 }}>
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg2)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    fontSize: '0.9rem',
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6, fontWeight: 600 }}>
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. sarah@brand.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg2)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    fontSize: '0.9rem',
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6, fontWeight: 600 }}>
                  Subject
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Content Strategy Project Inquiry"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg2)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    fontSize: '0.9rem',
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6, fontWeight: 600 }}>
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your project goals and timelines..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg2)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    fontSize: '0.9rem',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>
                <span>Send Message</span>
                <Send size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
