import { ReactNode, useState, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SignInModal from './SignInModal';

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated, hasCompletedOnboarding } = useAuth();
  const location = useLocation();
  const [showSignIn, setShowSignIn] = useState(false);

  useEffect(() => {
    // Show sign in modal if not authenticated
    if (!isAuthenticated) {
      setShowSignIn(true);
    }
  }, [isAuthenticated]);

  // If not authenticated, show sign in modal
  if (!isAuthenticated) {
    return (
      <>
        <SignInModal
          isOpen={showSignIn}
          onClose={() => {
            setShowSignIn(false);
            // If they close modal without signing in, redirect to home
            window.location.href = '/';
          }}
          onSuccess={() => {
            setShowSignIn(false);
          }}
        />
        {/* Show a loading state while modal is open */}
        <div className="page">
          <div className="container">
            <div style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
              <p style={{ color: 'var(--secondary)' }}>
                Please sign in to access this feature...
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }

  // If authenticated but not onboarded, redirect to onboarding
  if (!hasCompletedOnboarding) {
    return <Navigate to="/onboarding" state={{ from: location.pathname }} replace />;
  }

  // If authenticated and onboarded, render the protected content
  return <>{children}</>;
};

export default ProtectedRoute;