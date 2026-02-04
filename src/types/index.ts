export interface Daycare {
  id: string;
  name: string;
  address: string;
  distance: number;
  latitude: number;
  longitude: number;
  hours: string;
  ageGroups: ('infant' | 'toddler' | 'preschool' | 'school-age')[];
  capacity: {
    infants: number;
    toddlers: number;
    preschool: number;
    schoolAge: number;
  };
  priceRange: string;
  rating: number;
  reviewCount: number;
  acceptsSubsidies: boolean;
  employerNetwork: string[];
  features: string[];
  policies: {
    cancellation: string;
    latePickup: string;
    sickChild: string;
  };
  photos: string[];
}

export interface Apprenticeship {
  id: string;
  title: string;
  trade: string;
  employer: string;
  duration: string;
  wageProgression: string;
  requiredCertifications: string[];
  location: string;
  startDate: string;
  description: string;
  applicationDeadline: string;
}

export interface Course {
  id: string;
  certificationId: string;
  name: string;
  provider: string;
  distance: number;
  rating: number;
  reviewCount: number;
  nextAvailableDate: string;
  seatsAvailable: number;
  price: number;
  duration: string;
  format: 'in-person' | 'hybrid' | 'online';
  description: string;
  fundingOptions: ('scholarship' | 'employer-sponsored' | 'out-of-pocket')[];
  schedule: string;
  address: string;
  syllabus: string[];
  instructor: string;
}

export interface TrainingEvent {
  id: string;
  name: string;
  type: 'HUET' | 'Rigging' | 'Forklift' | 'Confined Space' | 'Well Control' | 'Pipeline Safety';
  date: string;
  duration: string;
  location: string;
  provider: string;
  cost: number;
  seatsAvailable: number;
  description: string;
  prerequisites: string[];
  whatToBring: string[];
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  distance: number;
  salaryRange: string;
  requiredCertifications: string[];
  preferredCertifications: string[];
  description: string;
  requirements: string[];
  schedule: string;
  isFastTrack: boolean;
  postedDate: string;
  applicationDeadline: string;
  benefits: string[];
}

export interface PathStep {
  stepNumber: number;
  certification: string;
  reason: string;
  courses: Course[];
  estimatedDuration: string;
  unlockCount: number;
}

export interface CareerPath {
  userId: string;
  currentCertifications: string[];
  targetJobId: string;
  missingCertifications: string[];
  recommendedCourses: Course[];
  estimatedTime: string;
  estimatedCost: number;
  steps: PathStep[];
}

export interface Certification {
  id: string;
  name: string;
  category: 'Safety' | 'Technical' | 'Leadership' | 'Specialty';
  duration: string;
  prerequisites: string[];
  nextCertifications: string[];
  careerTracks: ('starter' | 'skilled' | 'supervisor')[];
  description: string;
  provider?: string;
}

export interface Report {
  id?: string;
  type: 'harassment' | 'discrimination' | 'safety' | 'retaliation' | 'wage-disparity' | 'other';
  isUrgent: boolean;
  isAnonymous: boolean;
  incidentDate: string;
  company?: string;
  location?: string;
  description: string;
  evidence?: File[];
  contactInfo?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  submittedAt?: string;
  caseNumber?: string;
}