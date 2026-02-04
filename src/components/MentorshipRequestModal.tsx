import React, { useState } from 'react';
import { Mentor } from '../types/mentor';

interface MentorshipRequestModalProps {
  mentor: Mentor;
  onClose: () => void;
  onSend: (message: string) => void;
}

export const MentorshipRequestModal: React.FC<MentorshipRequestModalProps> = ({ mentor, onClose, onSend }) => {
  const [message, setMessage] = useState('');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);

  const topicOptions = [
    { value: 'career-advice', label: 'Career Advice' },
    { value: 'technical-mentorship', label: 'Technical Mentorship' },
    { value: 'leadership', label: 'Leadership Development' },
    { value: 'work-life-balance', label: 'Work-Life Balance' },
  ];

  const handleTopicToggle = (topic: string) => {
    if (selectedTopics.includes(topic)) {
      setSelectedTopics(selectedTopics.filter(t => t !== topic));
    } else {
      setSelectedTopics([...selectedTopics, topic]);
    }
  };

  const handleSend = () => {
    if (message.trim() && selectedTopics.length > 0) {
      onSend(message);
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
          maxWidth: '600px',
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
            <h2 style={{ marginBottom: 'var(--spacing-xs)' }}>Request Mentorship</h2>
            <p className="text-sm" style={{ color: 'var(--secondary)' }}>
              Send a message to {mentor.name}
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
          {/* Mentor Info */}
          <div
            style={{
              display: 'flex',
              gap: 'var(--spacing-md)',
              marginBottom: 'var(--spacing-lg)',
              padding: 'var(--spacing-md)',
              background: 'var(--neutral-bg)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <img
              src={mentor.photo}
              alt={mentor.name}
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                objectFit: 'cover',
              }}
            />
            <div>
              <h4 style={{ marginBottom: '0.25rem' }}>{mentor.name}</h4>
              <div className="text-sm" style={{ color: 'var(--secondary)' }}>
                {mentor.title} at {mentor.company}
              </div>
              <div className="text-xs" style={{ color: 'var(--secondary)', marginTop: '0.25rem' }}>
                {mentor.yearsInIndustry} years in industry
              </div>
            </div>
          </div>

          {/* Topics */}
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <label style={{ display: 'block', marginBottom: 'var(--spacing-sm)', fontWeight: 600 }}>
              What would you like guidance on? *
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-sm)' }}>
              {topicOptions.map((topic) => {
                const isAvailable = mentor.availableFor.includes(topic.value as any);
                const isSelected = selectedTopics.includes(topic.value);
                
                return (
                  <button
                    key={topic.value}
                    onClick={() => isAvailable && handleTopicToggle(topic.value)}
                    disabled={!isAvailable}
                    style={{
                      padding: 'var(--spacing-sm) var(--spacing-md)',
                      border: `2px solid ${isSelected ? 'var(--primary)' : 'var(--border)'}`,
                      borderRadius: 'var(--radius-md)',
                      background: isSelected ? 'rgba(74, 156, 151, 0.1)' : 'transparent',
                      color: isAvailable ? 'var(--text)' : 'var(--secondary)',
                      cursor: isAvailable ? 'pointer' : 'not-allowed',
                      fontSize: '0.875rem',
                      fontWeight: isSelected ? 600 : 400,
                      opacity: isAvailable ? 1 : 0.5,
                      transition: 'var(--transition)',
                    }}
                  >
                    {isSelected && '✓ '}
                    {topic.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Message */}
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <label
              htmlFor="message"
              style={{ display: 'block', marginBottom: 'var(--spacing-sm)', fontWeight: 600 }}
            >
              Your Message *
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Introduce yourself and explain what you're hoping to learn from this mentorship..."
              className="input"
              rows={6}
              style={{ width: '100%', resize: 'vertical' }}
            />
            <div className="text-xs" style={{ color: 'var(--secondary)', marginTop: 'var(--spacing-xs)' }}>
              Be specific about your goals and what you hope to achieve.
            </div>
          </div>

          {/* Info Box */}
          <div
            style={{
              padding: 'var(--spacing-md)',
              background: 'rgba(74, 156, 151, 0.1)',
              border: '1px solid var(--primary)',
              borderRadius: 'var(--radius-md)',
              marginBottom: 'var(--spacing-lg)',
            }}
          >
            <div className="text-sm">
              <strong>💡 Tips for a great request:</strong>
              <ul style={{ marginTop: 'var(--spacing-xs)', marginLeft: 'var(--spacing-lg)', lineHeight: 1.6 }}>
                <li>Be clear about your current role and goals</li>
                <li>Explain why you chose this specific mentor</li>
                <li>Be respectful of their time and expertise</li>
                <li>Mention your availability for meetings</li>
              </ul>
            </div>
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
            onClick={handleSend}
            className="btn btn-primary"
            disabled={!message.trim() || selectedTopics.length === 0}
            style={{
              opacity: !message.trim() || selectedTopics.length === 0 ? 0.5 : 1,
            }}
          >
            Send Request
          </button>
        </div>
      </div>
    </div>
  );
};
