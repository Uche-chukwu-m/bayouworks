export interface Mentor {
  id: string;
  name: string;
  title: string;
  company: string;
  photo: string;
  bio: string;
  expertise: string[];
  yearsInIndustry: number;
  certifications: string[];
  linkedIn?: string;
  availableFor: ('career-advice' | 'technical-mentorship' | 'leadership' | 'work-life-balance')[];
}
