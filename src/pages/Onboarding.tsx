import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { certifications } from '../data/certifications';
import { mockGeocode, lafourcheParishCities } from '../utils/geocoding';

const OnboardingFlow = () => {
  const { user, completeOnboarding } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(1);

  // Form state
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [selectedCerts, setSelectedCerts] = useState<string[]>([]);
  const [interests, setInterests] = useState<string[]>([]);

  const totalSteps = 4;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    const coordinates = mockGeocode(zip);

    completeOnboarding({
      name,
      phone,
      address: {
        street,
        city,
        zip,
        coordinates,
      },
      certifications: selectedCerts,
      interests,
    });

    // Redirect to original destination or home
    const from = (location.state as any)?.from || '/';
    navigate(from);
  };

  const toggleCert = (certId: string) => {
    setSelectedCerts((prev) =>
      prev.includes(certId) ? prev.filter((c) => c !== certId) : [...prev, certId]
    );
  };

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const handleNoCerts = () => {
    setSelectedCerts([]);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return name.trim().length > 0;
      case 2:
        return street.trim().length > 0 && city.trim().length > 0 && zip.trim().length === 5;
      case 3:
        return true; // Certifications are optional
      case 4:
        return true; // Interests are optional
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div>
            <h2 style={{ marginBottom: 'var(--spacing-sm)' }}>Welcome to BayouWorks!</h2>
            <p style={{ color: 'var(--secondary)', marginBottom: 'var(--spacing-lg)' }}>
              Let's personalize your experience. We'll help you find the perfect career path.
            </p>

            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                autoFocus
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                className="form-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(985) 555-1234"
              />
              <small style={{ color: 'var(--secondary)', fontSize: '0.875rem' }}>
                We'll use this to send you updates about job opportunities
              </small>
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            <h2 style={{ marginBottom: 'var(--spacing-sm)' }}>Where are you located?</h2>
            <p style={{ color: 'var(--secondary)', marginBottom: 'var(--spacing-lg)' }}>
              This helps us show you training and jobs nearby. Your address is required to calculate
              distances.
            </p>

            <div className="form-group">
              <label className="form-label">Street Address *</label>
              <input
                type="text"
                className="form-input"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="123 Main Street"
                autoFocus
              />
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">City *</label>
                <select
                  className="form-select"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  <option value="">Select city...</option>
                  {lafourcheParishCities.map((cityName) => (
                    <option key={cityName} value={cityName}>
                      {cityName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">ZIP Code *</label>
                <input
                  type="text"
                  className="form-input"
                  value={zip}
                  onChange={(e) => setZip(e.target.value.replace(/\D/g, '').slice(0, 5))}
                  placeholder="70301"
                  maxLength={5}
                />
              </div>
            </div>

            <div
              style={{
                padding: 'var(--spacing-sm)',
                backgroundColor: 'rgba(122, 155, 118, 0.1)',
                borderRadius: 'var(--radius-sm)',
                marginTop: 'var(--spacing-md)',
              }}
            >
              <small style={{ color: 'var(--success)', fontSize: '0.875rem' }}>
                ✓ Your address helps us calculate accurate distances to training centers, jobs, and
                childcare facilities.
              </small>
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <h2 style={{ marginBottom: 'var(--spacing-sm)' }}>Do you have any certifications?</h2>
            <p style={{ color: 'var(--secondary)', marginBottom: 'var(--spacing-md)' }}>
              Select all that apply. This helps us show you jobs you're qualified for and recommend
              your next steps.
            </p>

            <div style={{ marginBottom: 'var(--spacing-md)' }}>
              <button
                onClick={handleNoCerts}
                className="btn btn-outline btn-small"
                style={{
                  backgroundColor:
                    selectedCerts.length === 0 ? 'rgba(44, 95, 93, 0.1)' : 'transparent',
                }}
              >
                I don't have any certifications yet
              </button>
            </div>

            <div className="grid grid-2" style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {certifications.map((cert) => (
                <label
                  key={cert.id}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 'var(--spacing-xs)',
                    padding: 'var(--spacing-sm)',
                    border: '2px solid var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    transition: 'var(--transition)',
                    backgroundColor: selectedCerts.includes(cert.id)
                      ? 'rgba(44, 95, 93, 0.1)'
                      : 'transparent',
                    borderColor: selectedCerts.includes(cert.id)
                      ? 'var(--primary)'
                      : 'var(--border)',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selectedCerts.includes(cert.id)}
                    onChange={() => toggleCert(cert.id)}
                    style={{ marginTop: '0.25rem', width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500, fontSize: '0.875rem' }}>{cert.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>
                      {cert.category}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            <h2 style={{ marginBottom: 'var(--spacing-sm)' }}>What interests you?</h2>
            <p style={{ color: 'var(--secondary)', marginBottom: 'var(--spacing-lg)' }}>
              Select the sectors you'd like to explore. We'll prioritize showing you opportunities
              in these areas.
            </p>

            <div className="grid grid-2">
              {[
                'Oil & Gas',
                'Maritime/Offshore',
                'Industrial Manufacturing',
                'Environmental Services',
                'Construction',
                'Mining',
              ].map((interest) => (
                <label
                  key={interest}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-sm)',
                    padding: 'var(--spacing-md)',
                    border: '2px solid var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    transition: 'var(--transition)',
                    backgroundColor: interests.includes(interest)
                      ? 'rgba(212, 165, 116, 0.1)'
                      : 'transparent',
                    borderColor: interests.includes(interest) ? 'var(--accent)' : 'var(--border)',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={interests.includes(interest)}
                    onChange={() => toggleInterest(interest)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <span style={{ fontWeight: 500 }}>{interest}</span>
                </label>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '800px' }}>
        {/* Progress Bar */}
        <div style={{ marginBottom: 'var(--spacing-xl)' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 'var(--spacing-sm)',
            }}
          >
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                style={{
                  flex: 1,
                  height: '4px',
                  backgroundColor:
                    step <= currentStep ? 'var(--primary)' : 'var(--border)',
                  marginRight: step < 4 ? 'var(--spacing-xs)' : '0',
                  borderRadius: '2px',
                  transition: 'var(--transition)',
                }}
              />
            ))}
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--secondary)' }}>
            Step {currentStep} of {totalSteps}
          </div>
        </div>

        {/* Step Content */}
        <div className="card" style={{ padding: 'var(--spacing-xl)' }}>
          {renderStep()}

          {/* Navigation Buttons */}
          <div className="flex-between" style={{ marginTop: 'var(--spacing-xl)', gap: 'var(--spacing-sm)', flexWrap: 'wrap' }}>
            <button
              onClick={handleBack}
              className="btn btn-outline"
              disabled={currentStep === 1}
              style={{
                opacity: currentStep === 1 ? 0.5 : 1,
                cursor: currentStep === 1 ? 'not-allowed' : 'pointer',
                minWidth: '100px',
              }}
            >
              Back
            </button>

            {currentStep < totalSteps ? (
              <button
                onClick={handleNext}
                className="btn btn-primary"
                disabled={!canProceed()}
                style={{
                  opacity: !canProceed() ? 0.5 : 1,
                  cursor: !canProceed() ? 'not-allowed' : 'pointer',
                  minWidth: '100px',
                }}
              >
                Next
              </button>
            ) : (
              <button 
                onClick={handleComplete} 
                className="btn btn-accent"
                style={{
                  minWidth: '140px',
                }}
              >
                Complete Setup
              </button>
            )}
          </div>
        </div>

        {/* Selected Count (for steps 3 and 4) */}
        {currentStep === 3 && selectedCerts.length > 0 && (
          <div style={{ textAlign: 'center', marginTop: 'var(--spacing-md)' }}>
            <span className="badge badge-success">
              {selectedCerts.length} certification{selectedCerts.length !== 1 ? 's' : ''} selected
            </span>
          </div>
        )}

        {currentStep === 4 && interests.length > 0 && (
          <div style={{ textAlign: 'center', marginTop: 'var(--spacing-md)' }}>
            <span className="badge badge-accent">
              {interests.length} interest{interests.length !== 1 ? 's' : ''} selected
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default OnboardingFlow;