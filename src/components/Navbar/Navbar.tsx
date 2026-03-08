import type { User } from 'firebase/auth';
import { useState, useEffect } from 'react';
import './Navbar.css';

interface NavbarProps {
  onLoginClick?: () => void;
  user?: User | null;
}

export default function Navbar({ onLoginClick, user }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when menu is open on mobile
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Reset overflow on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(prev => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <a href="/" onClick={closeMenu}>Nova</a>
        </div>
        
        {/* Mobile Menu Icon */}
        <div 
          className="navbar-toggle" 
          onClick={toggleMenu} 
          onKeyDown={(e) => e.key === 'Enter' && toggleMenu()}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          role="button"
          tabIndex={0}
        >
          <span className={`bar ${isOpen ? 'active' : ''}`}></span>
          <span className={`bar ${isOpen ? 'active' : ''}`}></span>
          <span className={`bar ${isOpen ? 'active' : ''}`}></span>
        </div>
        
        {/* Navigation Links */}
        <ul className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <li className="navbar-item">
            <a href="#home" className="navbar-link" onClick={closeMenu}>Home</a>
          </li>
          <li className="navbar-item">
            <a href="#cars" className="navbar-link" onClick={closeMenu}>Cars</a>
          </li>
          <li className="navbar-item">
            <a href="#about" className="navbar-link" onClick={closeMenu}>About</a>
          </li>
          <li className="navbar-item">
            <a href="#contact" className="navbar-link" onClick={closeMenu}>Contact</a>
          </li>
          <li className="navbar-item">
            {user ? (
              <div className="navbar-user">
                <img
                  src={user.photoURL || '/default-avatar.png'}
                  alt={user.displayName || 'User'}
                  className="navbar-user-img"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <span>Hello, {user.displayName?.split(' ')[0] || 'User'}</span>
              </div>
            ) : (
              <button className="navbar-button" onClick={() => { closeMenu(); onLoginClick?.(); }}>Login</button>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
}
