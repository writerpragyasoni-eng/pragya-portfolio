import { NavLink } from 'react-router-dom';
import { User, Briefcase, FolderGit2, BookOpen, Award, Mail, Globe } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navItems = [
  { to: '/', icon: User, label: 'About Me' },
  { to: '/services', icon: Briefcase, label: 'Services' },
  { to: '/portfolio', icon: FolderGit2, label: 'Portfolio' },
  { to: '/blog', icon: BookOpen, label: 'Blog Posts' },
  { to: '/experience', icon: Award, label: 'Experience' },
  { to: '/contact', icon: Mail, label: 'Contact' },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            zIndex: 98,
            backdropFilter: 'blur(6px)',
          }}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Profile Header */}
        <div className="sidebar-header">
          <img src={personalInfo.avatar} alt={personalInfo.name} className="sidebar-avatar" />
          <h2 className="sidebar-name">{personalInfo.name}</h2>
          <p className="sidebar-role">{personalInfo.title}</p>
          <div className="sidebar-status">
            <span className="sidebar-status-dot" />
            {personalInfo.status}
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={onClose}
            >
              <Icon className="nav-icon" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Social Links Footer */}
        <div className="sidebar-socials">
          <div className="sidebar-socials-label">Connect</div>
          <div className="sidebar-socials-links">
            <a href={personalInfo.socials.linkedin} target="_blank" rel="noreferrer" title="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a href={personalInfo.socials.pinterest} target="_blank" rel="noreferrer" title="Pinterest">
              <Globe size={18} />
            </a>
            <a href={personalInfo.socials.instagram} target="_blank" rel="noreferrer" title="Instagram — @wellnessextract" aria-label="Instagram — @wellnessextract">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href={personalInfo.socials.youtube} target="_blank" rel="noreferrer" title="YouTube — @wellnessextract" aria-label="YouTube — @wellnessextract">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8Z" />
                <path d="m10 15 5-3-5-3Z" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href={personalInfo.socials.email} title="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
