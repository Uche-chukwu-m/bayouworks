import React, { useState } from 'react';

interface BecomeMentorModalProps {
  onClose: () => void;
  onSubmit: (mentorData: {
    bio: string;
    expertise: string[];
    availableFor: string[];
    linkedIn: string;
  }) => void;
}

export const BecomeMentorModal: React.FC<BecomeMentorModalProps> = ({ onClose, onSubmit }) => {
  const [bio, setBio] = useState('');
  const [expertise, setExpertise] = useState('');
  const [linkedIn, setLinkedIn] = useState('');
  const [availableFor, setAvailableFor] = useState<string[]>([]);

  const availabilityOptions = [
    { value: 'career-advice', label: 'Career Advice' },
    { value: 'technical-mentorship', label: 'Technical Mentorship' },
    { value: 'leadership', label: 'Leadership Development' },
    { value: 'work-life-balance', label: 'Work-Life Balance' },
  ];

  const handleToggleAvailability = (value: string) => {
    if (availableFor.includes(value)) {
      setAvailableFor(availableFor.filter((v) => v !== value));
    } else {
      setAvailableFor([...availableFor, value]);
    }
  };

  const handleSubmit = () => {
    if (bio.trim() && expertise.trim() && availableFor.length > 0) {
      const expertiseArray = expertise.split(',').map((e) => e.trim()).filter((e) => e);
      onSubmit({
        bio: bio.trim(),
        expertise: expertiseArray,
        availableFor,
        linkedIn: linkedIn.trim(),
      });
      onClose();
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        padding: 'var(--spacing-md)',
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: '#1F1F1F',
          borderRadius: 'var(--radius-lg)',
          maxWidth: '700px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          border: '1px solid var(--border)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: 'var(--spacing-lg)',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'start',
          }}
        >
          <div>
            <h2 style={{ marginBottom: 'var(--spacing-xs)' }}>Become a Mentor</h2>
            <p className="text-sm" style={{ color: 'var(--secondary)' }}>
              Share your experience and help the next generation of women in oil & gas
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              color: 'var(--secondary)',
              padding: 0,
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: 'var(--spacing-lg)' }}>
          {/* Why Mentor */}
          <div
            style={{
              padding: 'var(--spacing-md)',
              background: 'rgba(74, 156, 151, 0.1)',
              border: '1px solid var(--primary)',
              borderRadius: 'var(--radius-md)',
              marginBottom: 'var(--spacing-lg)',
            }}
          >
            <h4 style={{ marginBottom: 'var(--spacing-sm)' }}>✨ Why Become a Mentor?</h4>
            <ul className="text-sm" style={{ marginLeft: 'var(--spacing-lg)', lineHeight: 1.8 }}>
              <li>Empower women entering and advancing in the industry</li>
              <li>Share your hard-earned knowledge and experience</li>
              <li>Build your leadership and coaching skills</li>
              <li>Expand your professional network</li>
              <li>Give back to the Louisiana oil & gas community</li>
            </ul>
          </div>

          {/* Bio */}
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <label
              htmlFor="bio"
              style={{ display: 'block', marginBottom: 'var(--spacing-sm)', fontWeight: 600 }}
            >
              Your Story *
            </label>
            <textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell mentees about your journey... How did you get into the industry? What challenges have you overcome? What advice would you give your younger self?"
              className="input"
              rows={6}
              style={{ width: '100%', resize: 'vertical' }}
            />
            <div className="text-xs" style={{ color: 'var(--secondary)', marginTop: 'var(--spacing-xs)' }}>
              Share your background, experiences, and what makes you passionate about mentoring.
            </div>
          </div>

          {/* Expertise */}
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <label
              htmlFor="expertise"
              style={{ display: 'block', marginBottom: 'var(--spacing-sm)', fontWeight: 600 }}
            >
              Areas of Expertise *
            </label>
            <input
              id="expertise"
              type="text"
              value={expertise}
              onChange={(e) => setExpertise(e.target.value)}
              placeholder="e.g., Offshore Operations, Well Production, Safety Management, Team Leadership"
              className="input"
              style={{ width: '100%' }}
            />
            <div className="text-xs" style={{ color: 'var(--secondary)', marginTop: 'var(--spacing-xs)' }}>
              Separate multiple areas with commas.
            </div>
          </div>

          {/* Available For */}
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <label style={{ display: 'block', marginBottom: 'var(--spacing-sm)', fontWeight: 600 }}>
              I can help with: *
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-sm)' }}>
              {availabilityOptions.map((option) => {
                const isSelected = availableFor.includes(option.value);
                return (
                  <button
                    key={option.value}
                    onClick={() => handleToggleAvailability(option.value)}
                    style={{
                      padding: 'var(--spacing-md)',
                      border: `2px solid ${isSelected ? 'var(--primary)' : 'var(--border)'}`,
                      borderRadius: 'var(--radius-md)',
                      background: isSelected ? 'rgba(74, 156, 151, 0.1)' : 'transparent',
                      color: 'var(--text)',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      fontWeight: isSelected ? 600 : 400,
                      textAlign: 'left',
                      transition: 'var(--transition)',
                    }}
                  >
                    <div style={{ marginBottom: '0.25rem' }}>
                      {isSelected ? '✓' : '○'} {option.label}
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="text-xs" style={{ color: 'var(--secondary)', marginTop: 'var(--spacing-xs)' }}>
              Select all that apply.
            </div>
          </div>

          {/* LinkedIn */}
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <label
              htmlFor="linkedin"
              style={{ display: 'block', marginBottom: 'var(--spacing-sm)', fontWeight: 600 }}
            >
              LinkedIn Profile <span style={{ color: 'var(--secondary)', fontWeight: 400 }}>(optional)</span>
            </label>
            <input
              id="linkedin"
              type="url"
              value={linkedIn}
              onChange={(e) => setLinkedIn(e.target.value)}
              placeholder="https://linkedin.com/in/yourprofile"
              className="input"
              style={{ width: '100%' }}
            />
            <div className="text-xs" style={{ color: 'var(--secondary)', marginTop: 'var(--spacing-xs)' }}>
              Help mentees learn more about your professional background.
            </div>
          </div>

          {/* What Happens Next */}
          <div
            style={{
              padding: 'var(--spacing-md)',
              background: 'var(--neutral-bg)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <h4 style={{ marginBottom: 'var(--spacing-sm)', fontSize: '0.875rem' }}>📋 What happens next?</h4>
            <ol className="text-sm" style={{ marginLeft: 'var(--spacing-lg)', lineHeight: 1.8, color: 'var(--secondary)' }}>
              <li>Your application will be reviewed by our team</li>
              <li>We'll verify your credentials and experience</li>
              <li>You'll receive mentorship training resources</li>
              <li>Your profile will be added to the mentor directory</li>
              <li>Mentees can request to connect with you</li>
            </ol>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: 'var(--spacing-lg)',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            gap: 'var(--spacing-md)',
            justifyContent: 'flex-end',
          }}
        >
          <button onClick={onClose} className="btn btn-secondary">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="btn btn-primary"
            disabled={!bio.trim() || !expertise.trim() || availableFor.length === 0}
            style={{
              opacity: !bio.trim() || !expertise.trim() || availableFor.length === 0 ? 0.5 : 1,
            }}
          >
            Submit Application
          </button>
        </div>
      </div>
    </div>
  );
};
