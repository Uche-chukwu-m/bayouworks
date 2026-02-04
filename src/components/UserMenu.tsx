import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const UserMenu = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  if (!user) return null;

  // Get initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div style={{ position: 'relative' }} ref={menuRef}>
      {/* Avatar Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          border: '2px solid var(--primary)',
          backgroundColor: user.avatar ? 'transparent' : 'var(--primary)',
          color: 'var(--white)',
          fontWeight: 600,
          fontSize: '0.875rem',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          transition: 'var(--transition)',
        }}
        onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
        onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      >
        {user.avatar ? (
          <img
            src={user.avatar}
            alt={user.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          getInitials(user.name)
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '50px',
            right: '0',
            backgroundColor: '#1F1F1F',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            boxShadow: '0 4px 20px var(--shadow)',
            minWidth: '220px',
            zIndex: 1000,
            animation: 'slideDown 0.2s ease',
          }}
        >
          {/* User Info */}
          <div
            style={{
              padding: 'var(--spacing-md)',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <div style={{ fontWeight: 600, color: 'var(--primary)' }}>{user.name}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>{user.email}</div>
            {user.certifications && user.certifications.length > 0 && (
              <div style={{ marginTop: 'var(--spacing-xs)' }}>
                <span className="badge badge-success" style={{ fontSize: '0.75rem' }}>
                  {user.certifications.length} certification
                  {user.certifications.length !== 1 ? 's' : ''}
                </span>
              </div>
            )}
          </div>

          {/* Menu Items */}
          <div style={{ padding: 'var(--spacing-xs)' }}>
            <button
              onClick={() => {
                navigate('/onboarding');
                setIsOpen(false);
              }}
              style={{
                width: '100%',
                padding: 'var(--spacing-sm)',
                backgroundColor: 'transparent',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.9rem',
                transition: 'var(--transition)',
                color: 'var(--text-primary)',
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = 'rgba(44, 95, 93, 0.1)')
              }
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              Edit Profile
            </button>

            <button
              onClick={() => {
                navigate('/career-pathways');
                setIsOpen(false);
              }}
              style={{
                width: '100%',
                padding: 'var(--spacing-sm)',
                backgroundColor: 'transparent',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.9rem',
                transition: 'var(--transition)',
                color: 'var(--text-primary)',
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = 'rgba(44, 95, 93, 0.1)')
              }
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              My Certifications
            </button>

            <button
              onClick={() => {
                navigate('/pathfinder');
                setIsOpen(false);
              }}
              style={{
                width: '100%',
                padding: 'var(--spacing-sm)',
                backgroundColor: 'transparent',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.9rem',
                transition: 'var(--transition)',
                color: 'var(--text-primary)',
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = 'rgba(44, 95, 93, 0.1)')
              }
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              Career Path
            </button>
          </div>

          {/* Utilities Section */}
          <div
            style={{
              padding: 'var(--spacing-xs)',
              borderTop: '1px solid var(--border)',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <button
              onClick={() => {
                navigate('/broadband-access');
                setIsOpen(false);
              }}
              style={{
                width: '100%',
                padding: 'var(--spacing-sm)',
                backgroundColor: 'transparent',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.9rem',
                transition: 'var(--transition)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-xs)',
                color: 'var(--text-primary)',
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = 'rgba(44, 95, 93, 0.1)')
              }
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <span>📶</span>
              <span>Broadband Access</span>
            </button>

            <button
              onClick={() => {
                navigate('/report-concern');
                setIsOpen(false);
              }}
              style={{
                width: '100%',
                padding: 'var(--spacing-sm)',
                backgroundColor: 'transparent',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.9rem',
                transition: 'var(--transition)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-xs)',
                color: 'var(--text-primary)',
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = 'rgba(44, 95, 93, 0.1)')
              }
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <span>🛡️</span>
              <span>Report a Concern</span>
            </button>
          </div>

          {/* Logout */}
          <div
            style={{
              padding: 'var(--spacing-xs)',
              borderTop: '1px solid var(--border)',
            }}
          >
            <button
              onClick={handleLogout}
              style={{
                width: '100%',
                padding: 'var(--spacing-sm)',
                backgroundColor: 'transparent',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.9rem',
                color: 'var(--alert)',
                fontWeight: 500,
                transition: 'var(--transition)',
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = 'rgba(194, 123, 94, 0.1)')
              }
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              Log Out
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default UserMenu;