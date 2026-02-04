import { useAuth } from '../context/AuthContext';
import { Apprenticeship } from '../types';

interface CompactApprenticeshipCardProps {
  apprenticeship: Apprenticeship;
  onViewDetails: () => void;
}

const CompactApprenticeshipCard = ({ apprenticeship, onViewDetails }: CompactApprenticeshipCardProps) => {
  const { user } = useAuth();
  const currentCerts = user?.certifications || [];
  const meetsRequirements = apprenticeship.requiredCertifications.every(cert => currentCerts.includes(cert));

  return (
    <div className="card" style={{ cursor: 'pointer' }} onClick={onViewDetails}>
      <div className="card-header">
        <div style={{ flex: 1 }}>
          <h4 className="card-title">{apprenticeship.title}</h4>
          <p className="card-subtitle">
            {apprenticeship.employer} • {apprenticeship.location}
          </p>
        </div>
        <span className="badge badge-success">{apprenticeship.duration}</span>
      </div>

      <div className="card-body">
        <div style={{
          padding: 'var(--spacing-sm)',
          backgroundColor: 'rgba(122, 155, 118, 0.1)',
          borderRadius: 'var(--radius-sm)',
          marginBottom: 'var(--spacing-sm)'
        }}>
          <div style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem' }}>
            Wage Progression:
          </div>
          <div style={{ fontSize: '1rem', color: 'var(--success)', fontWeight: 600 }}>
            {apprenticeship.wageProgression}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--spacing-xs)', flexWrap: 'wrap' }}>
          <span className="badge badge-primary">Start: {apprenticeship.startDate}</span>
          {meetsRequirements ? (
            <span className="badge badge-success">✓ You Qualify</span>
          ) : (
            <span className="badge badge-alert">{apprenticeship.requiredCertifications.filter(c => !currentCerts.includes(c)).length} certs needed</span>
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

export default CompactApprenticeshipCard;