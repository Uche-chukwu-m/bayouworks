import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Job } from '../types';
import { pathfinder } from '../utils/pathfinder';
import ConfirmationModal from './ConfirmationModal';

interface JobDetailsProps {
  job: Job;
}

const JobDetails = ({ job }: JobDetailsProps) => {
  const { user } = useAuth();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const currentCerts = user?.certifications || [];
  const match = pathfinder.calculateMatchScore(currentCerts, job);

  return (
    <>
      <div>
        {/* Quick Info */}
        <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)', flexWrap: 'wrap' }}>
          <span className="badge badge-primary">{job.location} • {job.distance} miles</span>
          <span className="badge badge-success">{job.salaryRange}</span>
          {job.isFastTrack && match.score >= 80 && (
            <span className="fast-track-badge">Fast-Track</span>
          )}
        </div>

        {/* Match Score */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ marginBottom: 'var(--spacing-sm)' }}>Your Match</h4>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${match.score}%` }} />
          </div>
          <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
            <strong>{match.score}%</strong> - {match.message}
          </p>
        </div>

        {/* Description */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            📄 Job Description
          </h4>
          <p>{job.description}</p>
        </div>

        {/* Requirements */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            ✅ Requirements
          </h4>
          <ul style={{ paddingLeft: '1.5rem', margin: 0 }}>
            {job.requirements.map((req, idx) => (
              <li key={idx} style={{ marginBottom: '0.5rem' }}>{req}</li>
            ))}
          </ul>
        </div>

        {/* Required Certifications */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            🎓 Required Certifications
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {job.requiredCertifications.map((cert) => (
              <span
                key={cert}
                className={`badge ${currentCerts.includes(cert) ? 'badge-success' : 'badge-alert'}`}
              >
                {cert} {currentCerts.includes(cert) && '✓'}
              </span>
            ))}
          </div>
        </div>

        {/* Preferred Certifications */}
        {job.preferredCertifications.length > 0 && (
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
              ⭐ Preferred Certifications
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {job.preferredCertifications.map((cert) => (
                <span
                  key={cert}
                  className={`badge ${currentCerts.includes(cert) ? 'badge-success' : 'badge-primary'}`}
                >
                  {cert} {currentCerts.includes(cert) && '✓'}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Schedule */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            🕐 Schedule
          </h4>
          <p>{job.schedule}</p>
        </div>

        {/* Benefits */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            🎁 Benefits
          </h4>
          <ul style={{ paddingLeft: '1.5rem', margin: 0 }}>
            {job.benefits.map((benefit, idx) => (
              <li key={idx} style={{ marginBottom: '0.5rem' }}>{benefit}</li>
            ))}
          </ul>
        </div>

        {/* Application Info */}
        <div style={{ 
          padding: 'var(--spacing-md)', 
          backgroundColor: 'rgba(212, 165, 116, 0.1)', 
          borderRadius: 'var(--radius-sm)',
          marginBottom: 'var(--spacing-lg)'
        }}>
          <p style={{ margin: 0, fontSize: '0.875rem' }}>
            <strong>Posted:</strong> {job.postedDate}
          </p>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.875rem' }}>
            <strong>Application Deadline:</strong> {job.applicationDeadline}
          </p>
        </div>

        {/* Skills Gap */}
        {match.missingSkills.length > 0 && (
          <div style={{ 
            padding: 'var(--spacing-md)', 
            backgroundColor: 'rgba(194, 123, 94, 0.1)', 
            borderRadius: 'var(--radius-sm)',
            borderLeft: '4px solid var(--alert)'
          }}>
            <h5 style={{ marginTop: 0 }}>Missing Skills</h5>
            <p style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
              You're close! Complete these certifications to qualify:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {match.missingSkills.map((skill) => (
                <span key={skill} className="badge badge-alert">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        title="Application Submitted!"
        message={`Your application for ${job.title} at ${job.company} has been submitted successfully. ${job.isFastTrack && match.score >= 80 ? 'As a Fast-Track candidate, you should hear back within 48 hours!' : 'The employer will review your application and contact you soon.'}`}
        icon="🎉"
      />
    </>
  );
};

export const JobFooter = ({ 
  onApply, 
  onSave,
  onFindTraining,
  canApply 
}: { 
  onApply: () => void;
  onSave: () => void;
  onFindTraining: () => void;
  canApply: boolean;
}) => (
  <>
    <button className="btn btn-primary" onClick={onApply} disabled={!canApply}>
      {canApply ? 'Apply Now' : 'Complete Requirements First'}
    </button>
    <button className="btn btn-outline" onClick={onSave}>
      Save Job
    </button>
    {!canApply && (
      <button className="btn btn-secondary" onClick={onFindTraining}>
        Find Training
      </button>
    )}
  </>
);

export default JobDetails;