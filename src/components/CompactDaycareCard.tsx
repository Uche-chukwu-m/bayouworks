import { Daycare } from '../types';

interface CompactDaycareCardProps {
  daycare: Daycare;
  onViewDetails: () => void;
}

const CompactDaycareCard = ({ daycare, onViewDetails }: CompactDaycareCardProps) => {
  const totalAvailable = Object.values(daycare.capacity).reduce((sum, val) => sum + val, 0);

  return (
    <div className="card" style={{ cursor: 'pointer' }} onClick={onViewDetails}>
      <div className="card-header">
        <div style={{ flex: 1 }}>
          <h4 className="card-title">{daycare.name}</h4>
          <p className="card-subtitle">
            {daycare.address} • {daycare.distance} miles away
          </p>
          <div style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
            ⭐ {daycare.rating} ({daycare.reviewCount} reviews)
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--primary)' }}>
            {daycare.priceRange}
          </div>
        </div>
      </div>

      <div className="card-body">
        <div style={{
          padding: 'var(--spacing-sm)',
          backgroundColor: totalAvailable > 0 ? 'rgba(122, 155, 118, 0.1)' : 'rgba(194, 123, 94, 0.1)',
          borderRadius: 'var(--radius-sm)',
          marginBottom: 'var(--spacing-sm)',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '1.25rem',
            fontWeight: 600,
            color: totalAvailable > 0 ? 'var(--success)' : 'var(--alert)'
          }}>
            {totalAvailable > 0 ? `🟢 ${totalAvailable} spots available today` : '🔴 Currently full'}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--spacing-xs)', flexWrap: 'wrap' }}>
          {daycare.acceptsSubsidies && (
            <span className="badge badge-success">✓ Accepts Subsidies</span>
          )}
          {daycare.employerNetwork.length > 0 && (
            <span className="badge badge-accent">✓ Employer Network</span>
          )}
          {daycare.hours.includes('24 hours') && (
            <span className="badge badge-primary">24/7 Care</span>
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

export default CompactDaycareCard;