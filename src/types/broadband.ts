export interface BroadbandLocation {
  id: string;
  name: string;
  type: 'library' | 'workforce-center' | 'community-center' | 'college' | 'hotspot';
  address: string;
  city: string;
  parish: string;
  zipCode: string;
  latitude: number;
  longitude: number;
  speedMbps: number;
  hours: string;
  phone?: string;
  amenities: string[];
  accessibility: boolean;
  operatedBy: string;
}
