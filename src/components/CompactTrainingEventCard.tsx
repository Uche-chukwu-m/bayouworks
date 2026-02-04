import { useAuth } from '../context/AuthContext';
import { TrainingEvent } from '../types';

interface CompactTrainingEventCardProps {
  event: TrainingEvent;
  onViewDetails: () => void;
}

const CompactTrainingEventCard = ({ event, onViewDetails }: CompactTrainingEventCardProps) => {
  const { user } = useAuth();
  const currentCerts = user?.certifications || [];
  const meetsPrerequisites = event.prerequisites.length === 0 || event.prerequisites.every(prereq => currentCerts.includes(prereq));

  return (
    <div className="card" style={{ cursor: 'pointer' }} onClick={onViewDetails}>
      <div className="card-header">
        <div style={{ flex: 1 }}>
          <h4 className="card-title">{event.name}</h4>
          <p className="card-subtitle">
            {event.provider} • {event.location}
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontWeight: 600, color: 'var(--primary)', fontSize: '1.25rem' }}>
            ${event.cost}
          </div>
          <div style={{ fontSize: '0.75rem', color: event.seatsAvailable < 5 ? 'var(--alert)' : 'var(--success)' }}>
            {event.seatsAvailable} seats
          </div>
        </div>
      </div>

      <div className="card-body">
        <div style={{ marginBottom: 'var(--spacing-sm)', fontSize: '0.875rem' }}>
          <div><strong>Date:</strong> {event.date}</div>
          <div><strong>Duration:</strong> {event.duration}</div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--spacing-xs)', flexWrap: 'wrap' }}>
          <span className="badge badge-primary">{event.type}</span>
          {meetsPrerequisites ? (
            <span className="badge badge-success">✓ Ready to Register</span>
          ) : (
            <span className="badge badge-alert">Prerequisites Required</span>
          )}
        </div>
      </div>

      <div className="card-footer">
        <button className="btn btn-primary btn-small" onClick={(e) => { e.stopPropagation(); onViewDetails(); }}>
          View Details →
        </button>
      </div>
    </div>
  );
};

export default CompactTrainingEventCard;