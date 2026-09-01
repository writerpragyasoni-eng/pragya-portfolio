import { Briefcase, GraduationCap, Wrench, CheckCircle2, Settings2 } from 'lucide-react';
import { experience, education, skills, tools } from '../data/portfolioData';

export default function Experience() {
  return (
    <section className="section">
      <div className="section-label">Experience</div>
      <h1 className="section-title">
        Professional <span className="highlight">Journey</span>
      </h1>

      {/* Work Experience Section */}
      <div style={{ marginBottom: 56 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <Briefcase style={{ color: 'var(--accent)' }} size={24} />
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>
            Work Experience
          </h2>
        </div>

        <div className="timeline">
          {experience.map((item, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-dot" />
              <div className="card" style={{ padding: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700 }}>
                    {item.role} <span style={{ color: 'var(--accent-light)' }}>@ {item.company}</span>
                  </h3>
                  <span className="tag">{item.period}</span>
                </div>

                <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', marginBottom: 16, fontWeight: 500 }}>
                  {item.location} • {item.type}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {item.points.map((pt, pIdx) => (
                    <div key={pIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      <CheckCircle2 size={16} style={{ color: 'var(--accent)', marginTop: 3, flexShrink: 0 }} />
                      <span style={{ lineHeight: 1.6 }}>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education Section */}
      <div style={{ marginBottom: 56 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <GraduationCap style={{ color: 'var(--accent)' }} size={24} />
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>
            Education & Certifications
          </h2>
        </div>

        <div className="grid-3" style={{ gap: 18 }}>
          {education.map((edu, idx) => (
            <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="tag" style={{ width: 'fit-content', marginBottom: 12 }}>{edu.period}</span>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 6 }}>{edu.degree}</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--accent-light)', fontWeight: 600, marginBottom: 4 }}>{edu.institution}</p>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>{edu.location}</p>
              <div style={{ marginTop: 'auto', paddingTop: 12, fontSize: '0.8rem', color: '#34d399', fontWeight: 600 }}>
                {edu.grade}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills Matrix Tag Cloud */}
      <div style={{ marginBottom: 56 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <Wrench style={{ color: 'var(--accent)' }} size={24} />
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>
            Skills & Competencies
          </h2>
        </div>

        <div className="glass-card" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {skills.map((skill) => (
            <div
              key={skill.name}
              style={{
                padding: '8px 16px',
                borderRadius: 100,
                background: 'var(--card)',
                border: '1px solid var(--border)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--text)',
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}
            >
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tools */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <Settings2 style={{ color: 'var(--accent)' }} size={24} />
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>
            Tools
          </h2>
        </div>

        <div className="glass-card" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {tools.map((tool) => (
            <div
              key={tool}
              style={{
                padding: '8px 16px',
                borderRadius: 100,
                background: 'var(--card)',
                border: '1px solid var(--border)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--text)'
              }}
            >
              {tool}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
