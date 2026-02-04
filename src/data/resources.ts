export interface SupportResource {
  id: string;
  name: string;
  type: 'hotline' | 'legal' | 'counseling' | 'advocacy' | 'government';
  phone?: string;
  website?: string;
  email?: string;
  description: string;
  availability: string;
  language: string[];
}

export const supportResources: SupportResource[] = [
  {
    id: 'nvh',
    name: 'National Domestic Violence Hotline',
    type: 'hotline',
    phone: '1-800-799-7233',
    website: 'https://www.thehotline.org',
    description: '24/7 confidential support for anyone experiencing domestic violence or seeking resources and information.',
    availability: '24/7',
    language: ['English', 'Spanish', '200+ languages via interpretation'],
  },
  {
    id: 'rainn',
    name: 'RAINN (Sexual Assault Hotline)',
    type: 'hotline',
    phone: '1-800-656-4673',
    website: 'https://www.rainn.org',
    description: 'National Sexual Assault Hotline providing confidential support from trained staff.',
    availability: '24/7',
    language: ['English', 'Spanish'],
  },
  {
    id: 'eeoc',
    name: 'Equal Employment Opportunity Commission',
    type: 'government',
    phone: '1-800-669-4000',
    website: 'https://www.eeoc.gov',
    description: 'Federal agency that enforces laws against workplace discrimination.',
    availability: 'Mon-Fri 8:00 AM - 8:00 PM ET',
    language: ['English', 'Spanish'],
  },
  {
    id: 'la-workforce',
    name: 'Louisiana Workforce Commission',
    type: 'government',
    phone: '1-866-783-5567',
    website: 'https://www.laworks.net',
    description: 'State agency handling employment-related concerns and workers\' rights.',
    availability: 'Mon-Fri 8:00 AM - 4:30 PM CT',
    language: ['English'],
  },
  {
    id: 'lcadv',
    name: 'Louisiana Coalition Against Domestic Violence',
    type: 'advocacy',
    phone: '1-888-411-1333',
    website: 'https://lcadv.org',
    description: 'Statewide coalition providing resources and support for domestic violence survivors.',
    availability: '24/7',
    language: ['English', 'Spanish'],
  },
  {
    id: 'osha',
    name: 'OSHA (Workplace Safety)',
    type: 'government',
    phone: '1-800-321-6742',
    website: 'https://www.osha.gov',
    description: 'Report unsafe working conditions and workplace hazards.',
    availability: 'Mon-Fri 8:00 AM - 4:30 PM local time',
    language: ['English', 'Spanish'],
  },
  {
    id: 'southeast-la-legal',
    name: 'Southeast Louisiana Legal Services',
    type: 'legal',
    phone: '1-800-349-0886',
    website: 'https://slls.org',
    description: 'Free legal assistance for low-income individuals in civil matters, including employment disputes.',
    availability: 'Mon-Fri 8:30 AM - 5:00 PM CT',
    language: ['English'],
  },
  {
    id: 'nami',
    name: 'NAMI Louisiana (Mental Health)',
    type: 'counseling',
    phone: '1-800-950-6264',
    website: 'https://www.namilouisiana.org',
    description: 'Mental health support and resources for those experiencing workplace stress or trauma.',
    availability: 'Mon-Fri 10:00 AM - 10:00 PM ET',
    language: ['English', 'Spanish'],
  },
  {
    id: 'time-up',
    name: 'TIME\'S UP Legal Defense Fund',
    type: 'legal',
    website: 'https://nwlc.org/times-up-legal-defense-fund',
    description: 'Connects those who experience sexual harassment at work with legal and PR assistance.',
    availability: 'Application-based',
    language: ['English'],
  },
  {
    id: 'aauw',
    name: 'AAUW Work Smart',
    type: 'advocacy',
    website: 'https://www.aauw.org',
    description: 'Salary negotiation and workplace rights resources specifically for women.',
    availability: 'Online resources available 24/7',
    language: ['English'],
  },
];
