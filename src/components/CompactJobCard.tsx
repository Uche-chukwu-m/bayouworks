import { useAuth } from '../context/AuthContext';
import { Job } from '../types';
import { pathfinder } from '../utils/pathfinder';

interface CompactJobCardProps {
  job: Job;
  onViewDetails: () => void;
}

const CompactJobCard = ({ job, onViewDetails }: CompactJobCardProps) => {
  const { user } = useAuth();
  const currentCerts = user?.certifications || [];
  const match = pathfinder.calculateMatchScore(currentCerts, job);

  return (
    <div className="card" style={{ cursor: 'pointer' }} onClick={onViewDetails}>
      <div className="card-header">
        <div style={{ flex: 1 }}>
          <h4 className="card-title">{job.title}</h4>
          <p className="card-subtitle">
            {job.company} • {job.location} ({job.distance} miles)
          </p>
        </div>
        {job.isFastTrack && match.score >= 80 && (
          <span className="fast-track-badge">Fast-Track</span>
        )}
      </div>

      <div className="card-body">
        <div style={{ marginBottom: 'var(--spacing-sm)' }}>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${match.score}%` }} />
          </div>
          <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
            <strong>Match: {match.score}%</strong> - {match.message}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 'var(--spacing-xs)', flexWrap: 'wrap' }}>
          <span className="badge badge-success">{job.salaryRange}</span>
          <span className="badge badge-primary">{job.schedule.split(',')[0]}</span>
          {match.missingSkills.length === 0 && (
            <span className="badge badge-success">✓ Fully Qualified</span>
          )}
          {match.missingSkills.length > 0 && (
            <span className="badge badge-alert">{match.missingSkills.length} skills needed</span>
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

export default CompactJobCard;