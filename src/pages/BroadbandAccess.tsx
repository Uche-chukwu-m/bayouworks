import React, { useState, useMemo } from 'react';
import { broadbandLocations } from '../data/broadband';

type FilterType = 'all' | 'library' | 'workforce-center' | 'community-center' | 'college' | 'hotspot';

export const BroadbandAccess: React.FC = () => {
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [selectedParish, setSelectedParish] = useState<string>('all');
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  const parishes = useMemo(() => {
    const uniqueParishes = Array.from(new Set(broadbandLocations.map(loc => loc.parish)));
    return uniqueParishes.sort();
  }, []);

  const filteredLocations = useMemo(() => {
    return broadbandLocations.filter(loc => {
      const typeMatch = filterType === 'all' || loc.type === filterType;
      const parishMatch = selectedParish === 'all' || loc.parish === selectedParish;
      return typeMatch && parishMatch;
    });
  }, [filterType, selectedParish]);

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 3959; // Earth's radius in miles
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const sortedLocations = useMemo(() => {
    if (!userLocation) return filteredLocations;
    
    return [...filteredLocations].sort((a, b) => {
      const distA = calculateDistance(userLocation.latitude, userLocation.longitude, a.latitude, a.longitude);
      const distB = calculateDistance(userLocation.latitude, userLocation.longitude, b.latitude, b.longitude);
      return distA - distB;
    });
  }, [filteredLocations, userLocation]);

  const findNearest = () => {
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setIsLocating(false);
      },
      (error) => {
        console.error('Error getting location:', error);
        alert('Unable to get your location. Please enable location services.');
        setIsLocating(false);
      }
    );
  };

  const getLocationTypeLabel = (type: string): string => {
    const labels: Record<string, string> = {
      'library': 'Public Library',
      'workforce-center': 'Workforce Center',
      'community-center': 'Community Center',
      'college': 'College/University',
      'hotspot': 'Public Hotspot',
    };
    return labels[type] || type;
  };

  const getLocationTypeIcon = (type: string): string => {
    const icons: Record<string, string> = {
      'library': '📚',
      'workforce-center': '💼',
      'community-center': '🏛️',
      'college': '🎓',
      'hotspot': '📡',
    };
    return icons[type] || '📍';
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>📶 Broadband Access Points</h1>
        <p className="text-secondary">
          Find free high-speed internet access near you for online training, applications, and more.
        </p>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontSize: '0.875rem', fontWeight: 600 }}>
              Location Type
            </label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as FilterType)}
              className="input"
            >
              <option value="all">All Types</option>
              <option value="library">Public Libraries</option>
              <option value="workforce-center">Workforce Centers</option>
              <option value="community-center">Community Centers</option>
              <option value="college">Colleges/Universities</option>
              <option value="hotspot">Public Hotspots</option>
            </select>
          </div>

          <div style={{ flex: 1, minWidth: '200px' }}>
            <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontSize: '0.875rem', fontWeight: 600 }}>
              Parish
            </label>
            <select
              value={selectedParish}
              onChange={(e) => setSelectedParish(e.target.value)}
              className="input"
            >
              <option value="all">All Parishes</option>
              {parishes.map(parish => (
                <option key={parish} value={parish}>{parish} Parish</option>
              ))}
            </select>
          </div>

          <div style={{ marginTop: 'auto' }}>
            <button
              onClick={findNearest}
              disabled={isLocating}
              className="btn btn-primary"
            >
              {isLocating ? 'Locating...' : '📍 Find Nearest'}
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div style={{ marginBottom: 'var(--spacing-md)', color: 'var(--secondary)' }}>
        Showing {sortedLocations.length} location{sortedLocations.length !== 1 ? 's' : ''}
        {userLocation && ' (sorted by distance)'}
      </div>

      {/* Locations Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 450px), 1fr))', gap: 'var(--spacing-md)' }}>
        {sortedLocations.map(location => {
          const distance = userLocation
            ? calculateDistance(userLocation.latitude, userLocation.longitude, location.latitude, location.longitude)
            : null;

          return (
            <div key={location.id} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              {/* Header */}
              <div style={{ display: 'flex', gap: 'var(--spacing-sm)', alignItems: 'start', marginBottom: 'var(--spacing-sm)' }}>
                <div style={{ fontSize: '1.5rem', lineHeight: 1 }}>
                  {getLocationTypeIcon(location.type)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{ marginBottom: '0.25rem', fontSize: '1.1rem' }}>{location.name}</h3>
                  <div className="text-xs" style={{ color: 'var(--secondary)' }}>
                    {getLocationTypeLabel(location.type)} • {location.parish} Parish
                  </div>
                </div>
                {distance && (
                  <span className="badge-accent" style={{ whiteSpace: 'nowrap', fontSize: '0.75rem' }}>
                    {distance.toFixed(1)} mi
                  </span>
                )}
              </div>

              {/* Details */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                <div>
                  <div className="text-xs" style={{ color: 'var(--secondary)', marginBottom: '0.25rem' }}>
                    📍 Address
                  </div>
                  <div className="text-sm">
                    {location.address}, {location.city}, LA {location.zipCode}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-sm)' }}>
                  <div>
                    <div className="text-xs" style={{ color: 'var(--secondary)', marginBottom: '0.25rem' }}>
                      ⚡ Speed
                    </div>
                    <div className="text-sm font-semibold">{location.speedMbps} Mbps</div>
                  </div>
                  {location.phone && (
                    <div>
                      <div className="text-xs" style={{ color: 'var(--secondary)', marginBottom: '0.25rem' }}>
                        📞 Phone
                      </div>
                      <div className="text-sm">
                        <a href={`tel:${location.phone}`} style={{ color: 'var(--primary)' }}>
                          Call
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <div className="text-xs" style={{ color: 'var(--secondary)', marginBottom: '0.25rem' }}>
                    🕒 Hours
                  </div>
                  <div className="text-sm">{location.hours}</div>
                </div>

                {/* Amenities */}
                {location.amenities && location.amenities.length > 0 && (
                  <div>
                    <div className="text-xs" style={{ color: 'var(--secondary)', marginBottom: '0.25rem' }}>
                      Resources
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                      {location.amenities.slice(0, 4).map(amenity => {
                        const amenityLabels: Record<string, string> = {
                          'computers': 'Computers',
                          'printing': 'Printing',
                          'wifi': 'WiFi',
                          'quiet-space': 'Quiet Space',
                          'training-room': 'Training',
                          'job-assistance': 'Job Help',
                          'study-rooms': 'Study Rooms',
                        };
                        return (
                          <span
                            key={amenity}
                            style={{
                              padding: '0.125rem 0.375rem',
                              background: 'var(--neutral-bg)',
                              borderRadius: '3px',
                              fontSize: '0.7rem',
                              border: '1px solid var(--border)',
                            }}
                          >
                            {amenityLabels[amenity] || amenity}
                          </span>
                        );
                      })}
                      {location.amenities.length > 4 && (
                        <span
                          style={{
                            padding: '0.125rem 0.375rem',
                            background: 'var(--neutral-bg)',
                            borderRadius: '3px',
                            fontSize: '0.7rem',
                            border: '1px solid var(--border)',
                            color: 'var(--secondary)',
                          }}
                        >
                          +{location.amenities.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div style={{ marginTop: 'var(--spacing-md)', paddingTop: 'var(--spacing-sm)', borderTop: '1px solid var(--border)', display: 'flex', gap: 'var(--spacing-xs)' }}>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${location.latitude},${location.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ flex: 1, padding: 'var(--spacing-sm)', fontSize: '0.875rem' }}
                  aria-label={`Get directions to ${location.name}`}
                >
                  🗺️ Directions
                </a>
                {location.phone && (
                  <a
                    href={`tel:${location.phone}`}
                    className="btn btn-secondary"
                    style={{ padding: 'var(--spacing-sm)', fontSize: '0.875rem' }}
                    aria-label={`Call ${location.name} at ${location.phone}`}
                  >
                    📞
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {sortedLocations.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-xl)', color: 'var(--secondary)' }}>
          <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-md)' }}>🔍</div>
          <h3>No locations found</h3>
          <p>Try adjusting your filters to see more results.</p>
        </div>
      )}

      {/* Footer Attribution */}
      <div style={{ marginTop: 'var(--spacing-xl)', padding: 'var(--spacing-md)', background: 'var(--neutral-bg)', borderRadius: '8px', border: '1px solid var(--border)', textAlign: 'center' }}>
        <div className="text-sm" style={{ color: 'var(--secondary)' }}>
          Part of Louisiana's <strong style={{ color: 'var(--text)' }}>$1.36B Federal Broadband Initiative</strong>
        </div>
        <div className="text-xs" style={{ color: 'var(--secondary)', marginTop: '0.25rem' }}>
          In partnership with ConnectLA • Expanding digital access across Louisiana
        </div>
      </div>
    </div>
  );
};
