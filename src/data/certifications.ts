import { Certification } from '../types';

export const certifications: Certification[] = [
  {
    id: 'osha-10',
    name: 'OSHA-10 Hour (Oil & Gas Industry)',
    category: 'Safety',
    duration: '10 hours',
    prerequisites: [],
    nextCertifications: ['osha-30', 'safegulf'],
    careerTracks: ['starter', 'skilled'],
    description: 'Entry-level safety training covering hazard recognition, fall protection, electrical safety, and personal protective equipment specific to oil and gas operations.',
    provider: 'OSHA Authorized'
  },
  {
    id: 'osha-30',
    name: 'OSHA-30 Hour (Construction/Industrial)',
    category: 'Safety',
    duration: '30 hours',
    prerequisites: ['osha-10'],
    nextCertifications: ['supervisor-safety'],
    careerTracks: ['skilled', 'supervisor'],
    description: 'Comprehensive safety training for supervisors and workers in construction and industrial settings, including hazard analysis and safety program management.',
    provider: 'OSHA Authorized'
  },
  {
    id: 'nccer-core',
    name: 'NCCER Core Curriculum',
    category: 'Technical',
    duration: '75 hours',
    prerequisites: [],
    nextCertifications: ['nccer-industrial', 'nccer-welding', 'nccer-electrical'],
    careerTracks: ['starter', 'skilled'],
    description: 'Foundation skills for construction and industrial careers including basic safety, hand tools, power tools, blueprints, and material handling.',
    provider: 'NCCER Accredited'
  },
  {
    id: 'nccer-industrial',
    name: 'NCCER Industrial Maintenance',
    category: 'Technical',
    duration: '160 hours',
    prerequisites: ['nccer-core'],
    nextCertifications: ['advanced-industrial'],
    careerTracks: ['skilled', 'supervisor'],
    description: 'Advanced training in industrial equipment maintenance, troubleshooting, preventive maintenance, and safety protocols for manufacturing facilities.',
    provider: 'NCCER Accredited'
  },
  {
    id: 'nccer-welding',
    name: 'NCCER Welding Level 1',
    category: 'Technical',
    duration: '120 hours',
    prerequisites: ['nccer-core'],
    nextCertifications: ['nccer-welding-2'],
    careerTracks: ['skilled'],
    description: 'Fundamentals of welding including SMAW, GMAW, and GTAW processes, safety procedures, and blueprint reading for welders.',
    provider: 'NCCER Accredited'
  },
  {
    id: 'nccer-electrical',
    name: 'NCCER Electrical Level 1',
    category: 'Technical',
    duration: '140 hours',
    prerequisites: ['nccer-core'],
    nextCertifications: ['nccer-electrical-2', 'instrumentation'],
    careerTracks: ['skilled'],
    description: 'Basic electrical theory, wiring methods, raceways, boxes, fittings, conductors, cables, hand bending, and electrical test equipment.',
    provider: 'NCCER Accredited'
  },
  {
    id: 'twic',
    name: 'TWIC Preparation & Application',
    category: 'Safety',
    duration: '4 hours',
    prerequisites: [],
    nextCertifications: [],
    careerTracks: ['starter'],
    description: 'Transportation Worker Identification Credential preparation including background check requirements, application process, and security awareness training.',
    provider: 'TSA Approved'
  },
  {
    id: 'safegulf',
    name: 'SafeGulf/SafeLand',
    category: 'Safety',
    duration: '8 hours',
    prerequisites: ['osha-10'],
    nextCertifications: [],
    careerTracks: ['starter', 'skilled'],
    description: 'Oil and gas industry orientation covering site-specific safety, hazard communication, H2S awareness, and emergency response procedures.',
    provider: 'SafeLand USA'
  },
  {
    id: 'hazwoper-24',
    name: 'HAZWOPER 24-Hour',
    category: 'Safety',
    duration: '24 hours',
    prerequisites: ['osha-10'],
    nextCertifications: ['hazwoper-40'],
    careerTracks: ['skilled'],
    description: 'Hazardous waste operations and emergency response training for workers at hazardous waste sites and emergency responders.',
    provider: 'EPA Authorized'
  },
  {
    id: 'hazwoper-40',
    name: 'HAZWOPER 40-Hour',
    category: 'Safety',
    duration: '40 hours',
    prerequisites: ['hazwoper-24'],
    nextCertifications: ['hazwoper-supervisor'],
    careerTracks: ['skilled', 'supervisor'],
    description: 'Comprehensive hazardous waste worker training including site characterization, toxicology, chemical protective clothing, and decontamination.',
    provider: 'EPA Authorized'
  },
  {
    id: 'msha-46',
    name: 'MSHA Part 46 (Surface Mining)',
    category: 'Safety',
    duration: '24 hours',
    prerequisites: [],
    nextCertifications: ['msha-48'],
    careerTracks: ['starter', 'skilled'],
    description: 'Mine Safety and Health Administration training for surface mining operations including hazard recognition and emergency procedures.',
    provider: 'MSHA Certified'
  },
  {
    id: 'first-aid',
    name: 'First Aid/CPR/AED',
    category: 'Safety',
    duration: '8 hours',
    prerequisites: [],
    nextCertifications: ['advanced-first-aid'],
    careerTracks: ['starter', 'skilled', 'supervisor'],
    description: 'American Red Cross certification in first aid, cardiopulmonary resuscitation, and automated external defibrillator use.',
    provider: 'American Red Cross'
  },
  {
    id: 'huet',
    name: 'HUET (Helicopter Underwater Egress Training)',
    category: 'Specialty',
    duration: '1 day',
    prerequisites: ['safegulf'],
    nextCertifications: [],
    careerTracks: ['skilled'],
    description: 'Offshore survival training for helicopter emergencies including underwater escape procedures and survival equipment use.',
    provider: 'OPITO Approved'
  },
  {
    id: 'ics-100',
    name: 'ICS-100: Introduction to Incident Command',
    category: 'Leadership',
    duration: '4 hours',
    prerequisites: [],
    nextCertifications: ['ics-200'],
    careerTracks: ['skilled', 'supervisor'],
    description: 'FEMA Incident Command System fundamentals for emergency response coordination and management.',
    provider: 'FEMA'
  },
  {
    id: 'ics-200',
    name: 'ICS-200: Basic Incident Command',
    category: 'Leadership',
    duration: '8 hours',
    prerequisites: ['ics-100'],
    nextCertifications: ['leadership-advanced'],
    careerTracks: ['supervisor'],
    description: 'Advanced ICS training for supervisors and leaders in emergency response and incident management.',
    provider: 'FEMA'
  },
  {
    id: 'team-leadership',
    name: 'Team Leadership & Supervision',
    category: 'Leadership',
    duration: '16 hours',
    prerequisites: ['osha-30'],
    nextCertifications: [],
    careerTracks: ['supervisor'],
    description: 'Leadership skills for industrial supervisors including team building, conflict resolution, performance management, and communication.',
    provider: 'Multiple Providers'
  }
];
