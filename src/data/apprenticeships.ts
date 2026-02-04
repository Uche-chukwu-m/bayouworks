import { Apprenticeship } from '../types';

export const apprenticeships: Apprenticeship[] = [
  {
    id: 'a1',
    title: 'Industrial Electrician Apprenticeship',
    trade: 'Electrical',
    employer: 'Gulf Coast Industrial Services',
    duration: '4 years (8000 hours)',
    wageProgression: '$18/hr → $22/hr → $28/hr → $35/hr',
    requiredCertifications: ['osha-10', 'nccer-core'],
    location: 'Houma, LA',
    startDate: 'January 2026',
    description: 'Registered apprenticeship program combining on-the-job training with classroom instruction. Learn installation, maintenance, and troubleshooting of industrial electrical systems. Upon completion, earn Journeyman Electrician certification.',
    applicationDeadline: '2025-12-15'
  },
  {
    id: 'a2',
    title: 'Pipefitter/Welder Apprenticeship',
    trade: 'Pipefitting & Welding',
    employer: 'Bollinger Shipyards',
    duration: '3 years (6000 hours)',
    wageProgression: '$20/hr → $26/hr → $32/hr → $40/hr',
    requiredCertifications: ['osha-10', 'nccer-core', 'nccer-welding'],
    location: 'Lockport, LA',
    startDate: 'February 2026',
    description: 'Learn to fabricate, install, and maintain piping systems for marine and industrial applications. Includes advanced welding techniques, blueprint reading, and quality control. DOL registered apprenticeship with union membership.',
    applicationDeadline: '2025-12-20'
  },
  {
    id: 'a3',
    title: 'Instrumentation & Controls Technician',
    trade: 'Instrumentation',
    employer: 'Valero Energy Corporation',
    duration: '4 years (8000 hours)',
    wageProgression: '$25/hr → $30/hr → $36/hr → $45/hr',
    requiredCertifications: ['osha-10', 'nccer-core', 'nccer-electrical'],
    location: 'St. Charles, LA',
    startDate: 'March 2026',
    description: 'State-of-the-art training in calibration, troubleshooting, and maintenance of process control instruments and systems. Work at refinery while earning technical degree. Full benefits from day one.',
    applicationDeadline: '2026-01-15'
  },
  {
    id: 'a4',
    title: 'Industrial Maintenance Mechanic',
    trade: 'Industrial Maintenance',
    employer: 'Terrebonne Industries',
    duration: '3 years (6000 hours)',
    wageProgression: '$19/hr → $24/hr → $30/hr → $38/hr',
    requiredCertifications: ['osha-10', 'nccer-core'],
    location: 'Houma, LA',
    startDate: 'January 2026',
    description: 'Comprehensive training in mechanical systems, hydraulics, pneumatics, and preventive maintenance. Work with experienced mechanics while attending technical classes. Earn NCCER certifications throughout program.',
    applicationDeadline: '2025-12-10'
  },
  {
    id: 'a5',
    title: 'Offshore Production Operator Apprenticeship',
    trade: 'Production Operations',
    employer: 'Chevron North America',
    duration: '2 years (4000 hours)',
    wageProgression: '$32/hr → $38/hr → $45/hr',
    requiredCertifications: ['osha-10', 'twic', 'safegulf', 'huet'],
    location: 'Offshore - Gulf of Mexico',
    startDate: 'April 2026',
    description: 'Learn oil and gas production operations on offshore platforms. Master equipment monitoring, process control, and safety procedures. Work 14/14 schedule with excellent benefits and career advancement opportunities.',
    applicationDeadline: '2026-02-01'
  },
  {
    id: 'a6',
    title: 'Heavy Equipment Operator',
    trade: 'Heavy Equipment',
    employer: 'Louisiana Construction Alliance',
    duration: '2 years (4000 hours)',
    wageProgression: '$21/hr → $27/hr → $34/hr',
    requiredCertifications: ['osha-10'],
    location: 'Thibodaux, LA',
    startDate: 'February 2026',
    description: 'Train on excavators, bulldozers, cranes, and other heavy equipment. Learn safe operation, maintenance, and site management. Work on major infrastructure and industrial construction projects throughout Louisiana.',
    applicationDeadline: '2025-12-30'
  }
];
