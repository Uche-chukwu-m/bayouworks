import { useState } from 'react';
import { Daycare } from '../types';
import ImageCarousel from './ImageCarousel';
import ConfirmationModal from './ConfirmationModal';

interface DaycareDetailsProps {
  daycare: Daycare;
  onBook?: () => void;
}

const DaycareDetails = ({ daycare }: DaycareDetailsProps) => {
  const [showConfirmation, setShowConfirmation] = useState(false);

//   const handleBook = () => {
//     setShowConfirmation(true);
//     if (onBook) onBook();
//   };

//   const handleCall = () => {
//     // Mock phone number
//     const phone = '985-555-' + Math.floor(1000 + Math.random() * 9000);
//     alert(`Calling ${daycare.name} at ${phone}...\n\nIn a real app, this would initiate a phone call.`);
//   };

//   const handleDirections = () => {
//     // Open Google Maps
//     const address = encodeURIComponent(daycare.address);
//     window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
//   };

  // Mock images for carousel (in real app, these would come from daycare.photos)
  const images = daycare.photos.length > 0 
    ? daycare.photos 
    : [
        'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800',
        'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800',
        'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800',
      ];

  return (
    <>
      <div>
        {/* Image Carousel */}
        <ImageCarousel images={images} alt={daycare.name} />

        {/* Quick Info */}
        <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)', flexWrap: 'wrap' }}>
          <span className="badge badge-primary">{daycare.distance} miles away</span>
          <span className="badge badge-success">⭐ {daycare.rating} ({daycare.reviewCount} reviews)</span>
          {daycare.acceptsSubsidies && (
            <span className="badge badge-success">Accepts Subsidies</span>
          )}
          {daycare.employerNetwork.length > 0 && (
            <span className="badge badge-accent">Employer Network</span>
          )}
        </div>

        {/* Location & Hours */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            📍 Location & Hours
          </h4>
          <p style={{ margin: '0 0 0.5rem 0' }}>{daycare.address}</p>
          <p style={{ margin: 0, color: 'var(--secondary)' }}>{daycare.hours}</p>
        </div>

        {/* Age Groups & Availability */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            👶 Age Groups & Availability
          </h4>
          <div className="grid grid-2" style={{ gap: '0.5rem' }}>
            {Object.entries(daycare.capacity).map(([ageGroup, available]) => (
              <div
                key={ageGroup}
                style={{
                  padding: 'var(--spacing-sm)',
                  backgroundColor: available > 0 ? 'rgba(122, 155, 118, 0.1)' : 'rgba(194, 123, 94, 0.1)',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '1.5rem', fontWeight: 600, color: available > 0 ? 'var(--success)' : 'var(--alert)' }}>
                  {available}
                </div>
                <div style={{ fontSize: '0.875rem', textTransform: 'capitalize' }}>
                  {ageGroup} spots
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features & Amenities */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            ✨ Features & Amenities
          </h4>
          <ul style={{ paddingLeft: '1.5rem', margin: 0 }}>
            {daycare.features.map((feature, idx) => (
              <li key={idx} style={{ marginBottom: '0.5rem' }}>{feature}</li>
            ))}
          </ul>
        </div>

        {/* Employer Partnerships */}
        {daycare.employerNetwork.length > 0 && (
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
              🏢 Employer Partnerships
            </h4>
            <p style={{ color: 'var(--secondary)' }}>
              {daycare.employerNetwork.join(', ')}
            </p>
          </div>
        )}

        {/* Policies */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            📋 Policies
          </h4>
          <div style={{ 
            padding: 'var(--spacing-md)', 
            backgroundColor: 'rgba(44, 95, 93, 0.05)', 
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.875rem'
          }}>
            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Cancellation:</strong> {daycare.policies.cancellation}
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Late Pickup:</strong> {daycare.policies.latePickup}
            </div>
            <div>
              <strong>Sick Child:</strong> {daycare.policies.sickChild}
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--spacing-sm)' }}>
            💰 Pricing & Subsidies
          </h4>
          <p style={{ margin: 0 }}>
            <strong>Price Range:</strong> {daycare.priceRange}
          </p>
          {daycare.acceptsSubsidies && (
            <p style={{ margin: '0.5rem 0 0 0', color: 'var(--success)' }}>
              ✓ Accepts childcare subsidies (CCAP, TANF)
            </p>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        title="Booking Request Sent!"
        message={`Your booking request for ${daycare.name} has been sent. The provider will contact you within 24 hours to confirm availability and complete the booking.`}
        icon="✅"
      />
    </>
  );
};

export const DaycareFooter = ({ 
  onBook, 
  onCall, 
  onDirections 
}: { 
  onBook: () => void;
  onCall: () => void;
  onDirections: () => void;
}) => (
  <>
    <button className="btn btn-primary" onClick={onBook}>
      Book Now
    </button>
    <button className="btn btn-secondary" onClick={onCall}>
      Call Center
    </button>
    <button className="btn btn-outline" onClick={onDirections}>
      Get Directions
    </button>
  </>
);

export default DaycareDetails;