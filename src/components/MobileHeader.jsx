import { Menu, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function MobileHeader({ isOpen, onToggle }) {
  return (
    <header className="mobile-header">
      <div className="mobile-logo">{personalInfo.name}</div>
      <button className="mobile-nav-toggle" onClick={onToggle} aria-label="Toggle menu">
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  );
}
