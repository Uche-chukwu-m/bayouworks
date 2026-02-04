import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { pathfinder } from '../utils/pathfinder';
import { certifications } from '../data/certifications';
import { jobs } from '../data/jobs';
import { Job, CareerPath } from '../types';

const CareerPathfinding = () => {
  const { user } = useAuth();
  const [currentCerts, setCurrentCerts] = useState<string[]>(user?.certifications || []);
  const [selectedJob, setSelectedJob] = useState<string>('');
  const [careerPath, setCareerPath] = useState<CareerPath | null>(null);
  const [showingRecommended, setShowingRecommended] = useState(false);

  const handleCertToggle = (certId: string) => {
    setCurrentCerts((prev) =>
      prev.includes(certId) ? prev.filter((c) => c !== certId) : [...prev, certId]
    );
    setCareerPath(null);
  };

  const handleFindPath = () => {
    if (!selectedJob) {
      alert('Please select a target job');
      return;
    }
    const path = pathfinder.findOptimalPath(currentCerts, selectedJob);
    setCareerPath(path);
    setShowingRecommended(false);
  };

  const handleShowRecommended = () => {
    setShowingRecommended(true);
    setCareerPath(null);
  };

  const handleGetNextCert = () => {
    const next = pathfinder.getNextCertification(currentCerts);
    if (next) {
      alert(`Recommended next certification: ${next.name}\n\n${next.description}`);
    } else {
      alert('You have completed all available certifications for your current path!');
    }
  };

  const getJobMatchScore = (job: Job) => {
    return pathfinder.calculateMatchScore(currentCerts, job);
  };

  const recommendedJobs = pathfinder.getRecommendedJobs(currentCerts);
  const targetJob = jobs.find((j) => j.id === selectedJob);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">AI Career Pathfinder</h1>
          <p className="page-description">
            Get personalized recommendations from your current qualifications to your dream job
          </p>
        </div>

        {/* Step 1: Select Current Certifications */}
        <section className="card">
          <h3 className="card-title">Step 1: Select Your Current Certifications</h3>
          <p className="text-muted mb-2">
            Check all certifications you currently have. The AI will use this to recommend your optimal path.
          </p>
          <div className="grid grid-3">
            {certifications.map((cert) => (
              <label
                key={cert.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem',
                  border: '2px solid var(--border)',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  transition: 'var(--transition)',
                  backgroundColor: currentCerts.includes(cert.id) ? 'rgba(44, 95, 93, 0.1)' : 'transparent',
                  borderColor: currentCerts.includes(cert.id) ? 'var(--primary)' : 'var(--border)'
                }}
              >
                <input
                  type="checkbox"
                  checked={currentCerts.includes(cert.id)}
                  onChange={() => handleCertToggle(cert.id)}
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <div>
                  <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{cert.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>{cert.category}</div>
                </div>
              </label>
            ))}
          </div>
          <div className="flex gap-2 mt-2">
            <button className="btn btn-secondary btn-small" onClick={handleShowRecommended}>
              Show Recommended Jobs for My Skills
            </button>
            <button className="btn btn-outline btn-small" onClick={handleGetNextCert}>
              What Should I Learn Next?
            </button>
          </div>
        </section>

        {/* Showing Recommended Jobs */}
        {showingRecommended && (
          <section className="card">
            <h3 className="card-title">Jobs Recommended For You</h3>
            <p className="text-muted mb-2">
              Based on your {currentCerts.length} certification{currentCerts.length !== 1 ? 's' : ''}, here are your best matches:
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {recommendedJobs.slice(0, 5).map((job) => {
                const match = getJobMatchScore(job);
                return (
                  <div key={job.id} className="card" style={{ margin: 0 }}>
                    <div className="card-header">
                      <div>
                        <h4 className="card-title">{job.title}</h4>
                        <p className="card-subtitle">
                          {job.company} • {job.location} • {job.salaryRange}
                        </p>
                      </div>
                      {job.isFastTrack && match.score >= 80 && (
                        <span className="fast-track-badge">Fast-Track</span>
                      )}
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${match.score}%` }} />
                      </div>
                      <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
                        <strong>Match Score: {match.score}%</strong> - {match.message}
                      </p>
                    </div>
                    {match.missingSkills.length > 0 && (
                      <div style={{ fontSize: '0.875rem', color: 'var(--alert)' }}>
                        Missing: {match.missingSkills.join(', ')}
                      </div>
                    )}
                    <button
                      className="btn btn-primary btn-small mt-1"
                      onClick={() => {
                        setSelectedJob(job.id);
                        setShowingRecommended(false);
                      }}
                    >
                      Plan Path to This Job
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Step 2: Select Target Job */}
        {!showingRecommended && (
          <section className="card">
            <h3 className="card-title">Step 2: Select Your Dream Job</h3>
            <p className="text-muted mb-2">
              Choose the job you want to qualify for. The AI will create a personalized learning path.
            </p>
            <div className="form-group">
              <select
                className="form-select"
                value={selectedJob}
                onChange={(e) => setSelectedJob(e.target.value)}
                style={{ fontSize: '1rem' }}
              >
                <option value="">Select a job...</option>
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.title} - {job.company} ({job.salaryRange})
                  </option>
                ))}
              </select>
            </div>
            {targetJob && (
              <div className="mt-2" style={{ 
                padding: '1rem', 
                backgroundColor: 'rgba(44, 95, 93, 0.05)', 
                borderRadius: 'var(--radius-sm)' 
              }}>
                <h4>{targetJob.title}</h4>
                <p>{targetJob.description}</p>
                <div className="flex gap-1 mt-1" style={{ flexWrap: 'wrap' }}>
                  {targetJob.isFastTrack && <span className="fast-track-badge">Fast-Track Eligible</span>}
                  <span className="badge badge-primary">{targetJob.location}</span>
                  <span className="badge badge-success">{targetJob.salaryRange}</span>
                </div>
              </div>
            )}
            <button className="btn btn-accent mt-2" onClick={handleFindPath} disabled={!selectedJob}>
              Generate My Career Path with AI
            </button>
          </section>
        )}

        {/* Step 3: AI-Generated Career Path */}
        {careerPath && (
          <section className="card" style={{ border: '3px solid var(--accent)' }}>
            <div className="card-header">
              <div>
                <h3 className="card-title">Your Personalized Career Path</h3>
                <p className="text-muted">AI-powered recommendation based on your qualifications</p>
              </div>
            </div>

            {careerPath.steps.length === 0 ? (
              <div className="text-center" style={{ padding: '2rem' }}>
                <h2 style={{ color: 'var(--success)', marginBottom: '1rem' }}>You're Already Qualified!</h2>
                <p style={{ fontSize: '1.125rem' }}>
                  You have all the required certifications for this position. You can apply right away!
                </p>
                <button className="btn btn-primary mt-2">Apply to This Job</button>
              </div>
            ) : (
              <>
                {/* Summary */}
                <div className="grid grid-3 mb-2" style={{ textAlign: 'center' }}>
                  <div>
                    <h3 style={{ color: 'var(--accent)', fontSize: '2rem', margin: '0' }}>
                      {careerPath.steps.length}
                    </h3>
                    <p className="text-muted">Steps Required</p>
                  </div>
                  <div>
                    <h3 style={{ color: 'var(--success)', fontSize: '2rem', margin: '0' }}>
                      {careerPath.estimatedTime}
                    </h3>
                    <p className="text-muted">Estimated Time</p>
                  </div>
                  <div>
                    <h3 style={{ color: 'var(--primary)', fontSize: '2rem', margin: '0' }}>
                      ${careerPath.estimatedCost.toLocaleString()}
                    </h3>
                    <p className="text-muted">Estimated Cost</p>
                  </div>
                </div>

                {/* Step-by-Step Path */}
                <h4 className="mt-2 mb-1">Step-by-Step Learning Path:</h4>
                {careerPath.steps.map((step, index) => (
                  <div
                    key={index}
                    className="card"
                    style={{
                      margin: '1rem 0',
                      borderLeft: '4px solid var(--accent)'
                    }}
                  >
                    <div className="flex-between">
                      <div>
                        <span className="badge badge-accent">Step {step.stepNumber}</span>
                        <h4 style={{ marginTop: '0.5rem', marginBottom: '0.5rem' }}>
                          {step.certification}
                        </h4>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>
                          Duration: {step.estimatedDuration}
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--success)', fontWeight: 600 }}>
                          Unlocks {step.unlockCount} jobs
                        </div>
                      </div>
                    </div>
                    <p style={{ color: 'var(--secondary)', margin: '0.75rem 0' }}>{step.reason}</p>

                    <h5 style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>
                      Recommended Course Options:
                    </h5>
                    {step.courses.map((course) => (
                      <div
                        key={course.id}
                        style={{
                          padding: '0.75rem',
                          backgroundColor: 'rgba(44, 95, 93, 0.05)',
                          borderRadius: 'var(--radius-sm)',
                          marginBottom: '0.5rem'
                        }}
                      >
                        <div className="flex-between">
                          <div>
                            <strong>{course.name}</strong>
                            <div style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>
                              {course.provider} • {course.distance} miles away
                            </div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontWeight: 600, color: 'var(--primary)' }}>
                              ${course.price}
                            </div>
                            <div style={{ fontSize: '0.875rem' }}>
                              ⭐ {course.rating} ({course.reviewCount})
                            </div>
                          </div>
                        </div>
                        <div style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>
                          <strong>Next Class:</strong> {course.nextAvailableDate} • {course.seatsAvailable} seats left
                        </div>
                      </div>
                    ))}
                  </div>
                ))}

                {/* Call to Action */}
                <div style={{ 
                  textAlign: 'center', 
                  padding: '2rem', 
                  backgroundColor: 'rgba(212, 165, 116, 0.1)', 
                  borderRadius: 'var(--radius-md)',
                  marginTop: '2rem'
                }}>
                  <h3>Ready to Start Your Journey?</h3>
                  <p>Enroll in the first course to begin your path to {targetJob?.title}</p>
                  <div className="flex-center gap-2 mt-2">
                    <button className="btn btn-accent">Enroll in Step 1</button>
                    <button className="btn btn-outline">Save This Path</button>
                  </div>
                </div>
              </>
            )}
          </section>
        )}

        {/* How It Works */}
        <section className="card">
          <h3 className="card-title">How the AI Pathfinder Works</h3>
          <div className="grid grid-2">
            <div>
              <h4>Intelligent Algorithm</h4>
              <p>
                Our AI engine uses graph-based pathfinding to analyze certification dependencies, prerequisite chains, and job requirements. It calculates the optimal learning sequence that minimizes time and cost while maximizing job opportunities unlocked at each step.
              </p>
            </div>
            <div>
              <h4>Personalized to You</h4>
              <p>
                The pathfinder considers your current certifications, location, and target job to recommend courses from nearby providers. It ranks options by rating, distance, and availability to give you the best choices for your situation.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CareerPathfinding;
