import { Course } from '../types';

interface CompactCourseCardProps {
  course: Course;
  onViewDetails: () => void;
}

const CompactCourseCard = ({ course, onViewDetails }: CompactCourseCardProps) => {
  return (
    <div className="card" style={{ cursor: 'pointer' }} onClick={onViewDetails}>
      <div className="card-header">
        <div style={{ flex: 1 }}>
          <h4 className="card-title">{course.name}</h4>
          <p className="card-subtitle">
            {course.provider} • {course.distance} miles away
          </p>
          <div style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
            ⭐ {course.rating} ({course.reviewCount} reviews)
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontWeight: 600, color: 'var(--primary)', fontSize: '1.25rem' }}>
            ${course.price}
          </div>
          <div style={{ fontSize: '0.75rem', color: course.seatsAvailable < 5 ? 'var(--alert)' : 'var(--success)' }}>
            {course.seatsAvailable} seats left
          </div>
        </div>
      </div>

      <div className="card-body">
        <div style={{ marginBottom: 'var(--spacing-sm)', fontSize: '0.875rem' }}>
          <div><strong>Next Class:</strong> {course.nextAvailableDate}</div>
          <div><strong>Duration:</strong> {course.duration}</div>
          <div><strong>Format:</strong> <span style={{ textTransform: 'capitalize' }}>{course.format}</span></div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--spacing-xs)', flexWrap: 'wrap' }}>
          {course.fundingOptions.includes('scholarship') && (
            <span className="badge badge-success">Scholarships Available</span>
          )}
          {course.fundingOptions.includes('employer-sponsored') && (
            <span className="badge badge-accent">Employer Sponsored</span>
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

export default CompactCourseCard;