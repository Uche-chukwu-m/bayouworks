import { Daycare } from '../types';

export const daycares: Daycare[] = [
  {
    id: 'd1',
    name: 'Little Explorers Learning Center',
    address: '123 Main St, Thibodaux, LA 70301',
    distance: 3.2,
    latitude: 29.7965,
    longitude: -90.8229,
    rating: 4.8,
    reviewCount: 94,
    hours: 'Mon-Fri: 5:30 AM - 7:00 PM, Sat: 6:00 AM - 2:00 PM',
    ageGroups: ['infant', 'toddler', 'preschool'],
    capacity: {
      infants: 3,
      toddlers: 8,
      preschool: 12,
      schoolAge: 0
    },
    priceRange: '$$',
    acceptsSubsidies: true,
    employerNetwork: ['Gulf Energy Services', 'Terrebonne Industries'],
    features: [
      'Extended hours for shift workers',
      'Early drop-off available',
      'Hot meals included',
      'Licensed and insured',
      'Background-checked staff'
    ],
    photos: [],
    policies: {
      cancellation: '24-hour notice required or 50% charge',
      latePickup: '$5 per 15 minutes after closing',
      sickChild: 'Notify by 7 AM, credit applied'
    }
  },
  {
    id: 'd2',
    name: 'Bayou Kids Academy',
    address: '456 Oak Dr, Houma, LA 70360',
    distance: 11.5,
    latitude: 29.5958,
    longitude: -90.7195,
    rating: 4.6,
    reviewCount: 127,
    hours: 'Mon-Fri: 6:00 AM - 6:30 PM',
    ageGroups: ['toddler', 'preschool', 'school-age'],
    capacity: {
      infants: 0,
      toddlers: 5,
      preschool: 15,
      schoolAge: 10
    },
    priceRange: '$',
    acceptsSubsidies: true,
    employerNetwork: ['Chevron', 'Port Fourchon Services'],
    features: [
      'STEM learning program',
      'Outdoor play area',
      'Transportation to/from schools',
      'Before and after school care',
      'Summer camp programs'
    ],
    photos: [],
    policies: {
      cancellation: '48-hour notice for full refund',
      latePickup: '$10 per 30 minutes',
      sickChild: 'Must be fever-free for 24 hours'
    }
  },
  {
    id: 'd3',
    name: 'Port Fourchon Family Care Center',
    address: '789 Industrial Blvd, Port Fourchon, LA 70357',
    distance: 18.9,
    latitude: 29.1086,
    longitude: -90.1995,
    rating: 4.9,
    reviewCount: 156,
    hours: 'Mon-Sun: 24 hours',
    ageGroups: ['infant', 'toddler', 'preschool', 'school-age'],
    capacity: {
      infants: 6,
      toddlers: 10,
      preschool: 18,
      schoolAge: 12
    },
    priceRange: '$$$',
    acceptsSubsidies: true,
    employerNetwork: ['Gulf Energy Services', 'Chevron', 'Schlumberger', 'Port Fourchon Services'],
    features: [
      '24/7 care for offshore workers',
      'Employer-sponsored seats available',
      'Emergency backup care',
      'On-site nurse',
      'Webcam access for parents'
    ],
    photos: [],
    policies: {
      cancellation: 'Flexible for shift workers',
      latePickup: 'Included in 24-hour care',
      sickChild: 'Isolation room available'
    }
  },
  {
    id: 'd4',
    name: 'Sunshine Early Learning',
    address: '234 Church St, Raceland, LA 70394',
    distance: 5.7,
    latitude: 29.7274,
    longitude: -90.5979,
    rating: 4.7,
    reviewCount: 82,
    hours: 'Mon-Fri: 6:30 AM - 5:30 PM',
    ageGroups: ['infant', 'toddler', 'preschool'],
    capacity: {
      infants: 4,
      toddlers: 10,
      preschool: 14,
      schoolAge: 0
    },
    priceRange: '$$',
    acceptsSubsidies: true,
    employerNetwork: ['Louisiana Environmental Solutions'],
    features: [
      'Bilingual staff (English/Spanish)',
      'Play-based curriculum',
      'Organic meals available',
      'Small class sizes',
      'Parent communication app'
    ],
    photos: [],
    policies: {
      cancellation: '24-hour notice',
      latePickup: '$1 per minute after 5:45 PM',
      sickChild: 'Call before 8 AM'
    }
  },
  {
    id: 'd5',
    name: 'Lockport Learning Tree',
    address: '567 River Rd, Lockport, LA 70374',
    distance: 9.3,
    latitude: 29.6449,
    longitude: -90.5389,
    rating: 4.5,
    reviewCount: 61,
    hours: 'Mon-Fri: 5:45 AM - 6:00 PM',
    ageGroups: ['toddler', 'preschool', 'school-age'],
    capacity: {
      infants: 0,
      toddlers: 8,
      preschool: 20,
      schoolAge: 15
    },
    priceRange: '$',
    acceptsSubsidies: true,
    employerNetwork: ['Bayou Fabrication & Welding', 'Coastal Electrical Services'],
    features: [
      'Early morning drop-off',
      'Homework help for school-age',
      'Monthly parent nights',
      'Holiday care available',
      'Sibling discounts'
    ],
    photos: [],
    policies: {
      cancellation: 'One week notice for schedule changes',
      latePickup: '$5 per 10 minutes',
      sickChild: '24-hour notification preferred'
    }
  }
];
