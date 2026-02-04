import { ReactNode } from 'react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  icon?: ReactNode;
  actionLabel?: string;
}

const ConfirmationModal = ({
  isOpen,
  onClose,
  title,
  message,
  icon,
  actionLabel = 'Done',
}: ConfirmationModalProps) => {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1001,
        animation: 'fadeIn 0.3s ease',
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: '#1F1F1F',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-xl)',
          maxWidth: '400px',
          width: '90%',
          textAlign: 'center',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
          animation: 'scaleIn 0.3s ease',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Icon */}
        {icon && (
          <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-md)' }}>
            {icon}
          </div>
        )}

        {/* Title */}
        <h2 style={{ color: 'var(--primary)', marginBottom: 'var(--spacing-sm)' }}>
          {title}
        </h2>

        {/* Message */}
        <p style={{ color: 'var(--secondary)', marginBottom: 'var(--spacing-lg)' }}>
          {message}
        </p>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="btn btn-primary"
          style={{ width: '100%' }}
        >
          {actionLabel}
        </button>
      </div>

      <style>{`
        @keyframes scaleIn {
          from { 
            opacity: 0;
            transform: scale(0.9);
          }
          to { 
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default ConfirmationModal;