import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import SignInModal from './SignInModal';
import UserMenu from './UserMenu';

const Header = () => {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const [showSignIn, setShowSignIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path ? 'active' : '';
  };

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="header" role="banner">
        <div className="container">
          <a href="#main-content" className="skip-link">Skip to main content</a>
          <div className="header-content">
            <Link to="/" className="logo" aria-label="BayouWorks - Go to homepage">
              BayouWorks
            </Link>

            {/* Mobile Menu Toggle */}
            <button 
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}></span>
            </button>

            {/* Mobile Auth Section */}
            <div className="mobile-auth-section">
              {isAuthenticated ? (
                <UserMenu />
              ) : (
                <button
                  onClick={() => setShowSignIn(true)}
                  className="btn btn-primary btn-small"
                  aria-label="Sign in to your account"
                >
                  Sign In
                </button>
              )}
            </div>
            
            {/* Desktop Navigation */}
            <nav className="nav" role="navigation" aria-label="Main navigation">
              <Link to="/" className={`nav-link ${isActive('/')}`}>
                Home
              </Link>
              <Link to="/career-pathways" className={`nav-link ${isActive('/career-pathways')}`}>
                Career Pathways
              </Link>
              <Link to="/childcare" className={`nav-link ${isActive('/childcare')}`}>
                Childcare Support
              </Link>
              <Link to="/pathfinder" className={`nav-link ${isActive('/pathfinder')}`}>
                AI Pathfinder
              </Link>
            </nav>
            
            {/* Auth Section - Desktop */}
            <div className="auth-section">
              {isAuthenticated ? (
                <UserMenu />
              ) : (
                <button
                  onClick={() => setShowSignIn(true)}
                  className="btn btn-primary btn-small"
                  aria-label="Sign in to your account"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>

          {/* Mobile Navigation */}
          <nav 
            id="mobile-navigation"
            className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}
            role="navigation"
            aria-label="Mobile navigation"
            aria-hidden={!mobileMenuOpen}
          >
            <Link to="/" className={`nav-link ${isActive('/')}`} onClick={handleNavClick}>
              Home
            </Link>
            <Link to="/career-pathways" className={`nav-link ${isActive('/career-pathways')}`} onClick={handleNavClick}>
              Career Pathways
            </Link>
            <Link to="/childcare" className={`nav-link ${isActive('/childcare')}`} onClick={handleNavClick}>
              Childcare Support
            </Link>
            <Link to="/pathfinder" className={`nav-link ${isActive('/pathfinder')}`} onClick={handleNavClick}>
              AI Pathfinder
            </Link>
            {!isAuthenticated && (
              <button
                onClick={() => {
                  setShowSignIn(true);
                  setMobileMenuOpen(false);
                }}
                className="btn btn-primary"
                style={{ width: '100%', marginTop: 'var(--spacing-sm)' }}
              >
                Sign In
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* Sign In Modal */}
      <SignInModal
        isOpen={showSignIn}
        onClose={() => setShowSignIn(false)}
      />
    </>
  );
};

export default Header;