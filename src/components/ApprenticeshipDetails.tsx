import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Apprenticeship } from '../types';
import ConfirmationModal from './ConfirmationModal';

interface ApprenticeshipDetailsProps {
  apprenticeship: Apprenticeship;
}

const ApprenticeshipDetails = ({ apprenticeship }: ApprenticeshipDetailsProps) => {
  const { user } = useAuth();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const currentCerts = user?.certifications || [];

  return (
    <>
      <div>
        {/* Quick Info */}
        <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)', flexWrap: 'wrap' }}>
          <span className="badge badge-primary">{apprenticeship.trade}</span>
          <span className="badge badge-success">{apprenticeship.duration}</span>
          <span className="badge badge-accent">{apprenticeship.location}</span>
        </div>

        {/* Description */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            📄 Program Description
          </h4>
          <p>{apprenticeship.description}</p>
        </div>

        {/* Wage Progression */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            💰 Wage Progression
          </h4>
          <div style={{
            padding: 'var(--spacing-md)',
            backgroundColor: 'rgba(122, 155, 118, 0.1)',
            borderRadius: 'var(--radius-sm)',
            borderLeft: '4px solid var(--success)'
          }}>
            <p style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--success)', margin: 0 }}>
              {apprenticeship.wageProgression}
            </p>
          </div>
        </div>

        {/* Required Certifications */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            🎓 Required Certifications
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            {apprenticeship.requiredCertifications.map((cert) => (
              <span
                key={cert}
                className={`badge ${currentCerts.includes(cert) ? 'badge-success' : 'badge-alert'}`}
              >
                {cert} {currentCerts.includes(cert) && '✓'}
              </span>
            ))}
          </div>
          {apprenticeship.requiredCertifications.some(cert => !currentCerts.includes(cert)) && (
            <p style={{ fontSize: '0.875rem', color: 'var(--alert)', margin: 0 }}>
              ⚠️ You're missing some required certifications. Complete them before applying.
            </p>
          )}
        </div>

        {/* Program Details */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            📋 Program Details
          </h4>
          <div className="grid grid-2" style={{ gap: '0.75rem' }}>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Employer:</strong>
              <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>{apprenticeship.employer}</div>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Location:</strong>
              <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>{apprenticeship.location}</div>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Start Date:</strong>
              <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>{apprenticeship.startDate}</div>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Duration:</strong>
              <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>{apprenticeship.duration}</div>
            </div>
          </div>
        </div>

        {/* What You'll Learn */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            🎯 What You'll Learn
          </h4>
          <p style={{ marginBottom: 'var(--spacing-sm)' }}>
            This registered apprenticeship combines on-the-job training with classroom instruction to prepare you for a career as a {apprenticeship.trade} professional.
          </p>
          <ul style={{ paddingLeft: '1.5rem', margin: 0 }}>
            <li>Hands-on experience with industry equipment and tools</li>
            <li>Safety protocols and best practices</li>
            <li>Technical skills specific to {apprenticeship.trade}</li>
            <li>Industry certifications and credentials</li>
            <li>Professional development and leadership training</li>
          </ul>
        </div>

        {/* Benefits */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            ✨ Program Benefits
          </h4>
          <ul style={{ paddingLeft: '1.5rem', margin: 0 }}>
            <li>Earn while you learn - get paid from day one</li>
            <li>No student debt - paid training program</li>
            <li>Full benefits package (health, dental, retirement)</li>
            <li>Mentorship from experienced professionals</li>
            <li>Job security upon completion</li>
            <li>Clear career advancement path</li>
          </ul>
        </div>

        {/* Application Timeline */}
        <div style={{ 
          padding: 'var(--spacing-md)', 
          backgroundColor: 'rgba(212, 165, 116, 0.1)', 
          borderRadius: 'var(--radius-sm)'
        }}>
          <h5 style={{ marginTop: 0 }}>Application Timeline</h5>
          <div style={{ fontSize: '0.875rem' }}>
            <p style={{ margin: '0 0 0.5rem 0' }}>
              <strong>Application Deadline:</strong> {apprenticeship.applicationDeadline}
            </p>
            <p style={{ margin: '0 0 0.5rem 0' }}>
              <strong>Program Starts:</strong> {apprenticeship.startDate}
            </p>
            <p style={{ margin: 0, color: 'var(--secondary)' }}>
              Apply early - positions fill quickly!
            </p>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        title="Application Submitted!"
        message={`Your application for the ${apprenticeship.title} program at ${apprenticeship.employer} has been submitted successfully. The employer will review your application and contact you to schedule an interview. Good luck!`}
        icon="🎓"
      />
    </>
  );
};

export const ApprenticeshipFooter = ({ 
  onApply, 
  onLearnMore,
  onGetMissingCerts,
  canApply 
}: { 
  onApply: () => void;
  onLearnMore: () => void;
  onGetMissingCerts: () => void;
  canApply: boolean;
}) => (
  <>
    <button className="btn btn-primary" onClick={onApply} disabled={!canApply}>
      {canApply ? 'Apply Now' : 'Complete Requirements First'}
    </button>
    <button className="btn btn-outline" onClick={onLearnMore}>
      Learn More
    </button>
    {!canApply && (
      <button className="btn btn-secondary" onClick={onGetMissingCerts}>
        Get Missing Certifications
      </button>
    )}
  </>
);

export default ApprenticeshipDetails;