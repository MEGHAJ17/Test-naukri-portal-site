export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string; // company icon name / initials
  companyType: 'mnc' | 'startup' | 'private';
  salary: string; // Transparent, clear definition
  description: string; // Realistic job description
  requirements: string[]; // Highly realistic, reasonable requirements
  status: 'open' | 'filled_referral' | 'filled_internal';
  location: string;
  experienceNeeded: string;
  postedDate: string;
  referralContact?: string;
  contactEmail?: string;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  companyType: 'mnc' | 'startup' | 'private';
  candidateName: string;
  candidateEmail: string;
  candidatePhone: string;
  candidateExperience: string;
  candidateSkills: string[];
  candidateResume: string; // Cover note or resume text representation
  status: 'applied' | 'screening' | 'interviewing' | 'offered' | 'rejected' | 'hired';
  interviewDate?: string; // scheduled date/time
  interviewType?: 'technical' | 'hr' | 'managerial' | 'system_design';
  interviewLink?: string; // Google Meet, Zoom, etc.
  appliedDate: string;
  notes?: string;
}

export type UserRole = 'seeker' | 'mnc_employer' | 'startup_employer';
