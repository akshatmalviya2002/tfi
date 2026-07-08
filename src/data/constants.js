export const STEPS = [
  { id: 0, label: 'Eligibility', section: 'Requirements' },
  { id: 1, label: 'About You', section: 'Personal' },
  { id: 2, label: 'Education', section: 'Background' },
  { id: 3, label: 'Experience', section: 'History' },
  { id: 4, label: 'Motivation', section: 'Purpose' },
  { id: 5, label: 'Preferences', section: 'Choices' },
  { id: 6, label: 'Documents', section: 'Uploads' },
  { id: 7, label: 'Review', section: 'Confirm' },
  { id: 8, label: 'Confirmation', section: 'Done' },
];

export const ELIGIBILITY_REQUIREMENTS = [
  "Bachelor's degree before Fellowship begins",
  'Eligible to work in India',
  'Available full-time for two years',
  'Comfortable relocating if required',
  'Committed to the Fellowship values',
];

export const CITIES = [
  'Ahmedabad', 'Bengaluru', 'Chennai', 'Delhi', 'Hyderabad',
  'Jaipur', 'Kolkata', 'Mumbai', 'Pune', 'Tiruvallur',
];

export const SUBJECTS = [
  'English', 'Mathematics', 'Science', 'Social Studies',
  'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Marathi', 'Gujarati',
];

export const EDUCATION_LEVELS = [
  { value: 'bachelors', label: "Bachelor's Degree" },
  { value: 'masters', label: "Master's Degree" },
  { value: 'phd', label: 'PhD / Doctorate' },
  { value: 'other', label: 'Other' },
];

export const DEGREE_TYPES = [
  'B.A.', 'B.Sc.', 'B.Com.', 'B.E.', 'B.Tech.', 'BBA', 'BCA',
  'M.A.', 'M.Sc.', 'M.Com.', 'M.E.', 'M.Tech.', 'MBA', 'MCA',
  'Ph.D.', 'Other',
];

export const INSTITUTE_TYPES = [
  'Government University',
  'Private University',
  'Deemed University',
  'Autonomous College',
  'Other',
];

export const EXPERIENCE_TYPES = [
  { value: 'internship', label: 'Internship' },
  { value: 'work', label: 'Work Experience' },
  { value: 'volunteering', label: 'Volunteering' },
  { value: 'project', label: 'Project' },
];

export const PROGRAM_INFO = {
  duration: '2 years',
  salary: 'Competitive stipend + benefits',
  startDate: 'July 2026',
  commitment: 'Full-time, in-person',
  completionTime: '20–25 minutes',
  selectionProcess: [
    'Online Application',
    'Phone Interview',
    'Assessment Day',
    'Final Selection',
  ],
};

export const INITIAL_FORM_DATA = {
  // About You
  fullName: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  gender: '',
  currentCity: '',
  // Education
  education: [],
  // Experience
  experiences: [],
  // Motivation
  motivation: '',
  // Preferences
  preferredCities: [],
  preferredSubjects: [],
  availableFrom: '',
  // Documents
  documents: {
    resume: null,
    idProof: null,
    photo: null,
    transcripts: null,
  },
  // Eligibility
  eligibility: {
    allConfirmed: false,
  },
};

export const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'non_binary', label: 'Non-binary' },
  { value: 'prefer_not_to_say', label: 'Prefer not to say' },
];

export const DOCUMENT_TYPES = [
  {
    id: 'resume',
    label: 'Resume / CV',
    accept: '.pdf,.doc,.docx',
    hint: 'PDF or Word document',
  },
  {
    id: 'idProof',
    label: 'Government ID Proof',
    accept: '.pdf,.jpg,.jpeg,.png',
    hint: 'Aadhaar, PAN, Passport, or Driver\'s License',
  },
  {
    id: 'photo',
    label: 'Passport-size Photo',
    accept: '.jpg,.jpeg,.png',
    hint: 'Recent photograph, white background preferred',
  },
  {
    id: 'transcripts',
    label: 'Academic Transcripts',
    accept: '.pdf,.jpg,.jpeg,.png',
    hint: 'Latest semester/grade transcripts',
  },
];