// Mock geocoding for Lafourche Parish ZIP codes
export const mockGeocode = (zip: string): { lat: number; lng: number } => {
  const zipCoords: { [key: string]: { lat: number; lng: number } } = {
    '70301': { lat: 29.7965, lng: -90.8229 }, // Thibodaux
    '70360': { lat: 29.5958, lng: -90.7195 }, // Houma
    '70394': { lat: 29.7274, lng: -90.5979 }, // Raceland
    '70374': { lat: 29.6449, lng: -90.5389 }, // Lockport
    '70357': { lat: 29.1086, lng: -90.1995 }, // Port Fourchon
    '70345': { lat: 29.5519, lng: -90.3376 }, // Cut Off
    '70343': { lat: 29.4458, lng: -90.4134 }, // Chauvin
    '70344': { lat: 29.4394, lng: -90.2456 }, // Dulac
    '70354': { lat: 29.3264, lng: -90.2781 }, // Golden Meadow
    '70341': { lat: 29.2086, lng: -90.1245 }, // Grand Isle
    '70395': { lat: 29.8047, lng: -90.8367 }, // Schriever
    '70353': { lat: 29.4308, lng: -90.3895 }, // Galliano
  };

  return zipCoords[zip] || { lat: 29.7, lng: -90.8 }; // Default to Thibodaux area
};

// Haversine formula to calculate distance between two coordinates
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 3959; // Radius of Earth in miles
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 10) / 10; // Round to 1 decimal place
};

const toRad = (degrees: number): number => {
  return (degrees * Math.PI) / 180;
};

// Get distance from user to a location
export const getDistanceFromUser = (
  userCoords: { lat: number; lng: number } | undefined,
  targetCoords: { latitude?: number; longitude?: number; lat?: number; lng?: number }
): number => {
  if (!userCoords) return 0;

  const targetLat = targetCoords.latitude || targetCoords.lat || 0;
  const targetLng = targetCoords.longitude || targetCoords.lng || 0;

  return calculateDistance(userCoords.lat, userCoords.lng, targetLat, targetLng);
};

// Lafourche Parish cities for dropdown
export const lafourcheParishCities = [
  'Thibodaux',
  'Houma',
  'Raceland',
  'Lockport',
  'Port Fourchon',
  'Cut Off',
  'Chauvin',
  'Dulac',
  'Golden Meadow',
  'Grand Isle',
  'Schriever',
  'Galliano',
  'Mathews',
  'Larose',
];