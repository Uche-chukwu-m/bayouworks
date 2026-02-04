import { useState, useImperativeHandle, forwardRef } from 'react';
import { Course } from '../types';
import ConfirmationModal from './ConfirmationModal';

interface CourseDetailsProps {
  course: Course;
}

export interface CourseDetailsHandles {
  handleEnroll: () => void;
  handleContactProvider: () => void;
  handleSaveToWishlist: () => void;
}

const CourseDetails = forwardRef<CourseDetailsHandles, CourseDetailsProps>(({ course }, ref) => {
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleEnroll = () => {
    setShowConfirmation(true);
  };

  const handleContactProvider = () => {
    const phone = '985-555-' + Math.floor(1000 + Math.random() * 9000);
    alert(`Contact ${course.provider}\n\nPhone: ${phone}\nEmail: info@${course.provider.toLowerCase().replace(/\s+/g, '')}.com\n\nIn a real app, this would show a contact form.`);
  };

  const handleSaveToWishlist = () => {
    alert(`"${course.name}" added to your wishlist!\n\nIn a real app, this would save to your profile.`);
  };

  useImperativeHandle(ref, () => ({
    handleEnroll,
    handleContactProvider,
    handleSaveToWishlist
  }));

  return (
    <>
      <div>
        {/* Quick Info */}
        <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)', flexWrap: 'wrap' }}>
          <span className="badge badge-primary">{course.provider}</span>
          <span className="badge badge-success">⭐ {course.rating} ({course.reviewCount})</span>
          <span className="badge badge-accent">${course.price}</span>
          <span className={`badge ${course.seatsAvailable < 5 ? 'badge-alert' : 'badge-success'}`}>
            {course.seatsAvailable} seats left
          </span>
        </div>

        {/* Description */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            📄 Course Description
          </h4>
          <p>{course.description}</p>
        </div>

        {/* Key Details */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            📅 Course Details
          </h4>
          <div className="grid grid-2" style={{ gap: '0.75rem' }}>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Next Class:</strong>
              <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>{course.nextAvailableDate}</div>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Duration:</strong>
              <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>{course.duration}</div>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Format:</strong>
              <div style={{ fontSize: '0.875rem', color: 'var(--secondary)', textTransform: 'capitalize' }}>
                {course.format}
              </div>
            </div>
            <div>
              <strong style={{ fontSize: '0.875rem' }}>Schedule:</strong>
              <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>{course.schedule}</div>
            </div>
          </div>
        </div>

        {/* Location */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            📍 Location
          </h4>
          <p style={{ margin: 0 }}>{course.address}</p>
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: 'var(--secondary)' }}>
            {course.distance} miles from you
          </p>
        </div>

        {/* Syllabus */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            📚 Course Syllabus
          </h4>
          <ul style={{ paddingLeft: '1.5rem', margin: 0 }}>
            {course.syllabus.map((item, idx) => (
              <li key={idx} style={{ marginBottom: '0.5rem' }}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Instructor */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            👨‍🏫 Instructor
          </h4>
          <p style={{ margin: 0, fontWeight: 600 }}>{course.instructor}</p>
        </div>

        {/* Funding Options */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            💰 Funding Options
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {course.fundingOptions.map((option) => (
              <span key={option} className="badge badge-success" style={{ textTransform: 'capitalize' }}>
                {option.replace('-', ' ')}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing Breakdown */}
        <div style={{ 
          padding: 'var(--spacing-md)', 
          backgroundColor: 'rgba(122, 155, 118, 0.1)', 
          borderRadius: 'var(--radius-sm)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span>Course Price:</span>
            <strong>${course.price}</strong>
          </div>
          {course.fundingOptions.includes('scholarship') && (
            <div style={{ fontSize: '0.875rem', color: 'var(--success)' }}>
              ✓ Scholarships available - you may qualify for reduced tuition
            </div>
          )}
          {course.fundingOptions.includes('employer-sponsored') && (
            <div style={{ fontSize: '0.875rem', color: 'var(--success)' }}>
              ✓ Employer sponsorship available - check with your employer
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        title="Enrollment Request Sent!"
        message={`Your enrollment request for ${course.name} has been submitted. ${course.provider} will contact you within 24 hours to complete registration and process payment.`}
        icon="📚"
      />
    </>
  );
});

CourseDetails.displayName = 'CourseDetails';

export const CourseFooter = ({ 
  onEnroll,
  onContact,
  onSave
}: { 
  onEnroll: () => void;
  onContact: () => void;
  onSave: () => void;
}) => (
  <>
    <button className="btn btn-primary" onClick={onEnroll}>
      Enroll Now
    </button>
    <button className="btn btn-outline" onClick={onContact}>
      Contact Provider
    </button>
    <button className="btn btn-secondary" onClick={onSave}>
      Save to Wishlist
    </button>
  </>
);

export default CourseDetails;