import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Report } from '../types';
import { supportResources } from '../data/resources';

interface FormErrors {
  company?: string;
  description?: string;
}

const ReportConcern = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [caseNumber, setCaseNumber] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  
  const [formData, setFormData] = useState<Report>({
    type: 'harassment',
    isUrgent: false,
    isAnonymous: true,
    incidentDate: '',
    description: '',
  });

  const handleQuickExit = () => {
    // Clear form data
    setFormData({
      type: 'harassment',
      isUrgent: false,
      isAnonymous: true,
      incidentDate: '',
      description: '',
    });
    setErrors({});
    setTouched({});
    // Redirect to home
    navigate('/');
  };

  const validateStep2 = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.company?.trim()) {
      newErrors.company = 'Company name is required';
    }
    
    if (!formData.description?.trim()) {
      newErrors.description = 'Please describe the incident';
    } else if (formData.description.trim().length < 20) {
      newErrors.description = 'Please provide more details (at least 20 characters)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleStep2Continue = () => {
    setTouched({ company: true, description: true });
    if (validateStep2()) {
      setStep(3);
    }
  };

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
    validateStep2();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate case number
    const timestamp = Date.now();
    const randomNum = Math.floor(Math.random() * 10000);
    const generatedCaseNumber = `BW-${timestamp}-${randomNum}`;
    
    setCaseNumber(generatedCaseNumber);
    
    // In production, this would send to backend
    console.log('Report submitted:', { ...formData, caseNumber: generatedCaseNumber });
    
    // Move to confirmation
    setStep(4);
  };

  const renderStepIndicator = () => (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      gap: 'var(--spacing-sm)',
      marginBottom: 'var(--spacing-lg)',
    }}>
      {[1, 2, 3].map((s) => (
        <div
          key={s}
          style={{
            width: step >= s ? '60px' : '40px',
            height: '4px',
            backgroundColor: step >= s ? 'var(--primary)' : 'var(--border)',
            borderRadius: '2px',
            transition: 'var(--transition)',
          }}
        />
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div>
      <h2 style={{ marginBottom: 'var(--spacing-md)' }}>What type of concern do you want to report?</h2>
      
      <div className="form-group">
        <label className="form-label">Type of Concern</label>
        <select
          className="form-select"
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value as Report['type'] })}
        >
          <option value="harassment">Harassment (Sexual, Verbal, or Physical)</option>
          <option value="discrimination">Discrimination (Gender, Race, Age, etc.)</option>
          <option value="safety">Safety Violation or Hazard</option>
          <option value="retaliation">Retaliation</option>
          <option value="wage-disparity">Wage Disparity or Pay Inequity</option>
          <option value="other">Other Workplace Concern</option>
        </select>
      </div>

      <div className="form-group">
        <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={formData.isUrgent}
            onChange={(e) => setFormData({ ...formData, isUrgent: e.target.checked })}
            style={{ width: '18px', height: '18px', cursor: 'pointer' }}
          />
          <span>This is an urgent matter requiring immediate attention</span>
        </label>
      </div>

      {formData.isUrgent && (
        <div className="card" style={{ backgroundColor: 'rgba(194, 123, 94, 0.1)', border: '1px solid var(--alert)' }}>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>
            <strong>If you are in immediate danger, please call 911.</strong>
            <br />
            For urgent support, contact the National Domestic Violence Hotline at{' '}
            <a href="tel:1-800-799-7233" style={{ color: 'var(--alert)', fontWeight: 600 }}>
              1-800-799-7233
            </a>
          </p>
        </div>
      )}

      <button
        onClick={() => setStep(2)}
        className="btn btn-primary"
        style={{ width: '100%', marginTop: 'var(--spacing-lg)' }}
      >
        Continue
      </button>
    </div>
  );

  const renderStep2 = () => (
    <div>
      <h2 style={{ marginBottom: 'var(--spacing-md)' }}>Tell us what happened</h2>

      <div className="form-group">
        <label className="form-label">When did this occur?</label>
        <input
          type="date"
          className="form-input"
          value={formData.incidentDate}
          onChange={(e) => setFormData({ ...formData, incidentDate: e.target.value })}
          max={new Date().toISOString().split('T')[0]}
        />
      </div>

      <div className="form-group">
        <label className="form-label">
          Company Name <span style={{ color: 'var(--alert)' }}>*</span>
        </label>
        <input
          type="text"
          className={`form-input ${touched.company && errors.company ? 'input-error' : ''}`}
          value={formData.company || ''}
          onChange={(e) => {
            setFormData({ ...formData, company: e.target.value });
            if (touched.company) validateStep2();
          }}
          onBlur={() => handleBlur('company')}
          placeholder="Enter company name"
          required
          aria-invalid={touched.company && !!errors.company}
          aria-describedby={errors.company ? 'company-error' : undefined}
        />
        {touched.company && errors.company && (
          <div id="company-error" className="error-message">{errors.company}</div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Location (Optional)</label>
        <input
          type="text"
          className="form-input"
          value={formData.location || ''}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          placeholder="City, facility name, or rig location"
        />
      </div>

      <div className="form-group">
        <label className="form-label">
          Description of Incident <span style={{ color: 'var(--alert)' }}>*</span>
        </label>
        <textarea
          className={`form-textarea ${touched.description && errors.description ? 'input-error' : ''}`}
          value={formData.description}
          onChange={(e) => {
            setFormData({ ...formData, description: e.target.value });
            if (touched.description) validateStep2();
          }}
          onBlur={() => handleBlur('description')}
          placeholder="Please describe what happened in as much detail as you're comfortable sharing..."
          rows={8}
          required
          style={{ resize: 'vertical', minHeight: '150px' }}
          aria-invalid={touched.description && !!errors.description}
          aria-describedby={errors.description ? 'description-error' : undefined}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {touched.description && errors.description ? (
            <div id="description-error" className="error-message">{errors.description}</div>
          ) : (
            <small style={{ color: 'var(--secondary)', fontSize: '0.875rem' }}>
              {formData.description.length} characters
            </small>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginTop: 'var(--spacing-lg)' }}>
        <button
          onClick={() => setStep(1)}
          className="btn btn-outline"
          style={{ flex: 1 }}
        >
          Back
        </button>
        <button
          onClick={handleStep2Continue}
          className="btn btn-primary"
          style={{ flex: 1 }}
        >
          Continue
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div>
      <h2 style={{ marginBottom: 'var(--spacing-md)' }}>Privacy & Contact Information</h2>

      <div className="card" style={{ backgroundColor: 'rgba(74, 156, 151, 0.1)', border: '1px solid var(--primary)' }}>
        <p style={{ margin: 0, fontSize: '0.9rem' }}>
          <strong>Your privacy is important to us.</strong> All reports are handled with strict confidentiality.
          Anonymous reports will be forwarded to appropriate authorities without identifying information.
        </p>
      </div>

      <div className="form-group" style={{ marginTop: 'var(--spacing-md)' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={formData.isAnonymous}
            onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
            style={{ width: '18px', height: '18px', cursor: 'pointer' }}
          />
          <span>Submit this report anonymously</span>
        </label>
      </div>

      {!formData.isAnonymous && (
        <>
          <div className="form-group">
            <label className="form-label">Your Name (Optional)</label>
            <input
              type="text"
              className="form-input"
              value={formData.contactInfo?.name || ''}
              onChange={(e) => setFormData({ 
                ...formData, 
                contactInfo: { ...formData.contactInfo, name: e.target.value }
              })}
              placeholder="Enter your name"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email (Optional)</label>
            <input
              type="email"
              className="form-input"
              value={formData.contactInfo?.email || ''}
              onChange={(e) => setFormData({ 
                ...formData, 
                contactInfo: { ...formData.contactInfo, email: e.target.value }
              })}
              placeholder="your.email@example.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone (Optional)</label>
            <input
              type="tel"
              className="form-input"
              value={formData.contactInfo?.phone || ''}
              onChange={(e) => setFormData({ 
                ...formData, 
                contactInfo: { ...formData.contactInfo, phone: e.target.value }
              })}
              placeholder="(555) 123-4567"
            />
          </div>
        </>
      )}

      <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginTop: 'var(--spacing-lg)' }}>
        <button
          onClick={() => setStep(2)}
          className="btn btn-outline"
          style={{ flex: 1 }}
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          className="btn btn-primary"
          style={{ flex: 1 }}
        >
          Submit Report
        </button>
      </div>
    </div>
  );

  const renderConfirmation = () => (
    <div style={{ textAlign: 'center' }}>
      <div style={{ 
        fontSize: '4rem', 
        marginBottom: 'var(--spacing-md)',
        color: 'var(--success)'
      }}>
        ✓
      </div>
      
      <h2 style={{ marginBottom: 'var(--spacing-sm)' }}>Report Submitted Successfully</h2>
      
      <p style={{ color: 'var(--secondary)', marginBottom: 'var(--spacing-lg)' }}>
        Thank you for reporting this concern. Your voice matters.
      </p>

      <div className="card" style={{ textAlign: 'left', backgroundColor: '#1F1F1F' }}>
        <h4 style={{ marginBottom: 'var(--spacing-sm)' }}>Your Case Reference Number:</h4>
        <div style={{ 
          fontSize: '1.5rem', 
          fontWeight: 700, 
          color: 'var(--primary)',
          fontFamily: 'monospace',
          padding: 'var(--spacing-sm)',
          backgroundColor: 'var(--neutral-bg)',
          borderRadius: 'var(--radius-sm)',
          textAlign: 'center',
        }}>
          {caseNumber}
        </div>
        <p style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginTop: 'var(--spacing-sm)', marginBottom: 0 }}>
          Save this number to check your case status. You can use it to track your report without logging in.
        </p>
      </div>

      <div className="card" style={{ textAlign: 'left', marginTop: 'var(--spacing-md)' }}>
        <h4 style={{ marginBottom: 'var(--spacing-sm)' }}>What Happens Next:</h4>
        <ul style={{ marginLeft: '1.25rem', color: 'var(--text-primary)' }}>
          <li>Your report will be forwarded to appropriate authorities within 24-48 hours</li>
          <li>If you provided contact information, you may receive follow-up communication</li>
          <li>All information is handled with strict confidentiality</li>
          <li>Resources and support are available to you at any time</li>
        </ul>
      </div>

      <div style={{ marginTop: 'var(--spacing-lg)' }}>
        <h4 style={{ marginBottom: 'var(--spacing-md)' }}>Support Resources Available Now:</h4>
        <div className="grid grid-2" style={{ gap: 'var(--spacing-sm)' }}>
          {supportResources.slice(0, 4).map((resource) => (
            <div key={resource.id} className="card" style={{ padding: 'var(--spacing-sm)' }}>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '4px' }}>
                {resource.name}
              </div>
              {resource.phone && (
                <a 
                  href={`tel:${resource.phone}`} 
                  style={{ color: 'var(--primary)', fontSize: '0.875rem', display: 'block' }}
                >
                  {resource.phone}
                </a>
              )}
              <div style={{ fontSize: '0.75rem', color: 'var(--secondary)', marginTop: '4px' }}>
                {resource.availability}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => navigate('/')}
        className="btn btn-primary"
        style={{ width: '100%', marginTop: 'var(--spacing-xl)' }}
      >
        Return to Home
      </button>
    </div>
  );

  return (
    <div className="page">
      <div className="container">
        {/* Quick Exit Button */}
        <div style={{ 
          position: 'fixed', 
          top: '100px', 
          right: 'var(--spacing-md)', 
          zIndex: 50,
        }}>
          <button
            onClick={handleQuickExit}
            className="btn btn-alert"
            style={{ 
              backgroundColor: '#EB001B',
              color: 'var(--white)',
              fontSize: '0.875rem',
              padding: '0.5rem 1rem',
            }}
          >
            ← Quick Exit
          </button>
        </div>

        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          {step < 4 && (
            <>
              <div className="page-header" style={{ textAlign: 'center' }}>
                <h1 className="page-title">Report a Workplace Concern</h1>
                <p className="page-description">
                  Your safety and well-being matter. This form is confidential and secure.
                </p>
              </div>

              {renderStepIndicator()}
            </>
          )}

          <div className="card" style={{ padding: 'var(--spacing-lg)' }}>
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
            {step === 4 && renderConfirmation()}
          </div>

          {step < 4 && (
            <div className="card" style={{ marginTop: 'var(--spacing-md)', padding: 'var(--spacing-md)' }}>
              <h4 style={{ fontSize: '0.95rem', marginBottom: 'var(--spacing-sm)' }}>
                Need immediate help?
              </h4>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                <p style={{ margin: '0 0 8px 0' }}>
                  <strong>National Domestic Violence Hotline:</strong>{' '}
                  <a href="tel:1-800-799-7233" style={{ color: 'var(--primary)' }}>1-800-799-7233</a>
                </p>
                <p style={{ margin: '0 0 8px 0' }}>
                  <strong>RAINN Sexual Assault Hotline:</strong>{' '}
                  <a href="tel:1-800-656-4673" style={{ color: 'var(--primary)' }}>1-800-656-4673</a>
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Louisiana Coalition Against DV:</strong>{' '}
                  <a href="tel:1-888-411-1333" style={{ color: 'var(--primary)' }}>1-888-411-1333</a>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportConcern;
