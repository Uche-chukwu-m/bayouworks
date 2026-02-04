import { Link } from 'react-router-dom';
// import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated, user } = useAuth();
  const currentCerts = user?.certifications || [];

  return (
    <div className="page">
      <div className="container">
        {/* Hero Section */}
        <section className="page-header text-center">
          <h1 className="page-title">
            {isAuthenticated ? `Welcome back, ${user?.name?.split(' ')[0]}!` : 'Welcome to BayouWorks'}
          </h1>
          <p className="page-description">
            {isAuthenticated
              ? 'Continue your pathway to prosperity in Lafourche Parish'
              : 'Your pathway to prosperity in Lafourche Parish\'s energy, mining, and industrial sectors'}
          </p>
          <div className="flex-center gap-2 mt-2">
            <Link to="/pathfinder" className="btn btn-primary">
              {isAuthenticated ? 'View My Career Path' : 'Find Your Career Path'}
            </Link>
            <Link to="/career-pathways" className="btn btn-outline">
              Explore Jobs & Training
            </Link>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="mt-3 mb-3">
          <div className="grid grid-3">
            <div className="card text-center">
              <h3 style={{ color: '#D4A574', fontSize: '3rem', margin: '0' }}>47</h3>
              <p className="text-muted">Available Jobs</p>
            </div>
            <div className="card text-center">
              <h3 style={{ color: '#7A9B76', fontSize: '3rem', margin: '0' }}>16</h3>
              <p className="text-muted">Certifications</p>
            </div>
            <div className="card text-center">
              <h3 style={{ color: '#C27B5E', fontSize: '3rem', margin: '0' }}>25</h3>
              <p className="text-muted">Childcare Centers</p>
            </div>
          </div>
        </section>

        {/* Core Features */}
        <section>
          <h2 className="text-center mb-2">How BayouWorks Helps You</h2>
          <div className="grid grid-2">
            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">Career Pathways</h3>
                  <p className="text-muted">Jobs, Certifications & Apprenticeships</p>
                </div>
              </div>
              <div className="card-body">
                <ul style={{ paddingLeft: '1.25rem' }}>
                  <li>Browse Fast-Track jobs with instant interviews</li>
                  <li>Find training courses from local providers</li>
                  <li>Store verified certificates in your digital vault</li>
                  <li>Match your skills to high-paying opportunities</li>
                  <li>Apply to registered apprenticeships</li>
                </ul>
              </div>
              <div className="card-footer">
                <Link to="/career-pathways" className="btn btn-primary btn-small">
                  Explore Pathways
                </Link>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">Childcare Support</h3>
                  <p className="text-muted">Find Care That Works With Your Schedule</p>
                </div>
              </div>
              <div className="card-body">
                <ul style={{ paddingLeft: '1.25rem' }}>
                  <li>Extended hours for shift workers</li>
                  <li>Employer-sponsored care options</li>
                  <li>Subsidy eligibility checker</li>
                  <li>Real-time availability updates</li>
                  <li>Emergency backup care network</li>
                </ul>
              </div>
              <div className="card-footer">
                <Link to="/childcare" className="btn btn-secondary btn-small">
                  Find Childcare
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* AI Pathfinder Feature Highlight */}
        <section className="mt-3">
          <div className="card" style={{ 
            background: 'linear-gradient(135deg, rgba(44, 95, 93, 0.05), rgba(212, 165, 116, 0.05))',
            border: '2px solid var(--accent)'
          }}>
            <h3 className="card-title">
              AI Career Pathfinder
            </h3>
            <p>
              Not sure where to start? Our intelligent career pathfinding engine analyzes your current qualifications and recommends the optimal learning path to your dream job. Get personalized course recommendations, time estimates, and see exactly how many opportunities each certification unlocks.
            </p>
            <div className="flex gap-2 mt-2">
              <Link to="/pathfinder" className="btn btn-accent">
                Try AI Pathfinder
              </Link>
              {currentCerts.length > 0 && (
                <span className="badge badge-primary">
                  You have {currentCerts.length} certification{currentCerts.length !== 1 ? 's' : ''}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="mt-3 text-center">
          <h2>Our Mission</h2>
          <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.125rem', color: 'var(--secondary)' }}>
            BayouWorks removes the practical barriers—skills gaps, transportation challenges, and childcare needs—that prevent Lafourche Parish residents, especially women, from securing and advancing in well-paying jobs within our local energy, mining, and industrial sectors.
          </p>
        </section>

        {/* Success Stories Preview */}
        <section className="mt-3">
          <h2 className="text-center mb-2">Success Stories</h2>
          <div className="grid grid-3">
            <div className="card">
              <p style={{ fontStyle: 'italic', color: 'var(--secondary)' }}>
                "BayouWorks helped me find affordable childcare that works with my 12-hour shifts. Now I'm working as a safety technician at Port Fourchon."
              </p>
              <p style={{ fontWeight: 600, marginTop: '1rem' }}>— Marie T., Thibodaux</p>
            </div>
            <div className="card">
              <p style={{ fontStyle: 'italic', color: 'var(--secondary)' }}>
                "The AI pathfinder showed me exactly what certifications I needed. Six months later, I'm in a registered apprenticeship earning $25/hour."
              </p>
              <p style={{ fontWeight: 600, marginTop: '1rem' }}>— James L., Houma</p>
            </div>
            <div className="card">
              <p style={{ fontStyle: 'italic', color: 'var(--secondary)' }}>
                "Fast-Track applications made all the difference. I applied on Tuesday and had an interview scheduled by Thursday."
              </p>
              <p style={{ fontWeight: 600, marginTop: '1rem' }}>— Sarah M., Lockport</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
