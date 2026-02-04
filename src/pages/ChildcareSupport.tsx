import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { daycares } from '../data/other';
import CompactDaycareCard from '../components/CompactDaycareCard';
import EmptyState from '../components/EmptyState';
import Modal from '../components/Modal';
import DaycareDetails, { DaycareFooter } from '../components/DaycareDetails';
import { Daycare } from '../types';

const ChildcareSupport = () => {
  const { user } = useAuth();
  const [selectedDaycare, setSelectedDaycare] = useState<Daycare | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleViewDetails = (daycare: Daycare, index: number) => {
    setSelectedDaycare(daycare);
    setSelectedIndex(index);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setTimeout(() => setSelectedDaycare(null), 300); // Wait for animation
  };

  const handlePrevious = () => {
    if (selectedIndex > 0) {
      const newIndex = selectedIndex - 1;
      setSelectedIndex(newIndex);
      setSelectedDaycare(daycares[newIndex]);
    }
  };

  const handleNext = () => {
    if (selectedIndex < daycares.length - 1) {
      const newIndex = selectedIndex + 1;
      setSelectedIndex(newIndex);
      setSelectedDaycare(daycares[newIndex]);
    }
  };

  const handleBook = () => {
    // Booking handled by DaycareDetails component
  };

  const handleCall = () => {
    if (selectedDaycare) {
      const phone = '985-555-' + Math.floor(1000 + Math.random() * 9000);
      alert(`Calling ${selectedDaycare.name} at ${phone}...\n\nIn a real app, this would initiate a phone call.`);
    }
  };

  const handleDirections = () => {
    if (selectedDaycare) {
      const address = encodeURIComponent(selectedDaycare.address);
      window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
    }
  };

  return (
    <div className="page">
      <div className="container">
        {/* Page Header */}
        <section className="page-header">
          <h1 className="page-title">Childcare Support</h1>
          <p className="page-description">
            Find quality childcare near you. All providers work with shift schedules and accept subsidies.
          </p>
        </section>

        {/* User Location Info */}
        {user?.address && (
          <div style={{
            padding: 'var(--spacing-md)',
            backgroundColor: 'rgba(44, 95, 93, 0.1)',
            borderRadius: 'var(--radius-md)',
            marginBottom: 'var(--spacing-lg)'
          }}>
            <p style={{ margin: 0, fontSize: '0.875rem' }}>
              📍 Showing childcare centers near <strong>{user.address.city}, LA {user.address.zip}</strong>
            </p>
          </div>
        )}

        {/* Daycare Grid */}
        {daycares.length === 0 ? (
          <EmptyState
            icon="👶"
            title="No childcare centers found"
            description="We're working on adding childcare providers in your area. Check back soon!"
          />
        ) : (
          <div className="grid grid-2">
            {daycares.map((daycare, index) => (
              <CompactDaycareCard
                key={daycare.id}
                daycare={daycare}
                onViewDetails={() => handleViewDetails(daycare, index)}
              />
            ))}
          </div>
        )}

        {/* Help Section */}
        <div className="card" style={{ marginTop: 'var(--spacing-xl)', backgroundColor: 'rgba(212, 165, 116, 0.1)' }}>
          <div className="card-body">
            <h3 style={{ marginTop: 0 }}>Need Help Paying for Childcare?</h3>
            <p>
              Louisiana offers childcare assistance programs (CCAP) to help working families afford quality care.
              Many employers in the energy and industrial sectors also offer childcare subsidies.
            </p>
            <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginTop: 'var(--spacing-md)' }}>
              <button className="btn btn-primary">
                Apply for CCAP
              </button>
              <button className="btn btn-outline">
                Learn About Employer Programs
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedDaycare && (
        <Modal
          isOpen={showModal}
          onClose={handleCloseModal}
          title={selectedDaycare.name}
          showNav={true}
          onPrevious={handlePrevious}
          onNext={handleNext}
          currentIndex={selectedIndex}
          totalItems={daycares.length}
          headerColor="var(--accent)"
          footer={
            <DaycareFooter 
              onBook={handleBook}
              onCall={handleCall}
              onDirections={handleDirections}
            />
          }
        >
          <DaycareDetails daycare={selectedDaycare} onBook={handleBook} />
        </Modal>
      )}
    </div>
  );
};

export default ChildcareSupport;