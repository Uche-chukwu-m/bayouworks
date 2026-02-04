import { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { jobs } from '../data/jobs';
import { courses } from '../data/courses';
import { apprenticeships } from '../data/apprenticeships';
import { trainingEvents } from '../data/other';
import { mentors } from '../data/mentors';
import { pathfinder } from '../utils/pathfinder';
import CompactJobCard from '../components/CompactJobCard';
import CompactCourseCard from '../components/CompactCourseCard';
import CompactApprenticeshipCard from '../components/CompactApprenticeshipCard';
import CompactTrainingEventCard from '../components/CompactTrainingEventCard';
import EmptyState from '../components/EmptyState';
import Modal from '../components/Modal';
import JobDetails, { JobFooter } from '../components/JobDetails';
import CourseDetails, { CourseFooter, CourseDetailsHandles } from '../components/CourseDetails';
import ApprenticeshipDetails, { ApprenticeshipFooter } from '../components/ApprenticeshipDetails';
import TrainingEventDetails, { TrainingEventFooter } from '../components/TrainingEventDetails';
import { MentorshipRequestModal } from '../components/MentorshipRequestModal';
import { BecomeMentorModal } from '../components/BecomeMentorModal';
import { Job, Course, Apprenticeship, TrainingEvent } from '../types';
import { Mentor } from '../types/mentor';

type TabType = 'jobs' | 'courses' | 'apprenticeships' | 'training' | 'mentorship';

const CareerPathways = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('jobs');
  const currentCerts = user?.certifications || [];

  // Modal state
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedApprenticeship, setSelectedApprenticeship] = useState<Apprenticeship | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<TrainingEvent | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Mentorship state
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [showMentorshipRequest, setShowMentorshipRequest] = useState(false);
  const [showBecomeMentor, setShowBecomeMentor] = useState(false);

  // Refs for detail components
  const courseDetailsRef = useRef<CourseDetailsHandles>(null);

  // Get recommended items
  const recommendedJobs = pathfinder.getRecommendedJobs(currentCerts);
  const recommendedCourses = pathfinder.getRecommendedCourses(currentCerts);

  // Handlers for Jobs
  const handleViewJobDetails = (job: Job, index: number) => {
    setSelectedJob(job);
    setCurrentIndex(index);
    setShowModal(true);
  };

  const handleJobPrevious = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setSelectedJob(jobs[newIndex]);
    }
  };

  const handleJobNext = () => {
    if (currentIndex < jobs.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setSelectedJob(jobs[newIndex]);
    }
  };

  // Handlers for Courses
  const handleViewCourseDetails = (course: Course, index: number) => {
    setSelectedCourse(course);
    setCurrentIndex(index);
    setShowModal(true);
  };

  const handleCoursePrevious = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setSelectedCourse(courses[newIndex]);
    }
  };

  const handleCourseNext = () => {
    if (currentIndex < courses.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setSelectedCourse(courses[newIndex]);
    }
  };

  // Handlers for Apprenticeships
  const handleViewApprenticeshipDetails = (apprenticeship: Apprenticeship, index: number) => {
    setSelectedApprenticeship(apprenticeship);
    setCurrentIndex(index);
    setShowModal(true);
  };

  const handleApprenticeshipPrevious = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setSelectedApprenticeship(apprenticeships[newIndex]);
    }
  };

  const handleApprenticeshipNext = () => {
    if (currentIndex < apprenticeships.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setSelectedApprenticeship(apprenticeships[newIndex]);
    }
  };

  // Handlers for Training Events
  const handleViewEventDetails = (event: TrainingEvent, index: number) => {
    setSelectedEvent(event);
    setCurrentIndex(index);
    setShowModal(true);
  };

  const handleEventPrevious = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setSelectedEvent(trainingEvents[newIndex]);
    }
  };

  const handleEventNext = () => {
    if (currentIndex < trainingEvents.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setSelectedEvent(trainingEvents[newIndex]);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setTimeout(() => {
      setSelectedJob(null);
      setSelectedCourse(null);
      setSelectedApprenticeship(null);
      setSelectedEvent(null);
    }, 300);
  };

  const handleApply = () => {
    // Application handled by detail components
  };

  const handleSaveJob = () => {
    if (selectedJob) {
      alert(`Job "${selectedJob.title}" saved to your favorites!`);
    }
  };

  const handleFindTraining = () => {
    if (selectedJob) {
      const match = pathfinder.calculateMatchScore(currentCerts, selectedJob);
      alert(`Finding training for: ${match.missingSkills.join(', ')}`);
    }
  };

  const handleEnroll = () => {
    courseDetailsRef.current?.handleEnroll();
  };

  const handleContactProvider = () => {
    courseDetailsRef.current?.handleContactProvider();
  };

  const handleSaveCourse = () => {
    courseDetailsRef.current?.handleSaveToWishlist();
  };

  const handleLearnMore = () => {
    if (selectedApprenticeship) {
      alert(`More information about ${selectedApprenticeship.title}...`);
    }
  };

  const handleGetMissingCerts = () => {
    if (selectedApprenticeship) {
      const missing = selectedApprenticeship.requiredCertifications.filter(
        cert => !currentCerts.includes(cert)
      );
      alert(`Find training for: ${missing.join(', ')}`);
    }
  };

  const handleMoreInfo = () => {
    if (selectedEvent) {
      alert(`More information about ${selectedEvent.name}...`);
    }
  };

  const handleGetPrerequisites = () => {
    if (selectedEvent) {
      alert(`Find training for prerequisites: ${selectedEvent.prerequisites.join(', ')}`);
    }
  };


  const handleRegister = () => {
    // Registration handled by detail components
  };

  const canApplyToJob = (job: Job) => {
    const match = pathfinder.calculateMatchScore(currentCerts, job);
    return match.missingSkills.length === 0;
  };

  const canApplyToApprenticeship = (apprenticeship: Apprenticeship) => {
    return apprenticeship.requiredCertifications.every(cert => currentCerts.includes(cert));
  };

  const canRegisterForEvent = (event: TrainingEvent) => {
    return event.prerequisites.length === 0 || event.prerequisites.every(prereq => currentCerts.includes(prereq));
  };

  // Mentorship handlers
  const handleRequestMentorship = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    setShowMentorshipRequest(true);
  };

  const handleSendMentorshipRequest = (message: string) => {
    alert(`Mentorship request sent to ${selectedMentor?.name}!\n\nYour message:\n${message}`);
    setShowMentorshipRequest(false);
    setSelectedMentor(null);
  };

  const handleBecomeMentor = () => {
    alert(`Thank you for applying to become a mentor!\n\nWe'll review your application and get back to you within 3-5 business days.`);
    setShowBecomeMentor(false);
  };

  return (
    <div className="page">
      <div className="container">
        {/* Page Header */}
        <section className="page-header">
          <h1 className="page-title">Career Pathways</h1>
          <p className="page-description">
            Explore jobs, training courses, apprenticeships, and hands-on training opportunities in Lafourche Parish.
          </p>
        </section>

        {/* Tabs */}
        <div className="tabs" role="tablist" aria-label="Career pathway categories">
          <button
            className={`tab ${activeTab === 'jobs' ? 'active' : ''}`}
            onClick={() => setActiveTab('jobs')}
            role="tab"
            aria-selected={activeTab === 'jobs'}
            aria-controls="jobs-panel"
          >
            Jobs ({jobs.length})
          </button>
          <button
            className={`tab ${activeTab === 'courses' ? 'active' : ''}`}
            onClick={() => setActiveTab('courses')}
            role="tab"
            aria-selected={activeTab === 'courses'}
            aria-controls="courses-panel"
          >
            Training Courses ({courses.length})
          </button>
          <button
            className={`tab ${activeTab === 'apprenticeships' ? 'active' : ''}`}
            onClick={() => setActiveTab('apprenticeships')}
            role="tab"
            aria-selected={activeTab === 'apprenticeships'}
            aria-controls="apprenticeships-panel"
          >
            Apprenticeships ({apprenticeships.length})
          </button>
          <button
            className={`tab ${activeTab === 'training' ? 'active' : ''}`}
            onClick={() => setActiveTab('training')}
            role="tab"
            aria-selected={activeTab === 'training'}
            aria-controls="training-panel"
          >
            Hands-On Training ({trainingEvents.length})
          </button>
          <button
            className={`tab ${activeTab === 'mentorship' ? 'active' : ''}`}
            onClick={() => setActiveTab('mentorship')}
            role="tab"
            aria-selected={activeTab === 'mentorship'}
            aria-controls="mentorship-panel"
          >
            Mentorship ({mentors.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {/* Jobs Tab */}
          {activeTab === 'jobs' && (
            <div id="jobs-panel" role="tabpanel" aria-labelledby="jobs-tab">
              {jobs.length === 0 ? (
                <EmptyState
                  icon="💼"
                  title="No jobs available"
                  description="Check back soon for new job opportunities in Lafourche Parish."
                />
              ) : (
                <>
                  {recommendedJobs.length > 0 && (
                    <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                      <h3>Recommended for You</h3>
                      <p style={{ color: 'var(--secondary)', marginBottom: 'var(--spacing-md)' }}>
                        Based on your current certifications
                      </p>
                      <div className="grid grid-2">
                        {recommendedJobs.slice(0, 4).map((job) => (
                          <CompactJobCard
                            key={job.id}
                            job={job}
                            onViewDetails={() => handleViewJobDetails(job, jobs.findIndex(j => j.id === job.id))}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <h3>All Jobs</h3>
                  <div className="grid grid-2">
                    {jobs.map((job, index) => (
                      <CompactJobCard
                        key={job.id}
                        job={job}
                        onViewDetails={() => handleViewJobDetails(job, index)}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Courses Tab */}
          {activeTab === 'courses' && (
            <div id="courses-panel" role="tabpanel" aria-labelledby="courses-tab">
              {courses.length === 0 ? (
                <EmptyState
                  icon="📚"
                  title="No courses available"
                  description="Training courses will be added soon. Check back for certification opportunities."
                />
              ) : (
                <>
                  {recommendedCourses.length > 0 && (
                    <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                      <h3>Recommended for You</h3>
                      <p style={{ color: 'var(--secondary)', marginBottom: 'var(--spacing-md)' }}>
                        Next steps in your career path
                      </p>
                      <div className="grid grid-2">
                        {recommendedCourses.slice(0, 4).map((course) => (
                          <CompactCourseCard
                            key={course.id}
                            course={course}
                            onViewDetails={() => handleViewCourseDetails(course, courses.findIndex(c => c.id === course.id))}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <h3>All Training Courses</h3>
                  <div className="grid grid-2">
                    {courses.map((course, index) => (
                      <CompactCourseCard
                        key={course.id}
                        course={course}
                        onViewDetails={() => handleViewCourseDetails(course, index)}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Apprenticeships Tab */}
          {activeTab === 'apprenticeships' && (
            <div id="apprenticeships-panel" role="tabpanel" aria-labelledby="apprenticeships-tab">
              {apprenticeships.length === 0 ? (
                <EmptyState
                  icon="🎓"
                  title="No apprenticeships available"
                  description="Registered apprenticeship programs will be listed here when available."
                />
              ) : (
                <>
                  <h3>Registered Apprenticeship Programs</h3>
                  <div className="grid grid-2">
                    {apprenticeships.map((apprenticeship, index) => (
                      <CompactApprenticeshipCard
                        key={apprenticeship.id}
                        apprenticeship={apprenticeship}
                        onViewDetails={() => handleViewApprenticeshipDetails(apprenticeship, index)}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Training Events Tab */}
          {activeTab === 'training' && (
            <div id="training-panel" role="tabpanel" aria-labelledby="training-tab">
              {trainingEvents.length === 0 ? (
                <EmptyState
                  icon="🔧"
                  title="No training events scheduled"
                  description="Upcoming hands-on training sessions will appear here. Check back soon!"
                />
              ) : (
                <>
                  <h3>Upcoming Hands-On Training</h3>
                  <div className="grid grid-2">
                    {trainingEvents.map((event, index) => (
                      <CompactTrainingEventCard
                        key={event.id}
                        event={event}
                        onViewDetails={() => handleViewEventDetails(event, index)}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Mentorship Tab */}
          {activeTab === 'mentorship' && (
            <div id="mentorship-panel" role="tabpanel" aria-labelledby="mentorship-tab">
              {mentors.length === 0 ? (
                <EmptyState
                  icon="🤝"
                  title="No mentors available yet"
                  description="Be the first to become a mentor and help others advance in their careers!"
                  actionLabel="Become a Mentor"
                  onAction={() => setShowBecomeMentor(true)}
                />
              ) : (
                <>
              {/* Header with CTA */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 'var(--spacing-lg)', flexWrap: 'wrap', gap: 'var(--spacing-md)' }}>
                <div>
                  <h3>Connect with Industry Leaders</h3>
                  <p style={{ color: 'var(--secondary)', marginBottom: 0 }}>
                    Learn from experienced women who have navigated successful careers in oil & gas
                  </p>
                </div>
                <button
                  onClick={() => setShowBecomeMentor(true)}
                  className="btn btn-primary"
                  style={{ whiteSpace: 'nowrap' }}
                >
                  ✨ Become a Mentor
                </button>
              </div>

              {/* Mentors Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 350px), 1fr))', gap: 'var(--spacing-md)' }}>
                {mentors.map((mentor) => (
                  <div key={mentor.id} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    {/* Mentor Header */}
                    <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
                      <img
                        src={mentor.photo}
                        alt={mentor.name}
                        style={{
                          width: '80px',
                          height: '80px',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          border: '3px solid var(--primary)',
                        }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h4 style={{ marginBottom: '0.25rem', fontSize: '1.1rem' }}>{mentor.name}</h4>
                        <div className="text-sm" style={{ color: 'var(--secondary)', marginBottom: '0.25rem' }}>
                          {mentor.title}
                        </div>
                        <div className="text-sm font-semibold" style={{ color: 'var(--primary)' }}>
                          {mentor.company}
                        </div>
                        <div className="text-xs" style={{ color: 'var(--secondary)', marginTop: '0.25rem' }}>
                          {mentor.yearsInIndustry} years in industry
                        </div>
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="text-sm" style={{ marginBottom: 'var(--spacing-md)', lineHeight: 1.6, flex: 1 }}>
                      {mentor.bio}
                    </p>

                    {/* Expertise */}
                    <div style={{ marginBottom: 'var(--spacing-md)' }}>
                      <div className="text-xs font-semibold" style={{ marginBottom: 'var(--spacing-xs)', color: 'var(--secondary)' }}>
                        EXPERTISE
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                        {mentor.expertise.slice(0, 3).map((skill, idx) => (
                          <span
                            key={idx}
                            style={{
                              padding: '0.25rem 0.5rem',
                              background: 'var(--neutral-bg)',
                              borderRadius: '4px',
                              fontSize: '0.75rem',
                              border: '1px solid var(--border)',
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                        {mentor.expertise.length > 3 && (
                          <span
                            style={{
                              padding: '0.25rem 0.5rem',
                              background: 'var(--neutral-bg)',
                              borderRadius: '4px',
                              fontSize: '0.75rem',
                              border: '1px solid var(--border)',
                              color: 'var(--secondary)',
                            }}
                          >
                            +{mentor.expertise.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Available For */}
                    <div style={{ marginBottom: 'var(--spacing-md)' }}>
                      <div className="text-xs font-semibold" style={{ marginBottom: 'var(--spacing-xs)', color: 'var(--secondary)' }}>
                        AVAILABLE FOR
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                        {mentor.availableFor.map((topic, idx) => {
                          const labels: Record<string, string> = {
                            'career-advice': 'Career Advice',
                            'technical-mentorship': 'Technical',
                            'leadership': 'Leadership',
                            'work-life-balance': 'Work-Life Balance',
                          };
                          return (
                            <span
                              key={idx}
                              className="badge-accent"
                              style={{ fontSize: '0.7rem', padding: '0.25rem 0.5rem' }}
                            >
                              {labels[topic] || topic}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginTop: 'auto', paddingTop: 'var(--spacing-md)', borderTop: '1px solid var(--border)' }}>
                      <button
                        onClick={() => handleRequestMentorship(mentor)}
                        className="btn btn-primary"
                        style={{ flex: 1 }}
                      >
                        💬 Request Mentorship
                      </button>
                      {mentor.linkedIn && (
                        <a
                          href={mentor.linkedIn}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary"
                          title="View LinkedIn"
                        >
                          in
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Why Mentorship Section */}
              <div
                style={{
                  marginTop: 'var(--spacing-xl)',
                  padding: 'var(--spacing-lg)',
                  background: 'rgba(74, 156, 151, 0.1)',
                  border: '1px solid var(--primary)',
                  borderRadius: 'var(--radius-lg)',
                }}
              >
                <h3 style={{ marginBottom: 'var(--spacing-md)' }}>💪 Why Mentorship Matters</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-md)' }}>
                  <div>
                    <h4 style={{ fontSize: '1rem', marginBottom: 'var(--spacing-sm)' }}>📈 Career Growth</h4>
                    <p className="text-sm" style={{ color: 'var(--secondary)' }}>
                      Learn from those who've been there. Get advice on certifications, promotions, and career pivots.
                    </p>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', marginBottom: 'var(--spacing-sm)' }}>🎯 Navigate Challenges</h4>
                    <p className="text-sm" style={{ color: 'var(--secondary)' }}>
                      Get guidance on workplace dynamics, discrimination, and balancing family with demanding schedules.
                    </p>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', marginBottom: 'var(--spacing-sm)' }}>🤝 Build Your Network</h4>
                    <p className="text-sm" style={{ color: 'var(--secondary)' }}>
                      Connect with successful women across companies. Expand your opportunities and support system.
                    </p>
                  </div>
                </div>
              </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

{/* Job Modal */}
      {selectedJob && (
        <Modal
          isOpen={showModal}
          onClose={handleCloseModal}
          title={selectedJob.title}
          showNav={true}
          onPrevious={handleJobPrevious}
          onNext={handleJobNext}
          currentIndex={currentIndex}
          totalItems={jobs.length}
          headerColor="var(--primary)"
          footer={
            <JobFooter 
              onApply={handleApply} 
              onSave={handleSaveJob}
              onFindTraining={handleFindTraining}
              canApply={canApplyToJob(selectedJob)} 
            />
          }
        >
          <JobDetails job={selectedJob} />
        </Modal>
      )}

      {/* Course Modal */}
      {selectedCourse && (
        <Modal
          isOpen={showModal}
          onClose={handleCloseModal}
          title={selectedCourse.name}
          showNav={true}
          onPrevious={handleCoursePrevious}
          onNext={handleCourseNext}
          currentIndex={currentIndex}
          totalItems={courses.length}
          headerColor="var(--secondary)"
          footer={
            <CourseFooter 
              onEnroll={handleEnroll}
              onContact={handleContactProvider}
              onSave={handleSaveCourse}
            />
          }
        >
          <CourseDetails ref={courseDetailsRef} course={selectedCourse} />
        </Modal>
      )}

      {/* Apprenticeship Modal */}
      {selectedApprenticeship && (
        <Modal
          isOpen={showModal}
          onClose={handleCloseModal}
          title={selectedApprenticeship.title}
          showNav={true}
          onPrevious={handleApprenticeshipPrevious}
          onNext={handleApprenticeshipNext}
          currentIndex={currentIndex}
          totalItems={apprenticeships.length}
          headerColor="var(--success)"
          footer={
            <ApprenticeshipFooter
              onApply={handleApply}
              onLearnMore={handleLearnMore}
              onGetMissingCerts={handleGetMissingCerts}
              canApply={canApplyToApprenticeship(selectedApprenticeship)}
            />
          }
        >
          <ApprenticeshipDetails apprenticeship={selectedApprenticeship} />
        </Modal>
      )}

      {/* Training Event Modal */}
      {selectedEvent && (
        <Modal
          isOpen={showModal}
          onClose={handleCloseModal}
          title={selectedEvent.name}
          showNav={true}
          onPrevious={handleEventPrevious}
          onNext={handleEventNext}
          currentIndex={currentIndex}
          totalItems={trainingEvents.length}
          headerColor="var(--accent)"
          footer={
            <TrainingEventFooter
              onRegister={handleRegister}
              onMoreInfo={handleMoreInfo}
              onGetPrerequisites={handleGetPrerequisites}
              canRegister={canRegisterForEvent(selectedEvent)}
            />
          }
        >
          <TrainingEventDetails event={selectedEvent} />
        </Modal>
      )}

      {/* Mentorship Request Modal */}
      {selectedMentor && showMentorshipRequest && (
        <MentorshipRequestModal
          mentor={selectedMentor}
          onClose={() => {
            setShowMentorshipRequest(false);
            setSelectedMentor(null);
          }}
          onSend={handleSendMentorshipRequest}
        />
      )}

      {/* Become Mentor Modal */}
      {showBecomeMentor && (
        <BecomeMentorModal
          onClose={() => setShowBecomeMentor(false)}
          onSubmit={handleBecomeMentor}
        />
      )}
    </div>
  );
};

export default CareerPathways;