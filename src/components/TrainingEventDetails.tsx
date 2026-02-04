import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { TrainingEvent } from '../types';
import ConfirmationModal from './ConfirmationModal';

interface TrainingEventDetailsProps {
  event: TrainingEvent;
}

const TrainingEventDetails = ({ event }: TrainingEventDetailsProps) => {
  const { user } = useAuth();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const currentCerts = user?.certifications || [];

  const meetsPrerequisites = event.prerequisites.every(prereq => currentCerts.includes(prereq));

  return (
    <>
      <div>
        {/* Quick Info */}
        <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)', flexWrap: 'wrap' }}>
          <span className="badge badge-primary">{event.type}</span>
          <span className="badge badge-accent">${event.cost}</span>
          <span className={`badge ${event.seatsAvailable < 5 ? 'badge-alert' : 'badge-success'}`}>
            {event.seatsAvailable} seats left
          </span>
        </div>

        {/* Description */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            📄 Training Description
          </h4>
          <p>{event.description}</p>
        </div>

        {/* Event Details */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            📅 Event Details
          </h4>
          <div className="grid grid-2" style={{ gap: '0.75rem' }}>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Date:</strong>
              <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>{event.date}</div>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Duration:</strong>
              <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>{event.duration}</div>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Location:</strong>
              <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>{event.location}</div>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Provider:</strong>
              <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>{event.provider}</div>
            </div>
          </div>
        </div>

        {/* Prerequisites */}
        {event.prerequisites.length > 0 && (
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
              📋 Prerequisites
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
              {event.prerequisites.map((prereq) => (
                <span
                  key={prereq}
                  className={`badge ${currentCerts.includes(prereq) ? 'badge-success' : 'badge-alert'}`}
                >
                  {prereq} {currentCerts.includes(prereq) && '✓'}
                </span>
              ))}
            </div>
            {!meetsPrerequisites && (
              <p style={{ fontSize: '0.875rem', color: 'var(--alert)', margin: 0 }}>
                ⚠️ You must complete all prerequisites before registering for this training.
              </p>
            )}
          </div>
        )}

        {/* What to Bring */}
        {event.whatToBring.length > 0 && (
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
              🎒 What to Bring
            </h4>
            <ul style={{ paddingLeft: '1.5rem', margin: 0 }}>
              {event.whatToBring.map((item, idx) => (
                <li key={idx} style={{ marginBottom: '0.5rem' }}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* What You'll Learn */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            🎯 What You'll Learn
          </h4>
          <p style={{ marginBottom: 'var(--spacing-sm)' }}>
            This hands-on training session will equip you with practical skills in {event.type}. You'll gain:
          </p>
          <ul style={{ paddingLeft: '1.5rem', margin: 0 }}>
            <li>Hands-on practice with industry equipment</li>
            <li>Safety procedures and best practices</li>
            <li>Real-world scenarios and problem-solving</li>
            <li>Certification upon successful completion</li>
            <li>Networking opportunities with instructors and peers</li>
          </ul>
        </div>

        {/* Pricing & Funding */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            💰 Cost & Funding
          </h4>
          <div style={{
            padding: 'var(--spacing-md)',
            backgroundColor: 'rgba(212, 165, 116, 0.1)',
            borderRadius: 'var(--radius-sm)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Training Cost:</span>
              <strong style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>${event.cost}</strong>
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginTop: '0.5rem' }}>
              <p style={{ margin: '0 0 0.5rem 0' }}>💡 Funding options may be available:</p>
              <ul style={{ paddingLeft: '1.25rem', margin: 0 }}>
                <li>Employer sponsorship programs</li>
                <li>Workforce development grants</li>
                <li>Payment plans available</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div style={{
          padding: 'var(--spacing-md)',
          backgroundColor: 'rgba(122, 155, 118, 0.1)',
          borderRadius: 'var(--radius-sm)',
          borderLeft: '4px solid var(--success)'
        }}>
          <h5 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            ℹ️ Important Information
          </h5>
          <ul style={{ paddingLeft: '1.25rem', margin: 0, fontSize: '0.875rem' }}>
            <li>Arrive 15 minutes early for check-in</li>
            <li>Wear appropriate work attire and safety gear</li>
            <li>Certificate issued upon successful completion</li>
            <li>Refreshments and lunch provided</li>
            <li>Limited seats - register early to secure your spot</li>
          </ul>
        </div>
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        title="Registration Confirmed!"
        message={`You're registered for ${event.name} on ${event.date}. A confirmation email with details and directions has been sent to your email. See you there!`}
        icon="🎉"
        actionLabel="Add to Calendar"
      />
    </>
  );
};

export const TrainingEventFooter = ({ 
  onRegister, 
  onMoreInfo,
  onGetPrerequisites,
  canRegister 
}: { 
  onRegister: () => void;
  onMoreInfo: () => void;
  onGetPrerequisites: () => void;
  canRegister: boolean;
}) => (
  <>
    <button className="btn btn-primary" onClick={onRegister} disabled={!canRegister}>
      {canRegister ? 'Register Now' : 'Prerequisites Required'}
    </button>
    <button className="btn btn-outline" onClick={onMoreInfo}>
      More Information
    </button>
    {!canRegister && (
      <button className="btn btn-secondary" onClick={onGetPrerequisites}>
        Get Prerequisites
      </button>
    )}
  </>
);

export default TrainingEventDetails;