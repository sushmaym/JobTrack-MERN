import { Link } from 'react-router-dom';
import { Menu, PlusCircle } from 'lucide-react';

export default function Navbar({ onMenuClick }) {
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button type="button" className="icon-btn menu-btn" onClick={onMenuClick} aria-label="Open menu">
          <Menu size={20} />
        </button>
        <span className="navbar-date">{today}</span>
      </div>
      <Link to="/applications/new" className="btn btn-primary btn-sm">
        <PlusCircle size={16} />
        <span>New application</span>
      </Link>
    </header>
  );
}
